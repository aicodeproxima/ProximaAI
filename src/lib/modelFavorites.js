// CATALOG: WaveSpeed's models and the kie.ai ones (src/config/catalog.js), so a kie.ai favorite is kept like any other.
import { CATALOG as MODELS } from "../config/catalog.js";

export const MODEL_FAVORITES_SETTING = "favoriteModelsByType";

export function emptyModelFavorites() {
  return Object.fromEntries(Object.keys(MODELS).map(type => [type, []]));
}

// Long-press pins live in the same per-category setting as favorites, so they sync, back up and restore together.
export function emptyModelPins() {
  return Object.fromEntries(Object.keys(MODELS).map(type => [type, []]));
}

export function normalizeModelPins(value) {
  const normalized = emptyModelPins();
  for (const [type, models] of Object.entries(MODELS)) {
    const raw = Array.isArray(value?.[type])
      ? [...new Set(value[type].filter(id => typeof id === "string" && id.length > 0))]
      : [];
    const requested = new Set(raw);
    const knownIds = new Set(models.map(model => model.id));
    normalized[type] = [
      ...models.filter(model => requested.has(model.id)).map(model => model.id),
      ...raw.filter(id => !knownIds.has(id)),
    ];
  }
  return normalized;
}

// Dedupe ids and keep current models in registry order. Unknown ids remain at the
// end so a temporarily removed model becomes a favorite again if it returns.
export function normalizeModelFavorites(value) {
  const source = value?.byType && typeof value.byType === "object" ? value.byType : value;
  const normalized = emptyModelFavorites();

  for (const [type, models] of Object.entries(MODELS)) {
    const raw = Array.isArray(source?.[type])
      ? [...new Set(source[type].filter(id => typeof id === "string" && id.length > 0))]
      : [];
    const requested = new Set(raw);
    const knownIds = new Set(models.map(model => model.id));
    normalized[type] = [
      ...models.filter(model => requested.has(model.id)).map(model => model.id),
      ...raw.filter(id => !knownIds.has(id)),
    ];
  }

  return normalized;
}

export function readModelFavoritesSetting(value) {
  return {
    byType: normalizeModelFavorites(value),
    pins: normalizeModelPins(value?.pins),
    updatedAt: Number.isFinite(Number(value?.updatedAt)) ? Number(value.updatedAt) : 0,
  };
}

export function createModelFavoritesSetting(byType, updatedAt = Date.now(), pins = emptyModelPins()) {
  return {
    version: 1,
    updatedAt,
    byType: normalizeModelFavorites(byType),
    pins: normalizeModelPins(pins),
  };
}

export function toggleModelFavorite(byType, type, modelId) {
  const next = normalizeModelFavorites(byType);
  if (!MODELS[type]?.some(model => model.id === modelId)) return next;

  const favorites = new Set(next[type]);
  if (favorites.has(modelId)) favorites.delete(modelId);
  else favorites.add(modelId);

  const knownIds = new Set(MODELS[type].map(model => model.id));
  next[type] = [
    ...MODELS[type].filter(model => favorites.has(model.id)).map(model => model.id),
    ...next[type].filter(id => !knownIds.has(id) && favorites.has(id)),
  ];
  return next;
}

export function getCategoryFavoriteIds(byType, type) {
  const saved = new Set(normalizeModelFavorites(byType)[type] || []);
  return (MODELS[type] || []).filter(model => saved.has(model.id)).map(model => model.id);
}

export function toggleModelPin(pins, type, modelId) {
  const next = normalizeModelPins(pins);
  if (!MODELS[type]?.some(model => model.id === modelId)) return next;

  const pinned = new Set(next[type]);
  if (pinned.has(modelId)) pinned.delete(modelId);
  else pinned.add(modelId);

  const knownIds = new Set(MODELS[type].map(model => model.id));
  next[type] = [
    ...MODELS[type].filter(model => pinned.has(model.id)).map(model => model.id),
    ...next[type].filter(id => !knownIds.has(id) && pinned.has(id)),
  ];
  return next;
}

export function getCategoryPinnedIds(pins, type) {
  const saved = new Set(normalizeModelPins(pins)[type] || []);
  return (MODELS[type] || []).filter(model => saved.has(model.id)).map(model => model.id);
}
