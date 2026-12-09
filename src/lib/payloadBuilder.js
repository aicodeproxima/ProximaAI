// Builds a per-model API payload using the model's params config.
// Each model gets its OWN payload — no universal assumptions.

/**
 * Find the nearest valid option for a given value.
 *
 * For numbers: picks the numerically closest option.
 * For strings: tries an exact match first, then a case-insensitive match,
 *   then attempts to parse a leading number from both value and options
 *   (e.g. "1080p" → 1080) and picks the numerically closest.
 * Always falls back to defaultVal when no reasonable match exists.
 *
 * @param {*}        value      - The user-chosen value
 * @param {Array}    options    - Array of valid values for this model
 * @param {*}        defaultVal - The model's declared default
 * @returns {*} The best valid value to send
 */
// Final defensive validation pass — runs AFTER buildPayload. Guarantees that
// every field in the outgoing payload matches the model's schema, regardless
// of how it got there. Blocks stale-bundle / race-condition bugs where a
// "1k" label could leak into an API call that expects "1024*1024".
export function validatePayload(payload, modelConfig) {
  if (!modelConfig?.params) return payload;
  const p = modelConfig.params;
  const out = { ...payload };

  if (p.resolution) {
    const key = p.resolution.paramName;
    const validValues = p.resolution.options.map(o => o.value);
    if (out[key] !== undefined && !validValues.includes(out[key])) {
      out[key] = p.resolution.default;
    }
  }
  if (p.aspectRatio) {
    const key = p.aspectRatio.paramName;
    const validAR = p.aspectRatio.options.map(o => o.value);
    if (out[key] !== undefined && !validAR.includes(out[key])) {
      out[key] = p.aspectRatio.default;
    }
  }
  if (p.duration && out.duration !== undefined) {
    const validD = p.duration.options;
    const numD = typeof out.duration === "number" ? out.duration : parseInt(out.duration);
    if (!validD.includes(numD) && !validD.includes(String(numD))) {
      out.duration = p.duration.default;
    }
  }
  return out;
}

export function nearestValid(value, options, defaultVal) {
  // Nothing to match against — return the default
  if (!options || options.length === 0) return defaultVal;

  // Exact match — fast path
  if (options.includes(value)) return value;

  // --- Numeric path ---
  const numVal = typeof value === "number" ? value : parseFloat(value);
  const allNumeric = options.every(o => typeof o === "number" || (typeof o === "string" && !isNaN(parseFloat(o)) && String(parseFloat(o)) === o.trim()));

  if (!isNaN(numVal) && allNumeric) {
    // All options are numeric (or numeric strings) — pick closest
    let best = options[0];
    let bestDist = Math.abs(parseFloat(best) - numVal);
    for (let i = 1; i < options.length; i++) {
      const dist = Math.abs(parseFloat(options[i]) - numVal);
      if (dist < bestDist) {
        best = options[i];
        bestDist = dist;
      }
    }
    return best;
  }

  // --- String path ---
  if (typeof value === "string") {
    const lower = value.toLowerCase().trim();

    // Case-insensitive exact match
    const ciMatch = options.find(o => typeof o === "string" && o.toLowerCase().trim() === lower);
    if (ciMatch) return ciMatch;

    // Try to extract leading numbers from resolution-style strings (e.g. "1080p", "720p", "1280x720")
    const extractNum = (s) => {
      const m = String(s).match(/^(\d+)/);
      return m ? parseInt(m[1], 10) : NaN;
    };

    const valNum = extractNum(value);
    if (!isNaN(valNum)) {
      let best = null;
      let bestDist = Infinity;
      for (const opt of options) {
        const optNum = extractNum(opt);
        if (!isNaN(optNum)) {
          const dist = Math.abs(optNum - valNum);
          if (dist < bestDist) {
            best = opt;
            bestDist = dist;
          }
        }
      }
      if (best !== null) return best;
    }
  }

  // No reasonable match — use default
  return defaultVal;
}

const FALLBACK_IMAGE_BATCH_LIMIT = 4;

export function getImageBatchLimit(model) {
  const nativeLimit = Number.parseInt(model?.params?.maxBatchImages, 10);
  return nativeLimit > 1 ? nativeLimit : FALLBACK_IMAGE_BATCH_LIMIT;
}

export function getEffectiveImageBatchCount(models, requested, genType) {
  if (genType !== "image" && genType !== "i2i") return 1;
  const validModels = (models || []).filter(Boolean);
  if (validModels.length === 0) return 1;
  const requestedCount = Math.max(1, Number.parseInt(requested, 10) || 1);
  const sharedLimit = Math.min(16, ...validModels.map(getImageBatchLimit));
  return Math.min(requestedCount, sharedLimit);
}

// Models without a native num_images input get one parallel request per image.
// Models that support native batching keep a single, more efficient request.
export function planImageBatchRequests(models, requested, genType) {
  const totalImages = getEffectiveImageBatchCount(models, requested, genType);
  return (models || []).filter(Boolean).flatMap(model => {
    const nativeLimit = Number.parseInt(model?.params?.maxBatchImages, 10) || 1;
    const nativeBatch = (genType === "image" || genType === "i2i") && nativeLimit > 1;
    const requestCount = nativeBatch ? 1 : totalImages;
    const imagesPerRequest = nativeBatch ? Math.min(totalImages, nativeLimit) : 1;
    return Array.from({ length: requestCount }, (_, requestIndex) => ({
      model, nativeBatch, requestIndex, requestCount, imagesPerRequest, totalImages,
    }));
  });
}

// The resolution value a model is sent (buildPayload) and shown on its task card (taskDraft), so the two always agree: its
// own pick, else the form's, matched to its options. A model whose options are `exact` (kie.ai's 1K/2K/4K, Kling's modes)
// takes only a case-insensitive match and otherwise its default, never a nearest number (S3 review #2: a WaveSpeed size
// 1024*1024 became 4K, and 720p became Kling's 4K mode).
export function chosenResolution(model, userSettings = {}) {
  const p = model?.params?.resolution;
  if (!p) return null;
  const raw = userSettings.perModelResolution?.[model.id] || userSettings.resolution || p.default;
  const val = p.aliases?.[String(raw).toLowerCase()] ?? raw;   // an exact model's own name for another scheme's size
  const values = p.options.map(o => o.value);
  if (p.exact) return values.find(v => String(v).toLowerCase() === String(val).toLowerCase()) ?? p.default;
  return nearestValid(val, values, p.default);
}
// The duration a model is sent and shown (same reason): the form's, the nearest the model offers.
export function chosenDuration(model, userSettings = {}) {
  const p = model?.params?.duration;
  if (!p) return null;
  return nearestValid(parseInt(userSettings.duration) || p.default, p.options, p.default);
}

export function buildPayload(model, userSettings, genType) {
  const payload = {};
  const p = model.params;
  if (!p) return { prompt: userSettings.prompt };

  // Prompt — required for most types, optional for avatar and certain Bria utilities
  // (Restore, Colorize, Relight, Reseason, Remove BG, Upscale, Expand, etc. — flagged with noPrompt)
  if (!p.noPrompt && userSettings.prompt?.trim()) {
    payload.prompt = userSettings.prompt;
  } else if (!p.noPrompt && genType !== "avatar") {
    payload.prompt = userSettings.prompt || "";
  }

  // Bria preset (single enum like style/season/light_type/desired_increase)
  if (p.briaPreset) {
    const userVal = userSettings.briaPresets?.[model.id];
    const validValues = p.briaPreset.options.map(o => o.value);
    const val = userVal !== undefined && validValues.includes(userVal) ? userVal : p.briaPreset.default;
    payload[p.briaPreset.paramName] = val;
  }

  // Resolution/size — use model's own param name and value format
  if (p.resolution) {
    payload[p.resolution.paramName] = chosenResolution(model, userSettings);
  }

  // Aspect ratio — only if model supports it
  if (p.aspectRatio) {
    const ar = userSettings.aspectRatio;
    if (ar && ar !== "auto") {
      const validAR = p.aspectRatio.options.map(o => o.value);
      // Aspect ratios are categorical — no numeric proximity makes sense,
      // so nearestValid will either exact-match or fall back to default.
      payload[p.aspectRatio.paramName] = nearestValid(ar, validAR, p.aspectRatio.default);
    } else {
      payload[p.aspectRatio.paramName] = p.aspectRatio.default;
    }
  }

  // Duration — always send for models that define it.
  // Use the closest valid duration for this model, not just the default,
  // so that when multiple models are selected the user's intent is preserved.
  if (p.duration) {
    payload.duration = chosenDuration(model, userSettings);
  }

  // Negative prompt — only if model supports it AND user provided one
  if (p.negativePrompt && userSettings.negPrompt?.trim()) {
    payload.negative_prompt = userSettings.negPrompt.trim();
  }

  // Seed — only if model supports it AND user set a specific one
  if (p.seed && userSettings.seed && userSettings.seed !== "-1") {
    payload[p.seedParam || "seed"] = parseInt(userSettings.seed);
  }

  // Source image(s) for i2i — primary image (Ref 1) + additional refs merged into one array
  if (genType === "i2i") {
    const imageParam = p.imageParam || "images";
    // Always start with the primary source image (Ref 1)
    const allImages = [];
    if (userSettings.sourceImageUrl?.trim()) {
      allImages.push(userSettings.sourceImageUrl.trim());
    }
    // Append additional reference images (Ref 2, 3, etc.)
    if (userSettings.sourceImageUrls?.length > 0) {
      for (const url of userSettings.sourceImageUrls) {
        if (url?.trim() && !allImages.includes(url.trim())) {
          allImages.push(url.trim());
        }
      }
    }
    const modelImageLimit = Math.max(1, Number.parseInt(p.maxImages, 10) || (imageParam === "image" ? 1 : allImages.length));
    const modelImages = allImages.slice(0, modelImageLimit);
    if (modelImages.length > 0) {
      if (imageParam === "image") {
        payload.image = modelImages[0]; // singular models only get first image
      } else {
        payload[imageParam] = modelImages;
      }
    }
    if (p.auxImageParam && modelImages[1]) {
      payload[p.auxImageParam] = modelImages[1];
    }
    if (p.productImageParam && modelImages[1]) {
      payload[p.productImageParam] = [{
        image: modelImages[1],
        x: Number(userSettings.productX ?? 128),
        y: Number(userSettings.productY ?? 128),
        width: Number(userSettings.productWidth ?? 512),
        height: Number(userSettings.productHeight ?? 512),
      }];
    }
  }

  // Source image / start+end frames / references for i2v (C2)
  if (genType === "i2v") {
    const imgs = [];
    if (userSettings.sourceImageUrl?.trim()) imgs.push(userSettings.sourceImageUrl.trim());
    (userSettings.sourceImageUrls || []).forEach(u => {
      if (u?.trim() && !imgs.includes(u.trim())) imgs.push(u.trim());
    });
    if (p.referenceImages) {
      // reference-to-video models take the image(s) as an array under their own field
      // (e.g. veo3.1-fast/reference-to-video -> "images")
      if (imgs.length) payload[p.referenceImages] = imgs;
    } else if (p.startEndFrames && imgs.length) {
      payload[p.startImageParam || "start_image"] = imgs[0];
      const endFrame = userSettings.endFrameUrl?.trim() || imgs[1];
      if (endFrame) payload[p.endImageParam || "end_image"] = endFrame;
    } else if (imgs.length) {
      const imageParam = p.imageParam || "image";
      payload[imageParam] = imageParam === "image" ? imgs[0] : imgs;
      const lastImage = userSettings.endFrameUrl?.trim() || imgs[1];
      if (p.lastImageParam && lastImage) payload[p.lastImageParam] = lastImage;
    }
    // optional end frame — field name varies per model (last_image vs end_image)
    if (p.endFrame && userSettings.endFrameUrl?.trim()) {
      payload[p.endFrame] = userSettings.endFrameUrl.trim();
    }
    // required reference video(s) (e.g. wan-2.7/reference-to-video -> "videos")
    if (p.referenceVideos && userSettings.refVideoUrl?.trim()) {
      payload[p.referenceVideos] = [userSettings.refVideoUrl.trim()];
    }
  }

  // Source image for i23d (Image-to-3D) — per-model imageParam name varies
  // (input_image_url for Hunyuan, image_url for Meshy, images[] for Rodin/Tripo)
  if (genType === "i23d" && userSettings.sourceImageUrl) {
    const imageParam = p.imageParam || "image";
    if (imageParam === "images") {
      const all = [userSettings.sourceImageUrl.trim()];
      if (userSettings.sourceImageUrls?.length) {
        for (const u of userSettings.sourceImageUrls) {
          if (u?.trim() && !all.includes(u.trim())) all.push(u.trim());
        }
      }
      payload.images = all;
    } else {
      payload[imageParam] = userSettings.sourceImageUrl.trim();
    }
  }

  // Source video for video editing, extension, motion control, and upscaling.
  if (genType === "v2v" && userSettings.sourceVideoUrl) {
    payload[p.videoParam || "video"] = userSettings.sourceVideoUrl.trim();
  }
  // Reference video for v2v models that take referenceVideos (e.g. video-reference workflows).
  if (genType === "v2v" && p.referenceVideos && userSettings.refVideoUrl?.trim()) {
    payload[p.referenceVideos] = [userSettings.refVideoUrl.trim()];
  }
  // Some v2v models condition on reference photo(s) / images (WAN 2.2 Fun Control, WAN 2.1 Mocha, Kling Reference, etc.).
  if (genType === "v2v" && (p.imageParam || p.referenceImages)) {
    const param = p.imageParam || p.referenceImages;
    const refImgs = [];
    if (userSettings.sourceImageUrls?.length) {
      for (const u of userSettings.sourceImageUrls) {
        if (u?.trim() && !refImgs.includes(u.trim())) refImgs.push(u.trim());
      }
    }
    if (!p.referenceVideos && userSettings.refVideoUrl?.trim() && !refImgs.includes(userSettings.refVideoUrl.trim())) {
      refImgs.push(userSettings.refVideoUrl.trim());
    }
    if (refImgs.length > 0) {
      payload[param] = param === "image" ? refImgs[0] : refImgs;
    }
  }

  // Higgsfield Genjutsu models (v2v: Motion Transfer, Object Swap, Restyle)
  // Only what the studio shows is sent: in V→V the source video is sourceImageUrl (the field the studio shows and
  // Generate checks; sourceVideoUrl belongs to the Avatar tab and may still hold its video), and a field goes only to a
  // mode that takes it (hf.fields: preset_id is Restyle's alone).
  if (model.api === "higgsfield") {
    const takes = (f) => !model.hf?.fields || model.hf.fields.includes(f);
    const video = genType === "v2v" ? userSettings.sourceImageUrl : (userSettings.sourceVideoUrl || userSettings.sourceImageUrl);
    if (video) payload.video_url = video.trim();
    if (takes("image_urls") && userSettings.sourceImageUrls?.length > 0) {
      payload.image_urls = userSettings.sourceImageUrls.filter(Boolean);
    } else if (takes("image_urls") && userSettings.sourceImageUrl && genType !== "v2v") {
      payload.image_urls = [userSettings.sourceImageUrl.trim()];
    }
    if (takes("preset_id") && (userSettings.presetId || userSettings.selectedPreset)) {
      payload.preset_id = userSettings.presetId || userSettings.selectedPreset;
    }
  }

  // Source image/video/audio for avatar models.
  if (genType === "avatar" && userSettings.sourceImageUrl && !p.noSourceImage) {
    const imageParam = p.imageParam || "image";
    // Array-style image fields (reference_images, images, ...) take every reference photo;
    // singular fields (image, avatar) take only the primary one — mirrors the i2v branch.
    if (imageParam !== "image" && imageParam !== "avatar") {
      const refs = [userSettings.sourceImageUrl.trim()];
      (userSettings.sourceImageUrls || []).forEach(u => {
        if (u?.trim() && !refs.includes(u.trim())) refs.push(u.trim());
      });
      const limit = Math.max(1, Number.parseInt(p.maxImages, 10) || refs.length);
      payload[imageParam] = refs.slice(0, limit);
    } else {
      payload[imageParam] = userSettings.sourceImageUrl.trim();
      const auxiliaryImage = userSettings.sourceImageUrls?.find(url => url?.trim())?.trim();
      if (p.auxImageParam && auxiliaryImage) payload[p.auxImageParam] = auxiliaryImage;
    }
  }
  if (genType === "avatar" && (model.requiresAudio || p.audioParam) && userSettings.sourceAudioUrl) {
    payload[p.audioParam || "audio"] = userSettings.sourceAudioUrl.trim();
  }
  if (genType === "avatar" && (model.requiresVideo || p.videoParam) && userSettings.sourceVideoUrl) {
    payload[p.videoParam || "video"] = userSettings.sourceVideoUrl.trim();
  }

  // Output format — only for WaveSpeed-hosted models that support it
  if ((genType === "image" || genType === "i2i") && p.outputFormat !== false) {
    payload.output_format = "png";
  }
  // i23d models don't take output_format — they always return their natural mesh format

  // Batch num_images — for models that support generating multiple images per request
  if (userSettings.numImages && userSettings.numImages > 1 && p.maxBatchImages > 1 && (genType === "image" || genType === "i2i")) {
    const maxBatch = p.maxBatchImages;
    payload.num_images = Math.min(parseInt(userSettings.numImages), maxBatch);
  }

  // Model-specific optional params
  if (p.optional) {
    for (const [key, config] of Object.entries(p.optional)) {
      if (config.payload === false) continue;
      const userVal = userSettings[key];
      if (userVal !== undefined && userVal !== config.default) {
        payload[config.paramName] = config.type === "number" ? parseFloat(userVal) : userVal;
      }
    }
  }

  // Final belt-and-suspenders: validate every field against model schema
  // (defensive against any code path that might write an invalid value)
  return validatePayload(payload, model);
}
