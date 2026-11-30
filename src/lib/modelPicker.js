// Model-picker ordering and search, extracted from the cockpit so the rules are testable.
// Pinned = favorited (automatic) or long-press-pinned (manual), per category; both float to the
// top of their category's grid, in the registry's family/release order. The rest keep that order too.

export function sortPinnedFirst(list, pinnedIds) {
  // Accepts an array of ids or a Set (the picker passes a Set of favorites + pins).
  const pinned = pinnedIds instanceof Set
    ? new Set(pinnedIds)
    : new Set(Array.isArray(pinnedIds) ? pinnedIds : []);
  if (pinned.size === 0) return list;
  const top = [];
  const rest = [];
  for (const model of list || []) {
    (pinned.has(model.id) ? top : rest).push(model);
  }
  return [...top, ...rest];
}

// Case-insensitive substring on the display name or the provider (e.g. "google" lists Google's models).
// An empty query returns the list unchanged.
export function searchModels(list, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return list;
  return (list || []).filter(model =>
    String(model?.name || "").toLowerCase().includes(q) ||
    String(model?.provider || "").toLowerCase().includes(q));
}
