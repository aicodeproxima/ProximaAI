// Tests for the pure parts of scripts/tools/sql-tx.mjs and scripts/tools/apply-migration.mjs (no network).
// Run: node scripts/test-sql-tools.mjs
import assert from "node:assert/strict";
const { buildScript, parseResult, GUARD, maskSecrets } = await import("./tools/sql-tx.mjs");
import { readFileSync } from "node:fs";
const { parseName, buildApplyScript } = await import("./tools/apply-migration.mjs");

let n = 0, failed = 0;
const test = (name, fn) => {
  try { fn(); n++; console.log("ok -", name); }
  catch (e) { failed++; console.log("FAIL -", name, "\n   ", e.message.split("\n").filter(Boolean).slice(0, 4).join(" | ")); }
};
const wrap = msg => `SQL HTTP 400: ${JSON.stringify({ message: msg })}`;

test("buildScript: begin first, files in order, guard last", () => {
  const s = buildScript([{ name: "m1.sql", sql: "create table a();\n" }, { name: "m2.sql", sql: "create table b();" }, { name: "t.sql", sql: "do $t$ begin null; end $t$;" }]);
  assert.ok(s.startsWith("begin;"));
  assert.ok(s.trimEnd().endsWith(GUARD));
  const a = s.indexOf("table a"), b = s.indexOf("table b"), t = s.indexOf("do $t$");
  assert.ok(a > 0 && a < b && b < t && t < s.indexOf(GUARD));
});

test("parseResult: semicolon format with ok and FAIL", () => {
  const p = parseResult(wrap("Failed to run sql query: ERROR:  P0001: RESULT: ok one; FAIL two 42501 nope; ok three; \nCONTEXT: PL/pgSQL function inline_code_block line 9 at RAISE\n"));
  assert.equal(p.kind, "result");
  assert.deepEqual(p.cases.map(c => c.ok), [true, false, true]);
  assert.equal(p.pass, 2); assert.equal(p.fail, 1);
  assert.equal(p.cases[1].text, "FAIL two 42501 nope");
});

test("parseResult: all ok", () => {
  const p = parseResult(wrap("ERROR:  P0001: RESULT: ok a; ok b; ok c; "));
  assert.equal(p.kind, "result"); assert.equal(p.pass, 3); assert.equal(p.fail, 0);
});

test("parseResult: RLS ' | ' format", () => {
  const p = parseResult(wrap("ERROR:  P0001: RESULT: 2 PASS, 1 FAIL :: PASS reads own rows | FAIL writes other scope | PASS anon refused\nCONTEXT: x"));
  assert.equal(p.kind, "result");
  assert.deepEqual(p.cases.map(c => c.ok), [true, false, true]);
  assert.equal(p.fail, 1); assert.equal(p.pass, 2);
});

test("parseResult: RLS stated FAIL count wins over a cut-off list", () => {
  const p = parseResult(wrap("ERROR:  P0001: RESULT: 1 PASS, 2 FAIL :: PASS a"));
  assert.equal(p.fail, 2);
});

test("parseResult: SQLTX_ROLLBACK means the test raised nothing", () => {
  const p = parseResult(wrap("ERROR:  P0001: SQLTX_ROLLBACK\nCONTEXT: PL/pgSQL function inline_code_block line 1 at RAISE\n"));
  assert.equal(p.kind, "rollback"); assert.equal(p.fail, 1);
});

test("parseResult: another error is reported as an error", () => {
  const p = parseResult(wrap('ERROR:  42883: function public.nope() does not exist'));
  assert.equal(p.kind, "error"); assert.match(p.message, /does not exist/); assert.equal(p.fail, 1);
});

test("parseResult: body cut at 2000 chars is flagged truncated and still parsed", () => {
  const msg = "ERROR:  P0001: RESULT: " + Array.from({ length: 200 }, (_, i) => `ok case-${i}`).join("; ");
  const text = ("SQL HTTP 400: " + JSON.stringify({ message: msg })).slice(0, "SQL HTTP 400: ".length + 2000);
  const p = parseResult(text);
  assert.equal(p.kind, "result"); assert.equal(p.truncated, true); assert.ok(p.pass > 10);
});

test("parseName: valid and invalid names", () => {
  assert.deepEqual(parseName("supabase/migrations/20261022302000_upsert_queued_history.sql"), { version: "20261022302000", name: "upsert_queued_history" });
  assert.equal(parseName("2026102230200_short.sql"), null);
  assert.equal(parseName("20261022302000_bad-name.sql"), null);
  assert.equal(parseName("20261022302000_x.txt"), null);
  assert.equal(parseName("upsert.sql"), null);
});

test("buildApplyScript: runs the sql then records version, name and text", () => {
  const s = buildApplyScript("create table a();\n", { version: "20261022302000", name: "x_y" });
  assert.ok(s.startsWith("create table a();"));
  assert.match(s, /insert into supabase_migrations\.schema_migrations \(version, name, statements\) values \('20261022302000', 'x_y', array\[\$mig\$create table a\(\);\n\$mig\$\]\);/);
});

// Found along the way (round 11): a file using $mig$ itself (20261022120000_rls_session_header.sql) was refused, so the
// tool could neither apply nor classify it. The recorded text is quoted with a tag the file does not contain.
test("buildApplyScript: quotes the recorded text with a tag the file does not use", () => {
  const sql = "do $mig$ begin null; end $mig$; select $mig0$x$mig0$;\n";
  const s = buildApplyScript(sql, { version: "20261022302000", name: "x" });
  assert.ok(s.includes("array[$mig1$" + sql + "$mig1$]"), "first free tag");
  assert.ok(s.startsWith("do $mig$ begin null; end $mig$;"));
});

// Round 11 R1: a file counts as recorded by version OR name; older unrecorded files are refused unless --allow-old.
const { planApply, isRefusal, parseArgs: parseApplyArgs, LEGACY_MAX } = await import("./tools/apply-migration.mjs");
const { transactionControl, checkFiles, splitSql, parseArgs: parseTxArgs } = await import("./tools/sql-tx.mjs");
const rows = [
  { version: "20261020145422", name: "sync_tombstones" },
  { version: "20261022300000", name: "newest_one" },
];
const f = (version, name) => ({ version, name });

test("planApply: recorded by name under another version (old tool's versions)", () => {
  const [p] = planApply([f("20261020000001", "sync_tombstones")], rows);
  assert.equal(p.action, "recorded"); assert.equal(p.by, "name");
  assert.deepEqual(p.as, { version: "20261020145422", name: "sync_tombstones" });
});

test("planApply: recorded by version (same version, same name)", () => {
  const [p] = planApply([f("20261022300000", "newest_one")], rows);
  assert.equal(p.action, "recorded"); assert.equal(p.by, "version");
});

// Round 12 F3: a NEW file reusing a recorded version or a recorded name was counted as recorded and skipped (exit 0).
test("planApply: a recorded version with a different name is a version-clash", () => {
  const [p] = planApply([f("20261022300000", "renamed_file")], rows);
  assert.equal(p.action, "version-clash");
  assert.equal(p.reason, "version-clash: 20261022300000 is already recorded as newest_one; renumber the file");
});

test("planApply: a recorded name under a newer unrecorded version is a name-clash", () => {
  const [p] = planApply([f("20261023000000", "sync_tombstones")], rows);
  assert.equal(p.action, "name-clash");
  assert.equal(p.reason, "name-clash: sync_tombstones is already recorded as 20261020145422; rename the file");
  assert.equal(planApply([f("20261022300000", "sync_tombstones")], rows)[0].action, "version-clash");
});

test("planApply: isRefusal marks every refusal; recorded and apply are not refusals", () => {
  const plan = planApply([f("20261022300000", "x"), f("20261023000000", "sync_tombstones"), f("20261021000000", "y"),
    f("20261022300000", "newest_one"), f("20261023100000", "z")], rows);
  assert.deepEqual(plan.map(x => x.action), ["refused-old", "version-clash", "recorded", "name-clash", "apply"]);
  assert.deepEqual(plan.map(x => isRefusal(x)), [true, true, false, true, false]);
});

// Round 13 B2: by-name matching applied to any file older than the newest recorded version; it is only for the legacy
// files (<= LEGACY_MAX) the old tool recorded under other versions.
test("planApply: by-name matching covers only legacy files (<= LEGACY_MAX)", () => {
  const rows2 = [{ version: "20261020213801", name: "legacy_pair" }, { version: "20261022300000", name: "newer_one" },
    { version: "20261023500000", name: "newest_one" }];
  const [a] = planApply([f("20261023010000", "newer_one")], rows2);
  assert.equal(a.action, "name-clash");
  assert.equal(a.reason, "name-clash: newer_one is already recorded as 20261022300000; rename the file");
  const [b] = planApply([f("20261020214000", "legacy_pair")], rows2);
  assert.equal(b.action, "recorded"); assert.equal(b.by, "name");
  assert.deepEqual(b.as, { version: "20261020213801", name: "legacy_pair" });
  assert.equal(LEGACY_MAX, "20261021171500");
  assert.equal(planApply([f(LEGACY_MAX, "legacy_pair")], rows2)[0].action, "recorded");
  assert.equal(planApply([f("20261021171501", "legacy_pair")], rows2)[0].action, "name-clash");
});

test("planApply: an unrecorded file older than the newest recorded version is refused", () => {
  const [p] = planApply([f("20261021000000", "never_applied")], rows);
  assert.equal(p.action, "refused-old"); assert.equal(p.newest, "20261022300000");
});

test("planApply: --allow-old lets an old unrecorded file apply; newer files apply", () => {
  assert.equal(planApply([f("20261021000000", "never_applied")], rows, { allowOld: true })[0].action, "apply");
  assert.equal(planApply([f("20261022400000", "next")], rows)[0].action, "apply");
  assert.equal(planApply([f("20261021000000", "x")], [])[0].action, "apply");
});

test("planApply: files come back in version order", () => {
  const p = planApply([f("20261022500000", "b"), f("20261022400000", "a")], rows);
  assert.deepEqual(p.map(x => x.name), ["a", "b"]);
});

test("apply-migration parseArgs: known flags, unknown flags and no file", () => {
  assert.deepEqual(parseApplyArgs(["a.sql", "--dry-run"]), { files: ["a.sql"], dryRun: true, allowOld: false });
  assert.deepEqual(parseApplyArgs(["--allow-old", "a.sql", "b.sql"]), { files: ["a.sql", "b.sql"], dryRun: false, allowOld: true });
  assert.throws(() => parseApplyArgs(["a.sql", "--dryrun"]), /unknown flag --dryrun/);
  assert.throws(() => parseApplyArgs(["a.sql", "-n"]), /unknown flag -n/);
  assert.throws(() => parseApplyArgs(["--dry-run"]), /no migration file/);
  assert.throws(() => parseApplyArgs([]), /no migration file/);
});

// Round 11 R2: a file that ends sql-tx's always-abort transaction early would commit.
test("transactionControl: top-level commit/end/rollback/abort/begin refused", () => {
  assert.equal(transactionControl("create table a();\ncommit;\n"), "commit");
  assert.equal(transactionControl("select 1; END;"), "end");
  assert.equal(transactionControl("select 1; rollback;"), "rollback");
  assert.equal(transactionControl("abort"), "abort");
  assert.equal(transactionControl("begin; select 1;"), "begin");
  assert.equal(transactionControl("start  transaction; select 1;"), "start transaction");
});

test("transactionControl: commit inside a string, identifier or comment is allowed", () => {
  assert.equal(transactionControl("select 'commit'; -- commit\n/* rollback; /* nested */ end; */ select \"commit\";"), null);
  assert.equal(transactionControl("select E'it\\'s; commit;'; select 1;"), null);
});

test("transactionControl: savepoint, release and rollback to savepoint are allowed", () => {
  assert.equal(transactionControl("savepoint s; select 1; rollback to savepoint s; release s;"), null);
  assert.equal(transactionControl("do $$ begin null; end $$;"), null);
});

// Round 12 F2/F6: dollar-quoted bodies are not scanned. Inside sql-tx's "begin;" a body COMMIT fails with "invalid
// transaction termination", so it cannot commit; scanning bodies only refused valid SQL.
test("transactionControl: dollar-quoted bodies and literals are not transaction control", () => {
  assert.equal(transactionControl("do $$ begin update t set x = 1; commit; end $$;"), null);
  assert.equal(transactionControl("create procedure p() language plpgsql as $f$ begin rollback; end $f$;"), null);
  assert.equal(transactionControl("comment on table t is $c$Never rollback here$c$;"), null);
  assert.equal(transactionControl("do $d$ begin raise notice $m$ commit pending $m$; end $d$;"), null);
  assert.equal(transactionControl("do $$ begin raise notice 'commit'; end $$;"), null);
});

test("transactionControl: a SQL-standard begin atomic ... end body is part of its CREATE", () => {
  const sql = "create function public.add(a int, b int) returns int language sql\nbegin atomic\n  select a + b;\nend;\nselect 1;";
  assert.equal(transactionControl(sql), null);
  assert.equal(transactionControl("create procedure p() language sql begin atomic insert into t values (1); insert into t values (2); end; end;"), "end");
  assert.equal(transactionControl(sql + "\ncommit;"), "commit");
});

// Round 13 B1: any segment containing "begin atomic" opened the exemption, so an empty body (closed in its own segment)
// or a "begin atomic" outside a CREATE let the next top-level "end;" (which COMMITS) through.
test("transactionControl: the begin atomic exemption opens only for a CREATE with an unclosed body", () => {
  assert.equal(transactionControl("create function f() returns void language sql begin atomic end; end;"), "end");
  assert.equal(transactionControl("select begin atomic from (select 1 as begin) s; end;"), "end");
  assert.equal(transactionControl("create or replace function f() returns int language sql begin atomic select 1; select 2; end;"), null);
  assert.equal(transactionControl("create function f() returns void language sql begin atomic end;"), null);
  assert.equal(transactionControl("end;"), "end");
  // a first body statement ending in a case..end expression does not close the body
  assert.equal(transactionControl("create function f(x int) returns int language sql begin atomic select case when x > 0 then 1 else 2 end; end; select 1;"), null);
  // the exemption ends at the first bare "end"
  assert.equal(transactionControl("create function f() returns int language sql begin atomic select 1; end; select 2; end;"), "end");
});

test("transactionControl: top-level commit, end and begin..commit stay refused", () => {
  assert.equal(transactionControl("select 1;\ncommit;"), "commit");
  assert.equal(transactionControl("select 1;\nend;"), "end");
  assert.equal(transactionControl("begin; select 1; commit;"), "begin");
});

test("transactionControl: a normal migration with $$ bodies and case..end is allowed", () => {
  const sql = `create or replace function public.f(p int) returns int language plpgsql security definer set search_path = '' as $$
begin
  if p > 0 then return case when p = 1 then 1 else 2 end; end if;
  return 0;
end;
$$;
revoke all on function public.f(int) from public;
select case when true then 1 end;
comment on function public.f(int) is 'never commits';`;
  assert.equal(transactionControl(sql), null);
});

// Round 14 T4(a): the begin atomic exemption opened for any CREATE containing "begin atomic" (a view column alias, a
// table column), so a stray top-level END (it COMMITS) passed. It opens only after a FUNCTION/PROCEDURE header.
test("transactionControl: begin atomic opens only after a CREATE FUNCTION/PROCEDURE header", () => {
  assert.equal(transactionControl("create view v as select begin atomic from t; end;"), "end");
  assert.equal(transactionControl("create table t (begin atomic); end;"), "end");
  assert.equal(transactionControl("create function f(begin atomic) returns int language sql as $$ select 1 $$; end;"), "end");
  assert.equal(transactionControl("create or replace function f(a int) returns int language sql\nbegin atomic\n  select a + 1;\nend;"), null);
  assert.equal(transactionControl("create procedure p() language sql begin atomic insert into t values (1); end; select 1;"), null);
  assert.equal(transactionControl("create function f() returns table (a int) language sql begin atomic select 1; end;"), null);
});

// Round 14 T4(b): PREPARE TRANSACTION ends the transaction block too.
test("transactionControl: prepare transaction refused", () => {
  assert.equal(transactionControl("select 1; prepare transaction 'x';"), "prepare transaction");
  assert.equal(transactionControl("PREPARE  TRANSACTION 'x'"), "prepare transaction");
});

// Round 14 T4(c): main() scanned each file alone but runs them concatenated, so a comment opened in one file and
// closed in the next hid nothing from the per-file scan but changed what runs.
test("checkFiles: the concatenated body is scanned and unterminated files are refused", () => {
  const A = { name: "a.sql", sql: "create table t1(a int);\n/* note" };
  const B = { name: "b.sql", sql: "*/ commit; insert into t1 values (1);" };
  assert.match(checkFiles([A, B]), /refused/);
  assert.match(checkFiles([A, { name: "t.sql", sql: "select 1;" }]), /a\.sql.*inside a comment/);
  assert.match(checkFiles([{ name: "q.sql", sql: "select 'abc;" }]), /inside a quote/);
  assert.match(checkFiles([{ name: "e.sql", sql: "select E'abc\\'" }]), /inside a quote/);
  assert.match(checkFiles([{ name: "d.sql", sql: "do $x$ begin null; end;" }]), /inside a dollar/);
  assert.match(checkFiles([{ name: "c.sql", sql: "select 1; commit;" }]), /transaction control "commit"/);
  assert.equal(checkFiles([{ name: "m.sql", sql: "create table a(); -- trailing comment" }, { name: "t.sql", sql: "do $$ begin null; end $$;" }]), null);
  assert.equal(splitSql("select 1 /* x").open, "comment");
  assert.equal(splitSql("select 1; -- x").open, null);
});

test("sql-tx parseArgs: --test required, unknown flags refused", () => {
  assert.deepEqual(parseTxArgs(["m.sql", "--test", "t.sql"]), { migrations: ["m.sql"], test: "t.sql" });
  assert.throws(() => parseTxArgs(["--test", "t.sql", "--dry-run"]), /unknown flag --dry-run/);
  assert.throws(() => parseTxArgs(["m.sql"]), /no --test/);
  assert.throws(() => parseTxArgs(["--test"]), /needs a file/);
});

// Round 15 S6a: the scanner lower-cased the SQL before splitting it, but PostgreSQL compares dollar tags case
// sensitively ($A$ and $a$ differ), so a crafted mixed-case pair hid a top-level COMMIT.
test("transactionControl: dollar tags are compared case-sensitively", () => {
  const crafted = "select $a$ x $A$ y $a$;\ncommit;\nselect $A$ z $A$;\n";
  assert.equal(transactionControl(crafted), "commit");
  assert.match(checkFiles([{ name: "caseTag.sql", sql: crafted }]), /transaction control "commit"/);
  assert.equal(transactionControl("select $A$ body $a$ commit; $A$;\ncommit;"), "commit");
  assert.equal(transactionControl("do $Body$ begin commit; end $Body$;\nCOMMIT;"), "commit");
  assert.equal(transactionControl("do $Body$ begin commit; end $Body$;\nselect 1;"), null);
  assert.equal(transactionControl("SELECT 1; COMMIT;"), "commit");
  assert.equal(transactionControl("CREATE FUNCTION f() RETURNS int LANGUAGE sql BEGIN ATOMIC SELECT 1; END;"), null);
});

// Round 15 S6b: ATOMIC_HEADER accepted "begin atomic" after any ")" (a typmod inside the parameter list or RETURNS
// TABLE), so a parameter or column named begin of type atomic opened the exemption. It must sit at depth 0.
test("transactionControl: begin atomic inside the parameter list or RETURNS TABLE does not open the body", () => {
  assert.equal(transactionControl("create function f(begin atomic) returns int language sql as 'select 1'; commit;"), "commit");
  assert.equal(transactionControl("create function f(a numeric(10), begin atomic) returns int language sql return 1;\nend;\nselect 1;"), "end");
  assert.equal(transactionControl("create function f() returns table (x numeric(5), begin atomic) language sql return 1;\nend;"), "end");
  assert.equal(transactionControl("create function f() returns table(begin atomic) language sql as 'select 1'; commit;"), "commit");
  assert.equal(transactionControl("create function f(a numeric(10)) returns table (x numeric(5)) language sql begin atomic select 1, 2; end; select 1;"), null);
  assert.equal(transactionControl("create function f(a int default (1)) returns int language sql\nbegin atomic\n  select a;\nend;"), null);
});

// Round 15 S7: planApply compared each file only with the recorded rows, so two files of one batch sharing a version
// or a name both came back "apply".
test("planApply: files of one batch sharing a version or a name are refused, naming both files", () => {
  const recorded = [{ version: "20261022350000", name: "revoke_browser_delete" }];
  const mk = (v, nm) => ({ version: v, name: nm, f: `supabase/migrations/${v}_${nm}.sql` });
  const plan = planApply([mk("20261023100000", "foo"), mk("20261023100000", "foo_v2"), mk("20261023110000", "foo")], recorded);
  assert.equal(plan.filter(p => p.action === "apply").length, 1);
  const vc = plan.find(p => p.action === "version-clash");
  assert.ok(vc, "a shared version is a version-clash");
  assert.match(vc.reason, /20261023100000_foo\.sql/); assert.match(vc.reason, /20261023100000_foo_v2\.sql/);
  const nc = plan.find(p => p.action === "name-clash");
  assert.ok(nc, "a shared name is a name-clash");
  assert.match(nc.reason, /20261023100000_foo\.sql/); assert.match(nc.reason, /20261023110000_foo\.sql/);
  assert.ok(plan.filter(isRefusal).length === 2);
  assert.deepEqual(planApply([mk("20261023100000", "a"), mk("20261023110000", "b")], recorded).map(p => p.action), ["apply", "apply"]);
});

// Found along the way (round 10): supabase-admin.mjs cut a failed query's text at 2000 characters, so a long RESULT
// (test-queued-deletes-db.sql has 21 cases) lost its later cases. A test's RESULT must reach the caller whole.
{
  process.env.SUPABASE_ACCESS_TOKEN = "test-token-not-real";
  const realFetch = globalThis.fetch;
  const long = "RESULT: " + Array.from({ length: 400 }, (_, i) => `ok case-${i}`).join("; ");
  globalThis.fetch = async () => ({ ok: false, status: 400, text: async () => JSON.stringify({ message: long }) });
  try {
    const { sql } = await import("./tools/supabase-admin.mjs");
    let msg = "";
    try { await sql("select 1"); } catch (e) { msg = e.message; }
    assert.ok(msg.includes("ok case-399"), "the whole RESULT survives");
    n++; console.log("ok - supabase-admin sql(): a long error text reaches the caller whole");
  } catch (e) { failed++; console.log("FAIL - supabase-admin sql(): a long error text reaches the caller whole\n   ", e.message.split("\n")[0]); }
  finally { globalThis.fetch = realFetch; delete process.env.SUPABASE_ACCESS_TOKEN; }
}

// A failing case may print an RPC's raw reply: a session token, an invite or backup code, a key. Fixtures in a rolled-back
// transaction, but never printed (owner rule): every line sql-tx prints goes through maskSecrets.
test("maskSecrets: tokens, codes and keys never reach the output; everything else stays", () => {
  const tok = "u:eebc6906-ab3a-4c1f-9ef9-a94071871ca4.1793038454.a444b80f46980dc17f907766c56c278cc6efc564";
  const line = `FAIL I3 join {"ok" : true, "token" : "${tok}", "backup_code" : "abcd-efgh-ijkl-mnop", "username" : "neo"} n=1`;
  const m = maskSecrets(line);
  for (const secret of [tok, "a444b80f46980dc17f907766c56c278cc6efc564", "abcd-efgh-ijkl-mnop"]) assert.ok(!m.includes(secret), `masked: ${secret.slice(0, 12)}`);
  assert.ok(m.includes('"username" : "neo"') && m.includes("n=1") && m.startsWith("FAIL I3 join"), "the rest is kept");
  assert.ok(!maskSecrets('{"ok": true, "code": "K7QM-2XRP-9WTA-HC4D"}').includes("K7QM"), "invite code");
  assert.ok(!maskSecrets('"password":"hunter22x"').includes("hunter22x"));
  assert.ok(!maskSecrets("admin.1793038454.0123456789abcdef0123").includes("0123456789abcdef0123"), "older token shape");
  for (const k of ["sb_secret_AbCdEf0123456789xyz", "wsk_live_AbCdEfGhIjKlMnOpQrStUvWxYz012345", "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.c2lnbmF0dXJlMTIz"]) assert.ok(!maskSecrets(`key ${k} end`).includes(k.slice(-10)), k.slice(0, 8));
  assert.equal(maskSecrets("ok G1 member-needs-guard-build; 26 ok, 0 FAIL"), "ok G1 member-needs-guard-build; 26 ok, 0 FAIL");
});

test("sql-tx prints only through maskSecrets", () => {
  const src = readFileSync(new URL("./tools/sql-tx.mjs", import.meta.url), "utf8");
  const main = src.slice(src.indexOf("async function main("));
  assert.ok(main.length > 100, "main found");
  assert.ok(!/console\.(log|error)\(/.test(main.replace(/const say = [^\n]*\n/, "").replace(/const sayErr = [^\n]*\n/, "")), "no bare console output in main");
  assert.match(main, /const say = \(s\) => console\.log\(maskSecrets\(String\(s\)\)\);/);
});

console.log(`\n${n} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
