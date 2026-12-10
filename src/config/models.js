import { MODEL_RELEASED } from "./modelReleaseDates.js";

// ─── PROVIDER COLORS ───
export const PROVIDER_COLORS = {
  Google: "#4285f4", ByteDance: "#fe2c55", OpenAI: "#10a37f", Alibaba: "#ff6a00",
  Kwaivgi: "#7c3aed", WaveSpeed: "#06b6d4", Vidu: "#ec4899", Minimax: "#f59e0b",
  BFL: "#a855f7", Luma: "#f472b6", PixVerse: "#22d3ee", Pika: "#fb923c",
  Runway: "#14b8a6", NVIDIA: "#76b900",
  xAI: "#9ca3af", Krea: "#facc15", Ideogram: "#38bdf8", Recraft: "#f43f5e", Microsoft: "#0ea5e9",
  Pruna: "#84cc16", HeyGen: "#8b5cf6", Tripo: "#2dd4bf", Meshy: "#c084fc",
  "Sand AI": "#f97316", Kandinsky: "#e11d48",
};

// Resolution presets for common schemes
const RES_NANO = {
  paramName: "resolution",
  options: [
    { label: "1K", value: "1k" },
    { label: "2K", value: "2k" },
    { label: "4K", value: "4k" },
  ],
  default: "1k",
};
const RES_NANO_2K = {
  paramName: "resolution",
  options: [
    { label: "2K", value: "2k" },
    { label: "4K", value: "4k" },
  ],
  default: "2k",
};
const RES_NANO_12 = {
  paramName: "resolution",
  options: [
    { label: "1K", value: "1k" },
    { label: "2K", value: "2k" },
  ],
  default: "1k",
};
const RES_FLUX = {
  paramName: "size",
  options: [
    { label: "512x512", value: "512*512" },
    { label: "768x768", value: "768*768" },
    { label: "1024x1024", value: "1024*1024" },
    { label: "1024x768 (4:3)", value: "1024*768" },
    { label: "768x1024 (3:4)", value: "768*1024" },
    { label: "1024x576 (16:9)", value: "1024*576" },
    { label: "576x1024 (9:16)", value: "576*1024" },
    { label: "1280x720 (HD)", value: "1280*720" },
    { label: "1536x1024", value: "1536*1024" },
  ],
  default: "1024*1024",
};
const RES_SEEDREAM = {
  paramName: "size",
  options: [
    { label: "1024x1024", value: "1024*1024" },
    { label: "2048x2048", value: "2048*2048" },
    { label: "1024x768", value: "1024*768" },
    { label: "768x1024", value: "768*1024" },
  ],
  default: "1024*1024",
};
const RES_SEEDREAM5 = {
  paramName: "size",
  options: [
    { label: "2048x2048 (1:1)", value: "2048*2048" },
    { label: "2560x1440 (16:9)", value: "2560*1440" },
    { label: "1440x2560 (9:16)", value: "1440*2560" },
    { label: "2048x1536 (4:3)", value: "2048*1536" },
    { label: "1536x2048 (3:4)", value: "1536*2048" },
    { label: "4096x4096", value: "4096*4096" },
  ],
  default: "2048*2048",
};
const RES_QWEN_PRO = {
  paramName: "size",
  options: [
    { label: "1024x1024 (1:1)", value: "1024*1024" },
    { label: "1024x576 (16:9)", value: "1024*576" },
    { label: "576x1024 (9:16)", value: "576*1024" },
    { label: "1024x768 (4:3)", value: "1024*768" },
    { label: "768x1024 (3:4)", value: "768*1024" },
    { label: "2048x2048", value: "2048*2048" },
  ],
  default: "1024*1024",
};
const RES_KANDINSKY = {
  paramName: "resolution",
  options: [
    { label: "512p", value: "512p" },
    { label: "1024p", value: "1024p" },
  ],
  default: "512p",
};
const AR_SEEDANCE = {
  paramName: "aspect_ratio",
  options: [
    { label: "21:9", value: "21:9" },
    { label: "16:9", value: "16:9" },
    { label: "4:3", value: "4:3" },
    { label: "1:1", value: "1:1" },
    { label: "3:4", value: "3:4" },
    { label: "9:16", value: "9:16" },
  ],
  default: "16:9",
};
const AR_KANDINSKY = {
  paramName: "aspect_ratio",
  options: [
    { label: "3:2", value: "3:2" },
    { label: "1:1", value: "1:1" },
    { label: "2:3", value: "2:3" },
  ],
  default: "3:2",
};
const RES_WAN_T2I = {
  paramName: "size",
  options: [
    { label: "1024x1024", value: "1024*1024" },
    { label: "768x1024", value: "768*1024" },
    { label: "1024x768", value: "1024*768" },
  ],
  default: "1024*1024",
};
const RES_VIDEO_720_1080 = {
  paramName: "resolution",
  options: [
    { label: "720p", value: "720p" },
    { label: "1080p", value: "1080p" },
  ],
  default: "720p",
};
const RES_VIDEO_720 = {
  paramName: "resolution",
  options: [{ label: "720p", value: "720p" }],
  default: "720p",
};
const RES_VIDEO_480 = {
  paramName: "resolution",
  options: [{ label: "480p", value: "480p" }],
  default: "480p",
};
const RES_VIDEO_WAN = {
  paramName: "size",
  options: [
    { label: "1280x720", value: "1280*720" },
    { label: "720x1280", value: "720*1280" },
    { label: "1920x1080", value: "1920*1080" },
    { label: "1080x1920", value: "1080*1920" },
    { label: "832x480", value: "832*480" },
    { label: "480x832", value: "480*832" },
  ],
  default: "1280*720",
};
const AR_STANDARD = {
  paramName: "aspect_ratio",
  options: [
    { label: "16:9", value: "16:9" },
    { label: "9:16", value: "9:16" },
    { label: "1:1", value: "1:1" },
    { label: "4:3", value: "4:3" },
    { label: "3:4", value: "3:4" },
  ],
  default: "16:9",
};
const AR_BRIA = {
  paramName: "aspect_ratio",
  options: [
    { label: "1:1", value: "1:1" },
    { label: "16:9", value: "16:9" },
    { label: "9:16", value: "9:16" },
    { label: "3:2", value: "3:2" },
    { label: "2:3", value: "2:3" },
    { label: "4:3", value: "4:3" },
    { label: "3:4", value: "3:4" },
    { label: "4:5", value: "4:5" },
    { label: "5:4", value: "5:4" },
  ],
  default: "1:1",
};
const AR_GPT = {
  paramName: "aspect_ratio",
  options: [
    { label: "1:1", value: "1:1" },
    { label: "16:9", value: "16:9" },
    { label: "9:16", value: "9:16" },
    { label: "3:2", value: "3:2" },
    { label: "2:3", value: "2:3" },
    { label: "3:4", value: "3:4" },
    { label: "4:3", value: "4:3" },
    { label: "4:5", value: "4:5" },
    { label: "5:4", value: "5:4" },
    { label: "21:9", value: "21:9" },
  ],
  default: "1:1",
};
const QUALITY_GPT = {
  paramName: "quality",
  options: [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
  ],
  default: "low",
};
const AR_KLING = {
  paramName: "aspect_ratio",
  options: [
    { label: "16:9", value: "16:9" },
    { label: "9:16", value: "9:16" },
    { label: "1:1", value: "1:1" },
  ],
  default: "16:9",
};
const AR_VEO = {
  paramName: "aspect_ratio",
  options: [
    { label: "16:9", value: "16:9" },
    { label: "9:16", value: "9:16" },
  ],
  default: "16:9",
};
// ─── New presets for the 2026-06 model additions (Part B) ───
const RES_VIDEO_480_4K = {
  paramName: "resolution",
  options: [
    { label: "480p", value: "480p" }, { label: "720p", value: "720p" },
    { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" },
  ],
  default: "720p",
};
const RES_VIDEO_480_1080 = {
  paramName: "resolution",
  options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }],
  default: "720p",
};
const RES_VIDEO_480_720 = {
  paramName: "resolution",
  options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }],
  default: "480p",
};
const RES_COSMOS_I2V = {
  paramName: "resolution",
  options: [{ label: "256p", value: "256p" }, { label: "480p", value: "480p" }, { label: "720p", value: "720p" }],
  default: "480p",
};
const DUR_SEEDANCE = { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 };
const DUR_KLING3 = { options: [3, 5, 10, 15], default: 5 };
const DUR_COSMOS = { options: [1, 2, 3, 4, 5, 6, 7], default: 5 };

// Current-generation WaveSpeed schemas use a shared set of wide image ratios.
const AR_IMAGE_WIDE = {
  paramName: "aspect_ratio",
  options: [
    { label: "1:1", value: "1:1" }, { label: "1:2", value: "1:2" },
    { label: "2:1", value: "2:1" }, { label: "1:3", value: "1:3" },
    { label: "3:1", value: "3:1" }, { label: "2:3", value: "2:3" },
    { label: "3:2", value: "3:2" }, { label: "3:4", value: "3:4" },
    { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" },
    { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" },
    { label: "16:9", value: "16:9" }, { label: "9:21", value: "9:21" },
    { label: "21:9", value: "21:9" },
  ],
  default: "1:1",
};
const AR_NANO2 = {
  paramName: "aspect_ratio",
  options: [
    { label: "1:1", value: "1:1" }, { label: "3:2", value: "3:2" },
    { label: "2:3", value: "2:3" }, { label: "3:4", value: "3:4" },
    { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" },
    { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" },
    { label: "16:9", value: "16:9" }, { label: "21:9", value: "21:9" },
    { label: "1:4", value: "1:4" }, { label: "4:1", value: "4:1" },
    { label: "1:8", value: "1:8" }, { label: "8:1", value: "8:1" },
  ],
  default: "1:1",
};
const AR_NANO_PRO = {
  ...AR_NANO2,
  options: AR_NANO2.options.filter(option => !["1:4", "4:1", "1:8", "8:1"].includes(option.value)),
};
const RES_PHOTA = {
  paramName: "resolution",
  options: [{ label: "1K", value: "1K" }, { label: "4K", value: "4K" }],
  default: "1K",
};
const AR_PHOTA = {
  paramName: "aspect_ratio",
  options: ["auto", "1:1", "16:9", "4:3", "3:4", "9:16"].map(value => ({ label: value, value })),
  default: "auto",
};
const AR_KLING_IMAGE = {
  paramName: "aspect_ratio",
  options: [
    { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" },
    { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" },
    { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" },
    { label: "2:3", value: "2:3" }, { label: "21:9", value: "21:9" },
  ],
  default: "16:9",
};
const AR_WAN3 = {
  paramName: "aspect_ratio",
  options: [
    { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" },
    { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" },
    { label: "3:4", value: "3:4" },
  ],
  default: "16:9",
};
const AR_FLUX3 = {
  paramName: "aspect_ratio",
  options: [
    { label: "21:9", value: "21:9" }, { label: "2:1", value: "2:1" },
    { label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" },
    { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" },
    { label: "9:16", value: "9:16" },
  ],
  default: "16:9",
};
const AR_H3 = {
  paramName: "aspect_ratio",
  options: [
    { label: "21:9", value: "21:9" }, { label: "16:9", value: "16:9" },
    { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" },
    { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" },
  ],
  default: "16:9",
};
const AR_H3_WS = {
  ...AR_H3,
  options: [...AR_H3.options, { label: "9:21", value: "9:21" }],
};
const AR_LUMA_SIZE = {
  paramName: "size",
  options: [
    { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" },
    { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" },
    { label: "3:4", value: "3:4" },
  ],
  default: "16:9",
};
const AR_LUMA_REFRAME = {
  ...AR_LUMA_SIZE,
  options: [...AR_LUMA_SIZE.options, { label: "21:9", value: "21:9" }],
};
const RES_IMAGE_1K_2K = {
  paramName: "resolution",
  options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }],
  default: "1k",
};
const RES_IMAGE_1K_15K_2K = {
  paramName: "resolution",
  options: [{ label: "1K", value: "1k" }, { label: "1.5K", value: "1.5k" }, { label: "2K", value: "2k" }],
  default: "1k",
};
const RES_IMAGE_1K_2K_4K = {
  paramName: "resolution",
  options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }],
  default: "1k",
};
const RES_NANO2 = {
  paramName: "resolution",
  options: [
    { label: "0.5K", value: "0.5k" }, { label: "1K", value: "1k" },
    { label: "2K", value: "2k" }, { label: "4K", value: "4k" },
  ],
  default: "1k",
};
const RES_NANO2_FAST = {
  paramName: "resolution",
  options: [{ label: "2K", value: "2k" }, { label: "4K", value: "4k" }],
  default: "2k",
};
const RES_VIDEO_480_720_1080 = {
  paramName: "resolution",
  options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }],
  default: "720p",
};
const RES_VIDEO_480_720_1080_4K = {
  paramName: "resolution",
  options: [...RES_VIDEO_480_720_1080.options, { label: "4K", value: "4k" }],
  default: "720p",
};
const RES_VIDEO_540_720_1080 = {
  paramName: "resolution",
  options: [{ label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }],
  default: "540p",
};
const RES_VIDEO_540_720_1080_DEFAULT_720 = {
  ...RES_VIDEO_540_720_1080,
  default: "720p",
};
const RES_VIDEO_360_540_720_1080 = {
  paramName: "resolution",
  options: [
    { label: "360p", value: "360p" }, { label: "540p", value: "540p" },
    { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" },
  ],
  default: "720p",
};
const RES_VIDEO_720_1080_2K_4K = {
  paramName: "resolution",
  options: [
    { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" },
    { label: "2K", value: "2k" }, { label: "4K", value: "4k" },
  ],
  default: "720p",
};
const RES_VIDEO_H3 = {
  paramName: "resolution",
  options: [{ label: "480p", value: "480p" }, { label: "540p", value: "540p" }, { label: "768p", value: "768p" }, { label: "1080p", value: "1080p" }],
  default: "480p",
};
const RES_VIDEO_H3_OFFICIAL = {
  paramName: "resolution",
  options: [{ label: "768p", value: "768p" }, { label: "2K", value: "2k" }],
  default: "768p",
};
const RES_VIDEO_FLUX3 = {
  paramName: "resolution",
  options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }],
  default: "720p",
};
const DUR_2_30 = Array.from({ length: 29 }, (_, i) => i + 2);
const DUR_1_15 = Array.from({ length: 15 }, (_, i) => i + 1);
const DUR_1_16 = Array.from({ length: 16 }, (_, i) => i + 1);
const DUR_3_15 = Array.from({ length: 13 }, (_, i) => i + 3);
const DUR_4_30 = Array.from({ length: 27 }, (_, i) => i + 4);
const DUR_5_20 = Array.from({ length: 16 }, (_, i) => i + 5);
const DUR_2_45 = Array.from({ length: 44 }, (_, i) => i + 2);
// HappyWan family aspect-ratio set (matches the live schema enum order).
const AR_HAPPYWAN = {
  paramName: "aspect_ratio",
  options: [
    { label: "16:9", value: "16:9" },
    { label: "9:16", value: "9:16" },
    { label: "1:1", value: "1:1" },
    { label: "4:3", value: "4:3" },
    { label: "3:4", value: "3:4" },
    { label: "21:9", value: "21:9" },
  ],
  default: "16:9",
};

// ─── MODEL REGISTRY ───
export const MODELS = {
  image: [
    // Google Nano Banana
    { id: "google/nano-banana-2/text-to-image", name: "Nano Banana 2", provider: "Google", price: 0.063, hot: true,
      params: { resolution: RES_NANO2, aspectRatio: AR_NANO2, negativePrompt: false, seed: false,
        optional: { enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false }, enableImageSearch: { paramName: "enable_image_search", type: "boolean", default: false } } } },
    { id: "google/nano-banana-2/text-to-image-fast", name: "Nano Banana 2 Fast", provider: "Google", price: 0.045, hot: true,
      params: { resolution: RES_NANO2_FAST, aspectRatio: AR_NANO2, negativePrompt: false, seed: false,
        optional: { enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "google/nano-banana-2-lite/text-to-image", name: "Nano Banana 2 Lite", provider: "Google", price: 0.04,
      params: { resolution: null, aspectRatio: AR_NANO2, negativePrompt: false, seed: false } },
    { id: "google/nano-banana-pro/text-to-image", name: "Nano Banana Pro", provider: "Google", price: 0.126, hot: true,
      params: { resolution: RES_NANO, aspectRatio: AR_NANO_PRO, negativePrompt: false, seed: false } },

    // Flux
    { id: "wavespeed-ai/flux-dev", name: "Flux Dev", provider: "WaveSpeed", price: 0.012,
      params: { resolution: RES_FLUX, negativePrompt: false, seed: true, maxBatchImages: 4, optional: { numInferenceSteps: { paramName: "num_inference_steps", type: "number", default: 28, min: 1, max: 50 }, guidanceScale: { paramName: "guidance_scale", type: "number", default: 3.5, min: 0, max: 20 } } } },
    { id: "wavespeed-ai/flux-schnell", name: "Flux Schnell", provider: "WaveSpeed", price: 0.003, hot: true,
      params: { resolution: RES_FLUX, negativePrompt: false, seed: true, maxBatchImages: 4 } },
    { id: "wavespeed-ai/flux-2-klein-4b/text-to-image-lora", name: "FLUX 2 Klein 4B", provider: "BFL", price: 0.013,
      params: { resolution: RES_FLUX, negativePrompt: false, seed: true, outputFormat: false } },
    { id: "wavespeed-ai/flux-2-klein-9b/text-to-image", name: "FLUX 2 Klein 9B", provider: "BFL", price: 0.01,
      params: { resolution: RES_FLUX, negativePrompt: false, seed: true, outputFormat: false } },

    // ByteDance Seedream
    { id: "bytedance/seedream-v5.0-lite", name: "Seedream 5.0 Lite", provider: "ByteDance", price: 0.035, hot: true,
      params: { resolution: RES_SEEDREAM5, negativePrompt: false, seed: false } },
    { id: "bytedance/seedream-v5.0-lite/sequential", name: "Seedream 5.0 Sequential", provider: "ByteDance", price: 0.035,
      params: { resolution: RES_SEEDREAM5, negativePrompt: false, seed: false, optional: { maxImages: { paramName: "max_images", type: "number", default: 1, min: 1, max: 15 } } } },
    { id: "bytedance/seedream-v5.0-flash", name: "Seedream 5.0 Flash", provider: "ByteDance", price: 0.0243, hot: true,
      params: { resolution: RES_IMAGE_1K_15K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false } },
    { id: "bytedance/seedream-v5.0-pro", name: "Seedream 5.0 Pro", provider: "ByteDance", price: 0.0405, flagship: true,
      params: { resolution: RES_IMAGE_1K_15K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false,
        optional: { promptOptimizationMode: { paramName: "prompt_optimization_mode", type: "enum", values: ["standard", "fast"], default: "standard" } } } },
    { id: "bytedance/seedream-v4.5", name: "Seedream 4.5", provider: "ByteDance", price: 0.04,
      params: { resolution: RES_SEEDREAM, negativePrompt: false, seed: false, outputFormat: false } },

    // Alibaba
    { id: "alibaba/wan-2.6/text-to-image", name: "WAN 2.6", provider: "Alibaba", price: 0.03,
      params: { resolution: RES_WAN_T2I, negativePrompt: false, seed: true, outputFormat: false, optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },

    // WaveSpeed / Alibaba
    { id: "wavespeed-ai/qwen-image-2.0-pro/text-to-image", name: "Qwen Image 2.0 Pro", provider: "Alibaba", price: 0.07, hot: true,
      params: { resolution: RES_QWEN_PRO, negativePrompt: false, seed: true, outputFormat: false } },
    { id: "alibaba/qwen-image-3.0/text-to-image", name: "Qwen Image 3.0", provider: "Alibaba", price: 0.03, hot: true,
      params: { resolution: RES_IMAGE_1K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: true, outputFormat: false,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "alibaba/qwen-image-3.0-pro/text-to-image", name: "Qwen Image 3.0 Pro", provider: "Alibaba", price: 0.04, flagship: true,
      params: { resolution: RES_IMAGE_1K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: true, outputFormat: false,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "wavespeed-ai/qwen-image/text-to-image", name: "Qwen Image", provider: "Alibaba", price: 0.02,
      params: { resolution: RES_QWEN_PRO, negativePrompt: false, seed: true } },
    /* DEAD 2026-12-09 (WaveSpeed removed: wavespeed-ai/phota/text-to-image)
{ id: "wavespeed-ai/phota/text-to-image", name: "Phota", provider: "WaveSpeed", price: 0.09,
      params: { resolution: RES_PHOTA, aspectRatio: AR_PHOTA, negativePrompt: false, seed: false, maxBatchImages: 4 } }, */

    // Luma
    { id: "luma/photon", name: "Luma Photon", provider: "Luma", price: 0.015,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false } },

    // OpenAI GPT Image 2.0
    { id: "openai/gpt-image-2/text-to-image", name: "GPT Image 2.0", provider: "OpenAI", price: 0.057, hot: true,
      params: { resolution: RES_NANO, aspectRatio: AR_GPT, negativePrompt: false, seed: false, outputFormat: false,
        optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high"], default: "medium" } } } },
    { id: "openai/gpt-image-2.5-flare/text-to-image", name: "GPT Image 2.5 Flare", provider: "OpenAI", price: 0.024, hot: true,
      params: { resolution: RES_IMAGE_1K_2K_4K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false,
        optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high", "xhigh", "max"], default: "medium" } } } },
    { id: "openai/gpt-image-2.5-sunburst/text-to-image", name: "GPT Image 2.5 Sunburst", provider: "OpenAI", price: 0.024, flagship: true,
      params: { resolution: RES_IMAGE_1K_2K_4K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false,
        optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high", "xhigh", "max"], default: "medium" } } } },

    // MiniMax H3 open-weights image generation
    { id: "wavespeed-ai/minimax-h3/text-to-image", name: "MiniMax H3 Image", provider: "Minimax", price: 0.02, hot: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "1.5K", value: "1.5k" }, { label: "2K", value: "2k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "1:2", value: "1:2" }, { label: "2:1", value: "2:1" }, { label: "1:3", value: "1:3" }, { label: "3:1", value: "3:1" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "9:21", value: "9:21" }, { label: "21:9", value: "21:9" }], default: "1:1" }, negativePrompt: false, seed: true } },
    { id: "wavespeed-ai/minimax-h3/text-to-image-lora", name: "MiniMax H3 Image LoRA", provider: "Minimax", price: 0.035,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "1.5K", value: "1.5k" }, { label: "2K", value: "2k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "1:2", value: "1:2" }, { label: "2:1", value: "2:1" }, { label: "1:3", value: "1:3" }, { label: "3:1", value: "3:1" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "9:21", value: "9:21" }, { label: "21:9", value: "21:9" }], default: "1:1" }, negativePrompt: false, seed: true } },

    // Kuaishou Kling O3 image generation
    { id: "kwaivgi/kling-image-o3/text-to-image", name: "Kling O3 Image", provider: "Kwaivgi", price: 0.028, hot: true,
      params: { resolution: RES_IMAGE_1K_2K_4K, aspectRatio: AR_KLING_IMAGE, negativePrompt: false, seed: false, maxBatchImages: 9 } },

    // Bria
    { id: "bria/text-to-image-3.2", name: "Bria 3.2", provider: "Bria", price: 0.04,
      params: { resolution: null, aspectRatio: AR_BRIA, negativePrompt: true, seed: true, outputFormat: false } },
    { id: "bria/fibo", name: "Bria FIBO", provider: "Bria", price: 0.04,
      params: { resolution: null, aspectRatio: AR_BRIA, negativePrompt: true, seed: true, outputFormat: false } },

    // ─── 2026-06 additions ───
    { id: "wavespeed-ai/qwen-image/text-to-image-2512", name: "Qwen Image 2512", provider: "Alibaba", price: 0.02,
      params: { resolution: RES_QWEN_PRO, negativePrompt: false, seed: true } },
    { id: "alibaba/wan-2.7/text-to-image", name: "WAN 2.7 Image", provider: "Alibaba", price: 0.03,
      params: { resolution: RES_WAN_T2I, negativePrompt: false, seed: true, outputFormat: false,
        optional: { thinkingMode: { paramName: "thinking_mode", type: "boolean", default: true } } } },
    { id: "nvidia/cosmos-3-super/text-to-image", name: "Cosmos 3 Super", provider: "NVIDIA", price: 0.04,
      params: { resolution: { paramName: "size", options: AR_STANDARD.options, default: "1:1" }, negativePrompt: false, seed: false } },
    { id: "google/gemini-3-pro-image/text-to-image", name: "Gemini 3 Pro Image", provider: "Google", price: 0.14,
      params: { resolution: RES_NANO, aspectRatio: AR_NANO_PRO, negativePrompt: false, seed: false } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    /* DEAD 2026-12-09 (WaveSpeed removed: microsoft/mai-image-2.5/text-to-image)
{ id: "microsoft/mai-image-2.5/text-to-image", name: "MAI Image 2.5", provider: "Microsoft", price: 0.0502,
      params: { resolution: null, aspectRatio: { paramName: "size", options: [{ label: "21:9", value: "21:9" }, { label: "16:9", value: "16:9" }, { label: "3:2", value: "3:2" }, { label: "4:3", value: "4:3" }, { label: "5:4", value: "5:4" }, { label: "1:1", value: "1:1" }, { label: "4:5", value: "4:5" }, { label: "3:4", value: "3:4" }, { label: "2:3", value: "2:3" }, { label: "9:16", value: "9:16" }], default: "1:1" }, negativePrompt: false, seed: false } }, */
    { id: "pruna-ai/p-image/text-to-image", name: "P-Image", provider: "Pruna", price: 0.005,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "Custom", value: "custom" }], default: "1:1" }, seed: true, optional: { width: { paramName: "width", type: "number", default: 512, min: 256, max: 1440 }, height: { paramName: "height", type: "number", default: 512, min: 256, max: 1440 } } } },
    { id: "recraft-ai/recraft-v4.1-flash/text-to-image", name: "Recraft 4.1 Flash", provider: "Recraft", price: 0.008,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }], default: "1:1" }, outputFormat: false } },
    { id: "recraft-ai/recraft-v4.1-pro/text-to-image", name: "Recraft 4.1 Pro", provider: "Recraft", price: 0.25,
      params: { resolution: { paramName: "image_size", options: [{ label: "1:1", value: "1:1" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }], default: "1:1" }, aspectRatio: null, outputFormat: false } },
    { id: "recraft-ai/recraft-v4.1/text-to-image", name: "Recraft 4.1", provider: "Recraft", price: 0.04,
      params: { resolution: { paramName: "image_size", options: [{ label: "1:1", value: "1:1" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }], default: "1:1" }, aspectRatio: null, outputFormat: false } },
    { id: "x-ai/grok-imagine-image-v2.0/text-to-image", name: "Grok Imagine Image 2.0", provider: "xAI", price: 0.08,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }], default: "2k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "2:1", value: "2:1" }, { label: "1:2", value: "1:2" }, { label: "19.5:9", value: "19.5:9" }, { label: "9:19.5", value: "9:19.5" }, { label: "20:9", value: "20:9" }, { label: "9:20", value: "9:20" }], default: "1:1" }, outputFormat: false, optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium"], default: "medium" } } } },
    { id: "black-forest-labs/flux-3/text-to-image", name: "Flux 3", provider: "BFL", price: 0.05,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "21:9", value: "21:9" }, { label: "2:1", value: "2:1" }, { label: "16:9", value: "16:9" }, { label: "3:2", value: "3:2" }, { label: "7:5", value: "7:5" }, { label: "4:3", value: "4:3" }, { label: "5:4", value: "5:4" }, { label: "1:1", value: "1:1" }, { label: "4:5", value: "4:5" }, { label: "3:4", value: "3:4" }, { label: "5:7", value: "5:7" }, { label: "2:3", value: "2:3" }, { label: "9:16", value: "9:16" }, { label: "1:2", value: "1:2" }], default: "1:1" }, negativePrompt: false, seed: false } },
    { id: "google/nano-banana-2.1/text-to-image", name: "Nano Banana 2.1", provider: "Google", price: 0.036,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "21:9", value: "21:9" }, { label: "1:4", value: "1:4" }, { label: "4:1", value: "4:1" }, { label: "1:8", value: "1:8" }, { label: "8:1", value: "8:1" }], default: "1:1" }, negativePrompt: false, seed: false, optional: { enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false }, enableImageSearch: { paramName: "enable_image_search", type: "boolean", default: false } } } },
    { id: "ideogram-ai/ideogram-v4.5", name: "Ideogram 4.5", provider: "Ideogram", price: 0.06,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }], default: "1:1" }, negativePrompt: false, seed: false, outputFormat: false, optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high"], default: "medium" } } } },
    { id: "krea/v3/text-to-image", name: "Krea 3", provider: "Krea", price: 0.03,
      params: { resolution: { paramName: "size", options: [{ label: "1K", value: "1024*1024" }, { label: "2K", value: "2048*2048" }], default: "1024*1024" }, negativePrompt: true, seed: true, optional: { model: { paramName: "model", type: "enum", values: ["berry", "jam"], default: "berry" }, reasoningLevel: { paramName: "reasoning_level", type: "enum", values: ["low", "medium"], default: "low" } } } },
// ─── 2026-11-30 additions (owner: "add all of magi models" + WAN/Qwen/ByteDance/Kandinsky refresh; params, prices and
//     release dates verified against WaveSpeed public schemas and the pricing API) ───
    { id: "bytedance/seedream-v5.5", name: "Seedream 5.5", provider: "ByteDance", price: 0.019, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"1k","value":"1k"},{"label":"1.5k","value":"1.5k"},{"label":"2k","value":"2k"},{"label":"3k","value":"3k"}],"default":"1k"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"1:1","value":"1:1"},{"label":"1:2","value":"1:2"},{"label":"2:1","value":"2:1"},{"label":"1:3","value":"1:3"},{"label":"3:1","value":"3:1"},{"label":"2:3","value":"2:3"},{"label":"3:2","value":"3:2"},{"label":"3:4","value":"3:4"},{"label":"4:3","value":"4:3"},{"label":"4:5","value":"4:5"},{"label":"5:4","value":"5:4"},{"label":"9:16","value":"9:16"},{"label":"16:9","value":"16:9"},{"label":"9:21","value":"9:21"},{"label":"21:9","value":"21:9"}],"default":"1:1"},"negativePrompt":false,"optional":{"background":{"paramName":"background","type":"enum","values":["auto","transparent","opaque"],"default":"auto"}}} },
    { id: "alibaba/wan-2.7/text-to-image-pro", name: "WAN 2.7 T2I Pro", provider: "Alibaba", price: 0.075, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"},{"label":"2048x2048","value":"2048*2048"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"outputFormat":false,"optional":{"thinkingMode":{"paramName":"thinking_mode","type":"boolean","default":true}}} },
    { id: "alibaba/wan-2.5/text-to-image", name: "WAN 2.5 T2I", provider: "Alibaba", price: 0.03, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"768x1024","value":"768*1024"},{"label":"1024x768","value":"1024*768"}],"default":"1024*1024"},"seed":true,"negativePrompt":true,"outputFormat":false,"optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "bytedance/seedream-v4", name: "Seedream 4.0", provider: "ByteDance", price: 0.027, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"2048x2048","value":"2048*2048"},{"label":"1024x768","value":"1024*768"},{"label":"768x1024","value":"768*1024"}],"default":"1024*1024"},"negativePrompt":false,"outputFormat":false} },
    { id: "bytedance/seedream-v4.5/sequential", name: "Seedream 4.5 Sequential", provider: "ByteDance", price: 0.04, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"2048x2048","value":"2048*2048"},{"label":"1024x768","value":"1024*768"},{"label":"768x1024","value":"768*1024"}],"default":"1024*1024"},"negativePrompt":false,"outputFormat":false,"optional":{"maxImages":{"paramName":"max_images","type":"number","default":1,"min":1,"max":15}}} },
    { id: "bytedance/seedream-v4/sequential", name: "Seedream 4.0 Sequential", provider: "ByteDance", price: 0.027, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"2048x2048","value":"2048*2048"},{"label":"1024x768","value":"1024*768"},{"label":"768x1024","value":"768*1024"}],"default":"1024*1024"},"negativePrompt":false,"outputFormat":false,"optional":{"maxImages":{"paramName":"max_images","type":"number","default":1,"min":1,"max":15}}} },
    { id: "wavespeed-ai/qwen-image-2.1/text-to-image", name: "Qwen Image 2.1", provider: "Alibaba", price: 0.02, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"1k","value":"1k"},{"label":"1.5k","value":"1.5k"},{"label":"2k","value":"2k"}],"default":"1k"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"1:1","value":"1:1"},{"label":"1:2","value":"1:2"},{"label":"2:1","value":"2:1"},{"label":"1:3","value":"1:3"},{"label":"3:1","value":"3:1"},{"label":"2:3","value":"2:3"},{"label":"3:2","value":"3:2"},{"label":"3:4","value":"3:4"},{"label":"4:3","value":"4:3"},{"label":"4:5","value":"4:5"},{"label":"5:4","value":"5:4"},{"label":"9:16","value":"9:16"},{"label":"16:9","value":"16:9"},{"label":"9:21","value":"9:21"},{"label":"21:9","value":"21:9"}],"default":"1:1"},"seed":true,"negativePrompt":false} },
    { id: "wavespeed-ai/qwen-image-2.0/text-to-image", name: "Qwen Image 2.0", provider: "Alibaba", price: 0.03, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"},{"label":"2048x2048","value":"2048*2048"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"outputFormat":false} },
    { id: "wavespeed-ai/qwen-image-max/text-to-image", name: "Qwen Image Max", provider: "Alibaba", price: 0.07, flagship: true, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"outputFormat":false} },
    { id: "wavespeed-ai/jib-mix-qwen-image/text-to-image", name: "Jib Mix Qwen", provider: "Alibaba", price: 0.02, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false} },
    { id: "wavespeed-ai/wan-2.2/text-to-image-realism", name: "WAN 2.2 Realism", provider: "WaveSpeed", price: 0.025, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false} },
    { id: "wavespeed-ai/wan-2.1/text-to-image", name: "WAN 2.1 T2I", provider: "WaveSpeed", price: 0.02, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"optional":{"strength":{"paramName":"strength","type":"number","default":0.6,"min":0,"max":1}}} },

  ],

  i2i: [
    // Google Nano Banana Edit
    { id: "google/nano-banana-2/edit", name: "Nano Banana 2 Edit", provider: "Google", price: 0.063, hot: true,
      params: { resolution: RES_NANO2, aspectRatio: AR_NANO2, negativePrompt: false, seed: false, maxImages: 14,
        optional: { enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false }, enableImageSearch: { paramName: "enable_image_search", type: "boolean", default: false } } } },
    { id: "google/nano-banana-2/edit-fast", name: "Nano Banana 2 Edit Fast", provider: "Google", price: 0.045, hot: true,
      params: { resolution: RES_NANO2_FAST, aspectRatio: AR_NANO2, negativePrompt: false, seed: false, maxImages: 14,
        optional: { enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "google/nano-banana-2-lite/edit", name: "Nano Banana 2 Lite Edit", provider: "Google", price: 0.04,
      params: { resolution: null, aspectRatio: AR_NANO2, negativePrompt: false, seed: false, maxImages: 4 } },
    { id: "google/nano-banana-pro/edit", name: "Nano Banana Pro Edit", provider: "Google", price: 0.126, hot: true,
      params: { resolution: RES_NANO, aspectRatio: AR_NANO_PRO, negativePrompt: false, seed: false, maxImages: 8 } },
    { id: "google/gemini-2.5-flash-image/edit", name: "Gemini 2.5 Flash Edit", provider: "Google", price: 0.038,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "21:9", value: "21:9" }], default: "1:1" }, negativePrompt: false, seed: false, maxImages: 10, outputFormat: false } },

    // ByteDance
    { id: "bytedance/seedream-v5.0-lite/edit", name: "Seedream 5.0 Lite Edit", provider: "ByteDance", price: 0.035, hot: true,
      params: { resolution: RES_SEEDREAM5, negativePrompt: false, seed: false, maxImages: 10 } },
    { id: "bytedance/seedream-v5.0-lite/edit-sequential", name: "Seedream 5.0 Edit Sequential", provider: "ByteDance", price: 0.035,
      params: { resolution: RES_SEEDREAM5, negativePrompt: false, seed: false, maxImages: 10, optional: { maxOutputImages: { paramName: "max_images", type: "number", default: 1, min: 1, max: 15 } } } },
    { id: "bytedance/seedream-v5.0-flash/edit", name: "Seedream 5.0 Flash Edit", provider: "ByteDance", price: 0.0243, hot: true,
      params: { resolution: RES_IMAGE_1K_15K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false, maxImages: 10 } },
    { id: "bytedance/seedream-v5.0-pro/edit", name: "Seedream 5.0 Pro Edit", provider: "ByteDance", price: 0.0405, flagship: true,
      params: { resolution: RES_IMAGE_1K_15K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false, maxImages: 10,
        optional: { promptOptimizationMode: { paramName: "prompt_optimization_mode", type: "enum", values: ["standard", "fast"], default: "standard" } } } },
    { id: "bytedance/seedream-v5.0-flash/layer-decomposition", name: "Seedream 5.0 Flash Layers", provider: "ByteDance", price: 0.459,
      params: { resolution: RES_IMAGE_1K_15K_2K, negativePrompt: false, seed: false, imageParam: "image", noPrompt: true } },
    { id: "bytedance/seedream-v5.0-pro/layer-decomposition", name: "Seedream 5.0 Pro Layers", provider: "ByteDance", price: 0.765,
      params: { resolution: RES_IMAGE_1K_15K_2K, negativePrompt: false, seed: false, imageParam: "image", noPrompt: true,
        optional: { promptOptimizationMode: { paramName: "prompt_optimization_mode", type: "enum", values: ["standard", "fast"], default: "standard" } } } },
    { id: "bytedance/seedream-v4.5/edit", name: "Seedream 4.5 Edit", provider: "ByteDance", price: 0.04,
      params: { resolution: RES_SEEDREAM, negativePrompt: false, seed: false, outputFormat: false, maxImages: 10 } },

    // Alibaba WAN Edit
    { id: "alibaba/wan-2.7/image-edit", name: "WAN 2.7 Edit", provider: "Alibaba", price: 0.03, hot: true,
      params: { resolution: RES_WAN_T2I, negativePrompt: false, seed: true, outputFormat: false, maxImages: 9 } },
    { id: "alibaba/wan-2.7/image-edit-pro", name: "WAN 2.7 Edit Pro", provider: "Alibaba", price: 0.075,
      params: { resolution: RES_WAN_T2I, negativePrompt: false, seed: true, outputFormat: false, maxImages: 9 } },

    // Flux Edit
    { id: "wavespeed-ai/flux-2-pro/edit", name: "FLUX 2 Pro Edit", provider: "BFL", price: 0.06,
      params: { resolution: RES_FLUX, negativePrompt: false, seed: true, outputFormat: false, maxImages: 3 } },
    { id: "wavespeed-ai/flux-kontext-pro", name: "FLUX Kontext Pro", provider: "BFL", price: 0.04, hot: true,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "21:9", value: "21:9" }, { label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "3:2", value: "3:2" }, { label: "1:1", value: "1:1" }, { label: "2:3", value: "2:3" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }, { label: "9:21", value: "9:21" }], default: "16:9" }, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image" } },

    // WaveSpeed
    { id: "wavespeed-ai/qwen-image-2.0-pro/edit", name: "Qwen Image 2.0 Pro Edit", provider: "Alibaba", price: 0.07, hot: true,
      params: { resolution: { paramName: "size", options: [{ label: "1024x1024 (1:1)", value: "1024*1024" }, { label: "1024x576 (16:9)", value: "1024*576" }, { label: "576x1024 (9:16)", value: "576*1024" }, { label: "1024x768 (4:3)", value: "1024*768" }, { label: "768x1024 (3:4)", value: "768*1024" }, { label: "2048x2048", value: "2048*2048" }], default: "1024*1024" }, negativePrompt: false, seed: true, outputFormat: false, maxImages: 3 } },
    { id: "alibaba/qwen-image-3.0/edit", name: "Qwen Image 3.0 Edit", provider: "Alibaba", price: 0.033, hot: true,
      params: { resolution: RES_IMAGE_1K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: true, outputFormat: false, maxImages: 3,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "alibaba/qwen-image-3.0-pro/edit", name: "Qwen Image 3.0 Pro Edit", provider: "Alibaba", price: 0.043, flagship: true,
      params: { resolution: RES_IMAGE_1K_2K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: true, outputFormat: false, maxImages: 3,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "wavespeed-ai/qwen-image/edit", name: "Qwen Image Edit", provider: "Alibaba", price: 0.02,
      params: { resolution: null, negativePrompt: false, seed: true, imageParam: "image" } },
    /* DEAD 2026-12-09 (WaveSpeed removed: wavespeed-ai/phota/edit)
{ id: "wavespeed-ai/phota/edit", name: "Phota Edit", provider: "WaveSpeed", price: 0.09,
      params: { resolution: RES_PHOTA, aspectRatio: AR_PHOTA, negativePrompt: false, seed: false, maxImages: 3, maxBatchImages: 4 } }, */
    { id: "wavespeed-ai/firered-image-v1.1/edit", name: "FireRed Edit", provider: "WaveSpeed", price: 0.15,
      params: { resolution: RES_WAN_T2I, negativePrompt: false, seed: false, outputFormat: false } },
    { id: "wavespeed-ai/step1x-edit", name: "Step1X Edit", provider: "WaveSpeed", price: 0.03,
      params: { resolution: null, negativePrompt: false, seed: true, outputFormat: false, imageParam: "image" } },

    // OpenAI GPT Image 2.0 Edit
    { id: "openai/gpt-image-2/edit", name: "GPT Image 2.0 Edit", provider: "OpenAI", price: 0.0665, hot: true,
      params: { resolution: RES_NANO, aspectRatio: AR_GPT, negativePrompt: false, seed: false, outputFormat: false, maxImages: 4,
        optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high"], default: "medium" } } } },
    { id: "openai/gpt-image-2.5-flare/edit", name: "GPT Image 2.5 Flare Edit", provider: "OpenAI", price: 0.039, hot: true,
      params: { resolution: RES_IMAGE_1K_2K_4K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false, maxImages: 16,
        optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high", "xhigh", "max"], default: "medium" } } } },
    { id: "openai/gpt-image-2.5-sunburst/edit", name: "GPT Image 2.5 Sunburst Edit", provider: "OpenAI", price: 0.039, flagship: true,
      params: { resolution: RES_IMAGE_1K_2K_4K, aspectRatio: AR_IMAGE_WIDE, negativePrompt: false, seed: false, maxImages: 16,
        optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium", "high", "xhigh", "max"], default: "medium" } } } },

    // MiniMax H3 open-weights image editing
    { id: "wavespeed-ai/minimax-h3/image-edit", name: "MiniMax H3 Image Edit", provider: "Minimax", price: 0.03,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "1.5K", value: "1.5k" }, { label: "2K", value: "2k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "1:2", value: "1:2" }, { label: "2:1", value: "2:1" }, { label: "1:3", value: "1:3" }, { label: "3:1", value: "3:1" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "9:21", value: "9:21" }, { label: "21:9", value: "21:9" }], default: "1:1" }, negativePrompt: false, seed: true, maxImages: 9 } },
    { id: "wavespeed-ai/minimax-h3/image-edit-lora", name: "MiniMax H3 Image Edit LoRA", provider: "Minimax", price: 0.045,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "1.5K", value: "1.5k" }, { label: "2K", value: "2k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "1:2", value: "1:2" }, { label: "2:1", value: "2:1" }, { label: "1:3", value: "1:3" }, { label: "3:1", value: "3:1" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "9:21", value: "9:21" }, { label: "21:9", value: "21:9" }], default: "1:1" }, negativePrompt: false, seed: true, maxImages: 9 } },

    // Kuaishou Kling O3 multi-reference image editing
    { id: "kwaivgi/kling-image-o3/edit", name: "Kling O3 Image Edit", provider: "Kwaivgi", price: 0.028, hot: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "21:9", value: "21:9" }], default: "1:1" }, negativePrompt: false, seed: false, maxImages: 10, maxBatchImages: 9 } },

    // Bria FIBO Edit + utility tools
    { id: "bria/fibo/edit", name: "Bria FIBO Edit", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: true, seed: true, outputFormat: false, imageParam: "images", maxImages: 1 } },
    { id: "bria/fibo/image-blend", name: "Bria Blend", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image" } },
    { id: "bria/fibo/restore", name: "Bria Restore", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true } },
    { id: "bria/fibo/colorize", name: "Bria Colorize", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true,
        briaPreset: { paramName: "style", default: "contemporary color",
          options: [
            { label: "Contemporary", value: "contemporary color" },
            { label: "Vivid", value: "vivid color" },
            { label: "B&W", value: "black and white colors" },
            { label: "Sepia Vintage", value: "sepia vintage" },
          ] } } },
    { id: "bria/fibo/relight", name: "Bria Relight", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true,
        briaPreset: { paramName: "light_type", default: "midday",
          options: [
            { label: "Midday", value: "midday" },
            { label: "Sunrise", value: "sunrise light" },
            { label: "Moonlight", value: "moonlight lighting" },
            { label: "Fog", value: "fog-diffused lighting" },
          ] } } },
    { id: "bria/fibo/reseason", name: "Bria Reseason", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true,
        briaPreset: { paramName: "season", default: "summer",
          options: [
            { label: "Spring", value: "spring" },
            { label: "Summer", value: "summer" },
            { label: "Autumn", value: "autumn" },
            { label: "Winter", value: "winter" },
          ] } } },
    { id: "bria/expand", name: "Bria Expand", provider: "Bria", price: 0.04,
      params: { resolution: null, aspectRatio: AR_BRIA, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true } },
    { id: "bria/remove-background", name: "Bria Remove BG", provider: "Bria", price: 0.018,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true } },
    { id: "bria/increase-resolution", name: "Bria Upscale", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true,
        briaPreset: { paramName: "desired_increase", default: 2,
          options: [
            { label: "2x", value: 2 },
            { label: "4x", value: 4 },
          ] } } },
    // Models requiring complex inputs (mask, products) — will need follow-up UI for full support
    { id: "bria/eraser", name: "Bria Eraser", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true,
        maxImages: 2, auxImageParam: "mask_image", requiresSecondImage: true } },
    { id: "bria/embed-product", name: "Bria Embed Product", provider: "Bria", price: 0.04,
      params: { resolution: null, negativePrompt: false, seed: true, outputFormat: false, imageParam: "image", noPrompt: true,
        maxImages: 2, productImageParam: "products", requiresSecondImage: true,
        optional: {
          productX: { type: "number", default: 128, min: 0, max: 4096, payload: false },
          productY: { type: "number", default: 128, min: 0, max: 4096, payload: false },
          productWidth: { type: "number", default: 512, min: 1, max: 4096, payload: false },
          productHeight: { type: "number", default: 512, min: 1, max: 4096, payload: false },
        } } },

    // ─── 2026-06 additions ───
    { id: "wavespeed-ai/qwen-image/edit-2511", name: "Qwen Edit 2511", provider: "Alibaba", price: 0.02,
      params: { resolution: null, negativePrompt: false, seed: true, maxImages: 3 } },
    { id: "google/gemini-3-pro-image/edit", name: "Gemini 3 Pro Edit", provider: "Google", price: 0.14,
      params: { resolution: RES_NANO, aspectRatio: AR_NANO_PRO, negativePrompt: false, seed: false, maxImages: 8 } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    /* DEAD 2026-12-09 (WaveSpeed removed: microsoft/mai-image-2.5/edit)
{ id: "microsoft/mai-image-2.5/edit", name: "MAI Image 2.5 Edit", provider: "Microsoft", price: 0.0584,
      params: { resolution: null, aspectRatio: { paramName: "size", options: [{ label: "Auto", value: "auto" }, { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }], default: "auto" }, negativePrompt: false, seed: false, imageParam: "image", maxImages: 1 } }, */
    { id: "pruna-ai/p-image/edit", name: "P-Image Edit", provider: "Pruna", price: 0.01,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }], default: "1:1" }, seed: true, maxImages: 5 } },
    { id: "x-ai/grok-imagine-image-v2.0/edit", name: "Grok Imagine Image 2.0 Edit", provider: "xAI", price: 0.09,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }], default: "2k" }, negativePrompt: false, seed: false, outputFormat: false, maxImages: 3, optional: { quality: { paramName: "quality", type: "enum", values: ["low", "medium"], default: "medium" } } } },
    { id: "black-forest-labs/flux-3/image-edit", name: "Flux 3 Edit", provider: "BFL", price: 0.05,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "21:9", value: "21:9" }, { label: "2:1", value: "2:1" }, { label: "16:9", value: "16:9" }, { label: "3:2", value: "3:2" }, { label: "7:5", value: "7:5" }, { label: "4:3", value: "4:3" }, { label: "5:4", value: "5:4" }, { label: "1:1", value: "1:1" }, { label: "4:5", value: "4:5" }, { label: "3:4", value: "3:4" }, { label: "5:7", value: "5:7" }, { label: "2:3", value: "2:3" }, { label: "9:16", value: "9:16" }, { label: "1:2", value: "1:2" }], default: "1:1" }, negativePrompt: false, seed: false, maxImages: 10 } },
    { id: "google/nano-banana-2.1/edit", name: "Nano Banana 2.1 Edit", provider: "Google", price: 0.0378,
      params: { resolution: { paramName: "resolution", options: [{ label: "1K", value: "1k" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }], default: "1k" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "1:1", value: "1:1" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "3:4", value: "3:4" }, { label: "4:3", value: "4:3" }, { label: "4:5", value: "4:5" }, { label: "5:4", value: "5:4" }, { label: "9:16", value: "9:16" }, { label: "16:9", value: "16:9" }, { label: "21:9", value: "21:9" }, { label: "1:4", value: "1:4" }, { label: "4:1", value: "4:1" }, { label: "1:8", value: "1:8" }, { label: "8:1", value: "8:1" }], default: "1:1" }, negativePrompt: false, seed: false, maxImages: 14, optional: { enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false }, enableImageSearch: { paramName: "enable_image_search", type: "boolean", default: false } } } },
    { id: "ideogram-ai/ideogram-v4.5/edit", name: "Ideogram 4.5 Edit", provider: "Ideogram", price: 0.06,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", maxImages: 1, optional: { editPrecision: { paramName: "edit_precision", type: "enum", values: ["regular", "high"], default: "regular" }, quality: { paramName: "quality", type: "enum", values: ["very_low", "low", "medium", "high"], default: "medium" } } } },
    { id: "krea/v3/edit", name: "Krea 3 Edit", provider: "Krea", price: 0.24,
      params: { resolution: null, negativePrompt: true, seed: true, imageParam: "images", maxImages: 8, optional: { model: { paramName: "model", type: "enum", values: ["berry", "jam"], default: "berry" }, reasoningLevel: { paramName: "reasoning_level", type: "enum", values: ["low", "medium"], default: "low" } } } },
// ─── 2026-11-30 additions (owner: "add all of magi models" + WAN/Qwen/ByteDance/Kandinsky refresh; params, prices and
//     release dates verified against WaveSpeed public schemas and the pricing API) ───
    { id: "bytedance/seedream-v5.5/edit", name: "Seedream 5.5 Edit", provider: "ByteDance", price: 0.019, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"1k","value":"1k"},{"label":"1.5k","value":"1.5k"},{"label":"2k","value":"2k"},{"label":"3k","value":"3k"}],"default":"1k"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"1:1","value":"1:1"},{"label":"1:2","value":"1:2"},{"label":"2:1","value":"2:1"},{"label":"1:3","value":"1:3"},{"label":"3:1","value":"3:1"},{"label":"2:3","value":"2:3"},{"label":"3:2","value":"3:2"},{"label":"3:4","value":"3:4"},{"label":"4:3","value":"4:3"},{"label":"4:5","value":"4:5"},{"label":"5:4","value":"5:4"},{"label":"9:16","value":"9:16"},{"label":"16:9","value":"16:9"},{"label":"9:21","value":"9:21"},{"label":"21:9","value":"21:9"}],"default":"1:1"},"negativePrompt":false,"imageParam":"images","maxImages":10,"optional":{"background":{"paramName":"background","type":"enum","values":["auto","transparent","opaque"],"default":"auto"}}} },
    { id: "bytedance/seedream-v5.5/layer-decomposition", name: "Seedream 5.5 Layers", provider: "ByteDance", price: 0.57, params: {"resolution":{"paramName":"resolution","options":[{"label":"1k","value":"1k"},{"label":"1.5k","value":"1.5k"},{"label":"2k","value":"2k"}],"default":"1k"},"negativePrompt":false,"imageParam":"image","noPrompt":true,"optional":{"maxImages":{"paramName":"max_images","type":"number","default":30,"min":2,"max":100}}} },
    { id: "bytedance/seedream-v4.5/edit-sequential", name: "Seedream 4.5 Edit Sequential", provider: "ByteDance", price: 0.04, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"2048x2048","value":"2048*2048"},{"label":"1024x768","value":"1024*768"},{"label":"768x1024","value":"768*1024"}],"default":"1024*1024"},"negativePrompt":false,"outputFormat":false,"imageParam":"images","maxImages":10,"optional":{"maxImages":{"paramName":"max_images","type":"number","default":1,"min":1,"max":15}}} },
    { id: "alibaba/wan-2.6/image-edit", name: "WAN 2.6 Image Edit", provider: "Alibaba", price: 0.035, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"},{"label":"2048x2048","value":"2048*2048"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"outputFormat":false,"imageParam":"images","maxImages":3,"optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "alibaba/wan-2.5/image-edit", name: "WAN 2.5 Image Edit", provider: "Alibaba", price: 0.035, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"768x1024","value":"768*1024"},{"label":"1024x768","value":"1024*768"}],"default":"1024*1024"},"seed":true,"negativePrompt":true,"outputFormat":false,"imageParam":"images","maxImages":2} },
    { id: "bytedance/seedream-v4/edit", name: "Seedream 4.0 Edit", provider: "ByteDance", price: 0.027, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"2048x2048","value":"2048*2048"},{"label":"1024x768","value":"1024*768"},{"label":"768x1024","value":"768*1024"}],"default":"1024*1024"},"negativePrompt":false,"outputFormat":false,"imageParam":"images","maxImages":10} },
    { id: "bytedance/seedream-v4/edit-sequential", name: "Seedream 4.0 Edit Sequential", provider: "ByteDance", price: 0.027, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024","value":"1024*1024"},{"label":"2048x2048","value":"2048*2048"},{"label":"1024x768","value":"1024*768"},{"label":"768x1024","value":"768*1024"}],"default":"1024*1024"},"negativePrompt":false,"outputFormat":false,"imageParam":"images","maxImages":10,"optional":{"maxImages":{"paramName":"max_images","type":"number","default":1,"min":1,"max":15}}} },
    { id: "wavespeed-ai/kandinsky/image-sr-2.0", name: "Kandinsky Image SR 2.0", provider: "Kandinsky", price: 0.05, hot: true, params: {"resolution":null,"negativePrompt":false,"imageParam":"image","noPrompt":true,"optional":{"creativity":{"paramName":"creativity","type":"number","default":4,"min":0,"max":8},"targetResolution":{"paramName":"target_resolution","type":"enum","values":["2k","4k","8k"],"default":"4k"}}} },
    { id: "wavespeed-ai/qwen-image-2.1/edit", name: "Qwen Image 2.1 Edit", provider: "Alibaba", price: 0.03, params: {"resolution":{"paramName":"resolution","options":[{"label":"1k","value":"1k"},{"label":"1.5k","value":"1.5k"},{"label":"2k","value":"2k"}],"default":"1k"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"1:1","value":"1:1"},{"label":"1:2","value":"1:2"},{"label":"2:1","value":"2:1"},{"label":"1:3","value":"1:3"},{"label":"3:1","value":"3:1"},{"label":"2:3","value":"2:3"},{"label":"3:2","value":"3:2"},{"label":"3:4","value":"3:4"},{"label":"4:3","value":"4:3"},{"label":"4:5","value":"4:5"},{"label":"5:4","value":"5:4"},{"label":"9:16","value":"9:16"},{"label":"16:9","value":"16:9"},{"label":"9:21","value":"9:21"},{"label":"21:9","value":"21:9"}],"default":"1:1"},"seed":true,"negativePrompt":false,"imageParam":"images","maxImages":10} },
    { id: "wavespeed-ai/qwen-image-2.0/edit", name: "Qwen Image 2.0 Edit", provider: "Alibaba", price: 0.03, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"},{"label":"2048x2048","value":"2048*2048"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"outputFormat":false,"imageParam":"images","maxImages":3} },
    { id: "wavespeed-ai/qwen-image/edit-2509-multiple-angles", name: "Qwen Multiple Angles 2509", provider: "Alibaba", price: 0.025, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"imageParam":"images","maxImages":3,"optional":{"distance":{"paramName":"distance","type":"number","default":1,"min":0,"max":2},"horizontalAngle":{"paramName":"horizontal_angle","type":"number","default":0,"min":-90,"max":90},"verticalAngle":{"paramName":"vertical_angle","type":"number","default":0,"min":-30,"max":60}}} },
    { id: "wavespeed-ai/qwen-image-max/edit", name: "Qwen Image Max Edit", provider: "Alibaba", price: 0.07, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"outputFormat":false,"imageParam":"images","maxImages":3} },
    { id: "wavespeed-ai/qwen-image/edit-multiple-angles", name: "Qwen Multiple Angles", provider: "Alibaba", price: 0.025, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"imageParam":"images","maxImages":3,"optional":{"distance":{"paramName":"distance","type":"number","default":1,"min":0,"max":2},"horizontalAngle":{"paramName":"horizontal_angle","type":"number","default":0,"min":0,"max":359},"verticalAngle":{"paramName":"vertical_angle","type":"number","default":0,"min":-30,"max":60}}} },
    { id: "wavespeed-ai/qwen-image/layered", name: "Qwen Layered", provider: "Alibaba", price: 0.1, params: {"resolution":null,"negativePrompt":false,"outputFormat":false,"imageParam":"image","optional":{"numLayers":{"paramName":"num_layers","type":"number","default":4,"min":2,"max":8}}} },
    { id: "wavespeed-ai/qwen-image/edit-plus", name: "Qwen Edit Plus", provider: "Alibaba", price: 0.02, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"imageParam":"images","maxImages":3} },
    { id: "wavespeed-ai/wan-2.2/image-to-image", name: "WAN 2.2 Image to Image", provider: "WaveSpeed", price: 0.02, params: {"resolution":{"paramName":"size","options":[{"label":"1024x1024 (1:1)","value":"1024*1024"},{"label":"1024x576 (16:9)","value":"1024*576"},{"label":"576x1024 (9:16)","value":"576*1024"},{"label":"1024x768 (4:3)","value":"1024*768"},{"label":"768x1024 (3:4)","value":"768*1024"}],"default":"1024*1024"},"seed":true,"negativePrompt":false,"imageParam":"image","optional":{"strength":{"paramName":"strength","type":"number","default":0.6,"min":0,"max":1}}} },
    { id: "alibaba/qwen-image/translate", name: "Qwen Translate", provider: "Alibaba", price: 0.012, params: {"resolution":null,"negativePrompt":false,"outputFormat":false,"imageParam":"image","noPrompt":true,"optional":{"sourceLang":{"paramName":"source_lang","type":"enum","values":["auto","en","zh","ja","ko","fr","de","es","ru","ar"],"default":"auto"},"targetLang":{"paramName":"target_lang","type":"enum","values":["en","zh","ja","ko","fr","de","es","ru","ar"],"default":"zh"}}} },

  ],

  i23d: [
    // Image-to-3D models — input: source image, output: 3D mesh URL (.glb)
    { id: "wavespeed-ai/hunyuan3d-v3/image-to-3d", name: "Hunyuan3D V3", provider: "Tencent", price: 0.63,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "image", noPrompt: true } },
    /* DEAD 2026-12-09 (WaveSpeed removed: hyper3d/rodin-v2/image-to-3d)
{ id: "hyper3d/rodin-v2/image-to-3d", name: "Hyper3D Rodin v2", provider: "Hyper3D", price: 0.48,
      params: { resolution: null, negativePrompt: false, seed: false, outputFormat: false, imageParam: "images", maxImages: 4 } }, */
    { id: "tripo3d/h3.1/image-to-3d", name: "Tripo3D H3.1", provider: "Tripo3D", price: 0.36,
      params: { resolution: null, negativePrompt: false, seed: true, seedParam: "model_seed", outputFormat: false, imageParam: "image", noPrompt: true } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    { id: "meshy/v6/image-to-3d", name: "Meshy 6", provider: "Meshy", price: 1.44,
      params: { resolution: null, negativePrompt: false, seed: false, noPrompt: true, imageParam: "image", optional: { enablePbr: { paramName: "enable_pbr", type: "boolean", default: false }, shouldRemesh: { paramName: "should_remesh", type: "boolean", default: true }, shouldTexture: { paramName: "should_texture", type: "boolean", default: true }, symmetryMode: { paramName: "symmetry_mode", type: "enum", values: ["off", "auto", "on"], default: "auto" }, targetPolycount: { paramName: "target_polycount", type: "number", default: 30000, min: 100, max: 300000 }, topology: { paramName: "topology", type: "enum", values: ["quad", "triangle"], default: "triangle" } } } },
    { id: "meshy/v7.1/image-to-3d", name: "Meshy 7.1", provider: "Meshy", price: 1.44,
      params: { resolution: null, negativePrompt: false, seed: false, noPrompt: true, imageParam: "image", optional: { enablePbr: { paramName: "enable_pbr", type: "boolean", default: false }, enableRigging: { paramName: "enable_rigging", type: "boolean", default: false }, enableAnimation: { paramName: "enable_animation", type: "boolean", default: false }, geometryResolution: { paramName: "geometry_resolution", type: "enum", values: ["standard", "2k", "4k"], default: "standard" }, modelType: { paramName: "model_type", type: "enum", values: ["standard", "smart-topology"], default: "standard" }, shouldRemesh: { paramName: "should_remesh", type: "boolean", default: true }, shouldTexture: { paramName: "should_texture", type: "boolean", default: true }, symmetryMode: { paramName: "symmetry_mode", type: "enum", values: ["off", "auto", "on"], default: "auto" }, targetPolycount: { paramName: "target_polycount", type: "number", default: 30000, min: 100, max: 300000 }, topology: { paramName: "topology", type: "enum", values: ["quad", "triangle"], default: "triangle" } } } },
    { id: "tripo3d/p2/image-to-3d", name: "Tripo P2", provider: "Tripo", price: 1.32,
      params: { resolution: null, negativePrompt: false, seed: true, seedParam: "model_seed", outputFormat: false, imageParam: "image", noPrompt: true, optional: { textureQuality: { paramName: "texture_quality", type: "enum", values: ["standard", "detailed", "extreme"], default: "standard" }, texture: { paramName: "texture", type: "boolean", default: true }, pbr: { paramName: "pbr", type: "boolean", default: true }, quad: { paramName: "quad", type: "boolean", default: false } } } },
    { id: "bytedance/seed3d-2.0/image-to-3d", name: "Seed3D 2.0", provider: "ByteDance", price: 0.4,
      params: { resolution: null, negativePrompt: false, seed: false, noPrompt: true, imageParam: "image", optional: { subdivisionLevel: { paramName: "subdivision_level", type: "enum", values: ["low", "medium", "high"], default: "medium" } } } },
  ],

  t2v: [
    // ByteDance Seedance 2.5 — standard + Turbo
    { id: "bytedance/seedance-2.5/text-to-video", name: "Seedance 2.5", provider: "ByteDance", price: 1.62, hot: true,
      params: { resolution: RES_VIDEO_480_720_1080_4K, aspectRatio: AR_SEEDANCE, duration: { options: DUR_4_30, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "bytedance/seedance-2.5/text-to-video-turbo", name: "Seedance 2.5 Turbo", provider: "ByteDance", price: 0.90, flagship: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_SEEDANCE, duration: { options: DUR_4_30, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

    // Black Forest Labs FLUX 3 — production + Draft
    { id: "black-forest-labs/flux-3/text-to-video", name: "FLUX 3", provider: "BFL", price: 0.85, flagship: true,
      params: { resolution: RES_VIDEO_FLUX3, aspectRatio: AR_FLUX3, duration: { options: DUR_5_20, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    /* DEAD 2026-12-09 (WaveSpeed removed: black-forest-labs/flux-3/text-to-video-draft)
{ id: "black-forest-labs/flux-3/text-to-video-draft", name: "FLUX 3 Draft", provider: "BFL", price: 0.30, hot: true,
      params: { resolution: null, aspectRatio: AR_FLUX3, duration: { options: DUR_5_20, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } }, */

    // Alibaba WAN
    { id: "alibaba/wan-3.0/text-to-video", name: "WAN 3.0", provider: "Alibaba", price: 0.475, hot: true,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0-prime/text-to-video", name: "WAN 3.0 Prime", provider: "Alibaba", price: 0.7125, flagship: true,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-2.7/text-to-video", name: "WAN 2.7", provider: "Alibaba", price: 0.50, hot: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_STANDARD, duration: { options: [2,3,4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: true, seed: true, optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "alibaba/wan-2.5/text-to-video", name: "WAN 2.5", provider: "Alibaba", price: 0.5,
      params: { resolution: RES_VIDEO_WAN, duration: { options: [5,10], default: 5 }, negativePrompt: true, seed: true } },

    // Google Veo
    { id: "google/veo3", name: "Veo 3", provider: "Google", price: 3.20, hot: true, flagship: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3-fast", name: "Veo 3 Fast", provider: "Google", price: 1.20, hot: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1/text-to-video", name: "Veo 3.1", provider: "Google", price: 3.20, flagship: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "1080p" }, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1-fast/text-to-video", name: "Veo 3.1 Fast", provider: "Google", price: 1.20, hot: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "1080p" }, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1-lite/text-to-video", name: "Veo 3.1 Lite", provider: "Google", price: 0.30,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 6 }, negativePrompt: true, seed: true } },

    // OpenAI Sora 2 — all public text-to-video variants
    { id: "openai/sora-2/text-to-video", name: "Sora 2", provider: "OpenAI", price: 0.40, hot: true,
      params: { resolution: { paramName: "size", options: [{ label: "720x1280", value: "720*1280" }, { label: "1280x720", value: "1280*720" }], default: "720*1280" }, duration: { options: [4,8,12,16,20], default: 4 }, negativePrompt: false, seed: false } },
    { id: "openai/sora-2/text-to-video-pro", name: "Sora 2 Pro", provider: "OpenAI", price: 1.20,
      params: { resolution: { paramName: "size", options: [{ label: "720x1280", value: "720*1280" }, { label: "1280x720", value: "1280*720" }, { label: "1024x1792", value: "1024*1792" }, { label: "1792x1024", value: "1792*1024" }, { label: "1920x1080", value: "1920*1080" }, { label: "1080x1920", value: "1080*1920" }], default: "720*1280" }, duration: { options: [4,8,12,16,20], default: 4 }, negativePrompt: false, seed: false } },
    { id: "openai/sora-2-pro/text-to-video", name: "Sora 2 Pro HQ", provider: "OpenAI", price: 1.20, flagship: true,
      params: { resolution: { paramName: "size", options: [{ label: "720x1280", value: "720*1280" }, { label: "1280x720", value: "1280*720" }, { label: "1024x1792", value: "1024*1792" }, { label: "1792x1024", value: "1792*1024" }, { label: "1920x1080", value: "1920*1080" }, { label: "1080x1920", value: "1080*1920" }], default: "1280*720" }, duration: { options: [4,8,12,16,20], default: 4 }, negativePrompt: false, seed: false } },

    // Kling
    { id: "kwaivgi/kling-v3.0-pro/text-to-video", name: "Kling 3.0 Pro", provider: "Kwaivgi", price: 0.56, hot: true,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }], default: "16:9" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-std/text-to-video", name: "Kling O3 Standard", provider: "Kwaivgi", price: 0.42, hot: true,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false,
        optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-pro/text-to-video", name: "Kling O3 Pro", provider: "Kwaivgi", price: 0.56, flagship: true,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false,
        optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-4k/text-to-video", name: "Kling O3 4K", provider: "Kwaivgi", price: 2.10,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false,
        optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },

    // PixVerse
    { id: "pixverse/pixverse-v6/text-to-video", name: "PixVerse V6", provider: "PixVerse", price: 0.225, hot: true,
      params: { resolution: RES_VIDEO_360_540_720_1080, aspectRatio: AR_KLING_IMAGE, duration: { options: DUR_1_15, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false }, thinkingType: { paramName: "thinking_type", type: "enum", values: ["enabled", "disabled", "auto"], default: "auto" } } } },

    // Pika
    { id: "pika/v2.2-t2v", name: "Pika V2.2", provider: "Pika", price: 0.2,
      params: { resolution: { paramName: "size", options: [{ label: "1280x720", value: "1280*720" }, { label: "720x1280", value: "720*1280" }], default: "1280*720" }, duration: { options: [5,10], default: 5 }, negativePrompt: false, seed: false } },

    // Vidu
    { id: "vidu/q3/text-to-video", name: "Vidu Q3", provider: "Vidu", price: 0.75, hot: true,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, aspectRatio: { ...AR_WAN3, default: "4:3" }, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3-pro/text-to-video", name: "Vidu Q3 Pro", provider: "Vidu", price: 0.625,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },

    // Minimax
    { id: "minimax/hailuo-2.3/t2v-pro", name: "Hailuo 2.3", provider: "Minimax", price: 0.49,
      params: { resolution: null, duration: null, negativePrompt: false, seed: false,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },

    // MiniMax H3 — official + WaveSpeed open-weights deployment
    { id: "minimax/h3/text-to-video", name: "MiniMax H3 Official", provider: "Minimax", price: 0.5, flagship: true,
      params: { resolution: RES_VIDEO_H3_OFFICIAL, aspectRatio: AR_H3, duration: { options: [4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: false, seed: false } },
    { id: "wavespeed-ai/minimax-h3/text-to-video", name: "MiniMax H3 WaveSpeed", provider: "Minimax", price: 0.10, hot: true,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true } },
    { id: "wavespeed-ai/minimax-h3/text-to-video-lora", name: "MiniMax H3 T2V LoRA", provider: "Minimax", price: 0.125,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true } },

    // Luma Ray 3.2
    { id: "luma/ray-3.2/text-to-video", name: "Luma Ray 3.2", provider: "Luma", price: 0.50, hot: true,
      params: { resolution: RES_VIDEO_540_720_1080, aspectRatio: AR_LUMA_SIZE, duration: { options: [5,10], default: 5 }, negativePrompt: false, seed: false } },

    // WaveSpeed — Cosmos Predict
    { id: "wavespeed-ai/cosmos-predict-2.5/text-to-video", name: "Cosmos Predict 2.5", provider: "WaveSpeed", price: 0.3,
      params: { resolution: null, duration: null, negativePrompt: false, seed: false } },

    // WaveSpeed — Kandinsky
    /* DEAD 2026-12-09 (WaveSpeed removed: wavespeed-ai/kandinsky5-pro/text-to-video)
{ id: "wavespeed-ai/kandinsky5-pro/text-to-video", name: "Kandinsky 5 Pro", provider: "WaveSpeed", price: 0.20,
      params: { resolution: RES_KANDINSKY, aspectRatio: AR_KANDINSKY, duration: { options: [5], default: 5 }, negativePrompt: false, seed: false } }, */

    // ─── 2026-06 additions ───
    { id: "bytedance/seedance-2.0/text-to-video", name: "Seedance 2.0", provider: "ByteDance", price: 1.08,
      params: { resolution: RES_VIDEO_480_4K, aspectRatio: AR_SEEDANCE, duration: DUR_SEEDANCE, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "kwaivgi/kling-v3.0-std/text-to-video", name: "Kling 3.0 Std", provider: "Kwaivgi", price: 0.42,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }], default: "16:9" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    { id: "pixverse/pixverse-c1/text-to-video", name: "PixVerse C1", provider: "PixVerse", price: 0.25,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } },
    { id: "pruna-ai/p-video-2-pro/text-to-video", name: "P-Video 2 Pro", provider: "Pruna", price: 0.175,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "768p", value: "768p" }], default: "768p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "1:1", value: "1:1" }], default: "16:9" }, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, seed: true, optional: { mode: { paramName: "mode", type: "enum", values: ["speed", "quality", "cost"], default: "speed" }, promptUpsampler: { paramName: "prompt_upsampler", type: "enum", values: ["off", "turbo", "max"], default: "turbo" } } } },
    { id: "pruna-ai/p-video-2/text-to-video", name: "P-Video 2", provider: "Pruna", price: 0.125,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "1:1", value: "1:1" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], default: 5 }, seed: true, optional: { draft: { paramName: "draft", type: "boolean", default: false }, promptUpsampling: { paramName: "prompt_upsampling", type: "boolean", default: true }, saveAudio: { paramName: "save_audio", type: "boolean", default: true } } } },
    { id: "x-ai/grok-imagine-video-v1.5/text-to-video", name: "Grok Imagine Video 1.5", provider: "xAI", price: 0.84,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "1:1", value: "1:1" }, { label: "9:16", value: "9:16" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 6 } } },
    { id: "bytedance/seedance-2.0-mini/text-to-video", name: "Seedance 2.0 Mini", provider: "ByteDance", price: 0.6,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "1:1", value: "1:1" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "google/gemini-omni-1.1-flash/text-to-video", name: "Gemini Omni 1.1 Flash", provider: "Google", price: 0.8,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }], default: "16:9" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10], default: 8 }, negativePrompt: false, seed: false } },
    { id: "heygen/video-1.0/text-to-video", name: "HeyGen Video 1.0", provider: "HeyGen", price: 0.18,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "768p", value: "768p" }], default: "768p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "21:9", value: "21:9" }, { label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }], default: "16:9" }, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: true, optional: { promptEnhancement: { paramName: "prompt_enhancement", type: "enum", values: ["disabled", "turbo", "quality"], default: "disabled" } } } },
// ─── 2026-11-30 additions (owner: "add all of magi models" + WAN/Qwen/ByteDance/Kandinsky refresh; params, prices and
//     release dates verified against WaveSpeed public schemas and the pricing API) ───
    { id: "bytedance/seedance-2.5-black-friday/text-to-video", name: "Seedance 2.5 Black Friday", provider: "ByteDance", price: 1.3, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/text-to-video-turbo", name: "Seedance 2.5 Flash Turbo", provider: "ByteDance", price: 0.63, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/text-to-video", name: "Seedance 2.5 Flash", provider: "ByteDance", price: 1.08, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.0-fast/text-to-video", name: "Seedance 2.0 Fast", provider: "ByteDance", price: 0.8, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-mini/text-to-video-turbo", name: "Seedance 2.0 Mini Turbo", provider: "ByteDance", price: 0.32, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0/text-to-video-turbo", name: "Seedance 2.0 Turbo", provider: "ByteDance", price: 0.63, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-fast/text-to-video-turbo", name: "Seedance 2.0 Fast Turbo", provider: "ByteDance", price: 0.48, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "alibaba/wan-2.6/text-to-video", name: "WAN 2.6 T2V", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"},{"label":"1920*1080","value":"1920*1080"},{"label":"1080*1920","value":"1080*1920"}],"default":"1280*720"},"duration":{"options":[5,10,15],"default":5},"seed":true,"negativePrompt":true,"optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.5/text-to-video-fast", name: "WAN 2.5 T2V Fast", provider: "Alibaba", price: 0.34, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"},{"label":"1920*1080","value":"1920*1080"},{"label":"1080*1920","value":"1080*1920"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1.5-pro/text-to-video-fast", name: "Seedance 1.5 Pro Fast", provider: "ByteDance", price: 0.2, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1.5-pro/text-to-video", name: "Seedance 1.5 Pro", provider: "ByteDance", price: 0.26, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "alibaba/happyhorse-1.1/text-to-video", name: "HappyHorse 1.1", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"4:5","value":"4:5"},{"label":"5:4","value":"5:4"},{"label":"9:21","value":"9:21"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true} },
    { id: "alibaba/happyhorse-1.0/text-to-video", name: "HappyHorse 1.0", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"}],"default":"16:9"},"duration":{"options":[3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true} },
    { id: "bytedance/seedance-v1-pro-fast/text-to-video", name: "Seedance 1 Pro Fast T2V", provider: "ByteDance", price: 0.06, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"480p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-pro-t2v-480p", name: "Seedance 1 Pro 480p", provider: "ByteDance", price: 0.15, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-pro-t2v-720p", name: "Seedance 1 Pro 720p", provider: "ByteDance", price: 0.3, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-pro-t2v-1080p", name: "Seedance 1 Pro 1080p", provider: "ByteDance", price: 0.6, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-lite-t2v-480p", name: "Seedance 1 Lite 480p", provider: "ByteDance", price: 0.08, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-lite-t2v-720p", name: "Seedance 1 Lite 720p", provider: "ByteDance", price: 0.16, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-lite-t2v-1080p", name: "Seedance 1 Lite 1080p", provider: "ByteDance", price: 0.45, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "wavespeed-ai/davinci-magihuman/text-to-video", name: "DaVinci MagiHuman", provider: "Sand AI", price: 0.2, params: {"resolution":{"paramName":"resolution","options":[{"label":"256p","value":"256p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[5,6,7,8,9,10],"default":5},"seed":true} },
    { id: "wavespeed-ai/wan-2.2/t2v-480p-ultra-fast", name: "WAN 2.2 T2V 480p Ultra Fast", provider: "WaveSpeed", price: 0.05, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"}],"default":"832*480"},"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true} },
    { id: "wavespeed-ai/wan-2.2/t2v-5b-720p", name: "WAN 2.2 T2V 5B 720p", provider: "WaveSpeed", price: 0.05, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"seed":true} },
    { id: "wavespeed-ai/wan-2.2/t2v-480p", name: "WAN 2.2 T2V 480p", provider: "WaveSpeed", price: 0.15, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"}],"default":"832*480"},"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true} },
    { id: "wavespeed-ai/wan-2.2/t2v-720p", name: "WAN 2.2 T2V 720p", provider: "WaveSpeed", price: 0.3, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true} },
    { id: "wavespeed-ai/wan-2.2/t2v-720p-ultra-fast", name: "WAN 2.2 T2V 720p Ultra Fast", provider: "WaveSpeed", price: 0.1, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true} },
    { id: "wavespeed-ai/wan-2.1/t2v-720p-ultra-fast", name: "WAN 2.1 T2V 720p Ultra Fast", provider: "WaveSpeed", price: 0.225, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":5,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/t2v-480p-ultra-fast", name: "WAN 2.1 T2V 480p Ultra Fast", provider: "WaveSpeed", price: 0.125, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"}],"default":"832*480"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":0,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/t2v-480p", name: "WAN 2.1 T2V 480p", provider: "WaveSpeed", price: 0.2, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"}],"default":"832*480"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/t2v-720p", name: "WAN 2.1 T2V 720p", provider: "WaveSpeed", price: 0.3, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":5,"min":1,"max":10}}} },
    { id: "sand-ai/magi-2/text-to-video", name: "Magi-2", provider: "Sand AI", price: 0.4, hot: true, flagship: true, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },

    // Alibaba HappyWan (params + price verified vs live schema)
    { id: "alibaba/happywan/text-to-video", name: "HappyWan", provider: "Alibaba", price: 0.475,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_HAPPYWAN, duration: { options: DUR_2_45, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

  ],

  i2v: [
    // ByteDance Seedance 2.5 — first frame + optional last frame
    { id: "bytedance/seedance-2.5/image-to-video", name: "Seedance 2.5 I2V", provider: "ByteDance", price: 1.62, hot: true,
      params: { resolution: RES_VIDEO_480_720_1080_4K, duration: { options: DUR_4_30, default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image",
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "bytedance/seedance-2.5/image-to-video-turbo", name: "Seedance 2.5 I2V Turbo", provider: "ByteDance", price: 0.90, flagship: true,
      params: { resolution: RES_VIDEO_720_1080, duration: { options: DUR_4_30, default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image",
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

    // Black Forest Labs FLUX 3 — production, Draft, and start/end frame variants
    { id: "black-forest-labs/flux-3/image-to-video", name: "FLUX 3 I2V", provider: "BFL", price: 0.85, flagship: true,
      params: { resolution: RES_VIDEO_FLUX3, aspectRatio: AR_FLUX3, duration: { options: DUR_5_20, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    /* DEAD 2026-12-09 (WaveSpeed removed: black-forest-labs/flux-3/image-to-video-draft)
{ id: "black-forest-labs/flux-3/image-to-video-draft", name: "FLUX 3 I2V Draft", provider: "BFL", price: 0.30, hot: true,
      params: { resolution: null, aspectRatio: AR_FLUX3, duration: { options: DUR_5_20, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } }, */
    { id: "black-forest-labs/flux-3/start-end-to-video", name: "FLUX 3 Start + End", provider: "BFL", price: 0.85,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "21:9", value: "21:9" }, { label: "2:1", value: "2:1" }, { label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }], default: "16:9" }, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, startEndFrames: true, startImageParam: "image", endImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    /* DEAD 2026-12-09 (WaveSpeed removed: black-forest-labs/flux-3/start-end-to-video-draft)
{ id: "black-forest-labs/flux-3/start-end-to-video-draft", name: "FLUX 3 Start + End Draft", provider: "BFL", price: 0.3,
      params: { resolution: null, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "21:9", value: "21:9" }, { label: "2:1", value: "2:1" }, { label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }], default: "16:9" }, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, startEndFrames: true, startImageParam: "image", endImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } }, */

    // Alibaba WAN
    { id: "alibaba/wan-3.0/image-to-video", name: "WAN 3.0 I2V", provider: "Alibaba", price: 0.475, hot: true,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image",
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0-prime/image-to-video", name: "WAN 3.0 Prime I2V", provider: "Alibaba", price: 0.7125, flagship: true,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image",
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0/reference-to-video", name: "WAN 3.0 Reference", provider: "Alibaba", price: 0.475,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true, imageParam: "reference_images", maxImages: 10, sourceOptional: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0-prime/reference-to-video", name: "WAN 3.0 Prime Reference", provider: "Alibaba", price: 0.7125,
      params: { resolution: RES_VIDEO_480_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true, imageParam: "reference_images", maxImages: 10, sourceOptional: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-2.7/image-to-video", name: "WAN 2.7 I2V", provider: "Alibaba", price: 0.50, hot: true,
      params: { resolution: RES_VIDEO_720_1080, duration: { options: [2,3,4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: true, seed: true, maxImages: 2, lastImageParam: "last_image",
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "alibaba/wan-2.6/image-to-video", name: "WAN 2.6 I2V", provider: "Alibaba", price: 0.50,
      params: { resolution: RES_VIDEO_720_1080, duration: { options: [5,10,15], default: 5 }, negativePrompt: true, seed: true,
        optional: { shotType: { paramName: "shot_type", type: "enum", values: ["single", "multi"], default: "single" }, enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },

    // Google Veo
    { id: "google/veo3/image-to-video", name: "Veo 3 I2V", provider: "Google", price: 3.20, flagship: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3-fast/image-to-video", name: "Veo 3 Fast I2V", provider: "Google", price: 1.20, hot: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1/image-to-video", name: "Veo 3.1 I2V", provider: "Google", price: 3.20,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "1080p" }, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1-fast/image-to-video", name: "Veo 3.1 Fast I2V", provider: "Google", price: 1.20, hot: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "1080p" }, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1-lite/image-to-video", name: "Veo 3.1 Lite I2V", provider: "Google", price: 0.4,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, duration: { options: [4,6,8], default: 8 }, negativePrompt: true, seed: true } },
    { id: "google/veo3.1/reference-to-video", name: "Veo 3.1 Reference", provider: "Google", price: 3.20,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "1080p" }, negativePrompt: true, seed: true, imageParam: "images", maxImages: 3,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "google/veo3.1-fast/reference-to-video", name: "Veo 3.1 Fast Reference", provider: "Google", price: 0.64, hot: true,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, negativePrompt: true, seed: true, imageParam: "images", maxImages: 3,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: false } } } },
    { id: "google/veo3.1-lite/start-end-to-video", name: "Veo 3.1 Lite Start + End", provider: "Google", price: 0.40,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_VEO, negativePrompt: true, seed: true, maxImages: 2, lastImageParam: "last_image", requiresLastImage: true } },

    // OpenAI Sora 2 — all public image-to-video variants
    { id: "openai/sora-2/image-to-video", name: "Sora 2 I2V", provider: "OpenAI", price: 0.40, hot: true,
      params: { resolution: null, duration: { options: [4,8,12,16,20], default: 4 }, negativePrompt: false, seed: false } },
    { id: "openai/sora-2/image-to-video-pro", name: "Sora 2 I2V Pro", provider: "OpenAI", price: 1.20,
      params: { resolution: RES_VIDEO_720_1080, duration: { options: [4,8,12,16,20], default: 4 }, negativePrompt: false, seed: false } },
    { id: "openai/sora-2-pro/image-to-video", name: "Sora 2 Pro I2V HQ", provider: "OpenAI", price: 1.20, flagship: true,
      params: { resolution: RES_VIDEO_720_1080, duration: { options: [4,8,12,16,20], default: 4 }, negativePrompt: false, seed: false } },

    // Kling
    { id: "kwaivgi/kling-v3.0-pro/image-to-video", name: "Kling 3.0 I2V", provider: "Kwaivgi", price: 0.56, hot: true,
      params: { resolution: null, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image" } },
    { id: "kwaivgi/kling-video-o3-std/image-to-video", name: "Kling O3 Standard I2V", provider: "Kwaivgi", price: 0.42, hot: true,
      params: { resolution: null, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-pro/image-to-video", name: "Kling O3 Pro I2V", provider: "Kwaivgi", price: 0.56, flagship: true,
      params: { resolution: null, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-4k/image-to-video", name: "Kling O3 4K I2V", provider: "Kwaivgi", price: 2.1,
      params: { resolution: null, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-std/reference-to-video", name: "Kling O3 Standard Reference", provider: "Kwaivgi", price: 0.42,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false, imageParam: "images", maxImages: 7, sourceOptional: true,
        optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-pro/reference-to-video", name: "Kling O3 Pro Reference", provider: "Kwaivgi", price: 0.56,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false, imageParam: "images", maxImages: 7, sourceOptional: true,
        optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "kwaivgi/kling-video-o3-4k/reference-to-video", name: "Kling O3 4K Reference", provider: "Kwaivgi", price: 2.10,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false, imageParam: "images", maxImages: 7, sourceOptional: true,
        optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },

    // Runway
    { id: "runwayml/gen4-turbo", name: "Runway Gen4 Turbo", provider: "Runway", price: 0.28, hot: true,
      params: { resolution: null, aspectRatio: AR_STANDARD, duration: { options: [5,10], default: 5 }, negativePrompt: false, seed: false } },

    // Luma
    { id: "luma/ray-2-i2v", name: "Luma Ray 2", provider: "Luma", price: 0.40,
      params: { resolution: { paramName: "size", options: [{ label: "1280x720", value: "1280*720" }, { label: "720x1280", value: "720*1280" }], default: "1280*720" }, duration: { options: [5,10], default: 5 }, negativePrompt: false, seed: false } },
    { id: "luma/ray-3.2/image-to-video", name: "Luma Ray 3.2 I2V", provider: "Luma", price: 0.50, hot: true,
      params: { resolution: RES_VIDEO_540_720_1080, aspectRatio: AR_LUMA_SIZE, duration: { options: [5], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image" } },

    // PixVerse
    { id: "pixverse/pixverse-v6/image-to-video", name: "PixVerse V6 I2V", provider: "PixVerse", price: 0.225, hot: true,
      params: { resolution: RES_VIDEO_360_540_720_1080, duration: { options: DUR_1_15, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false }, thinkingType: { paramName: "thinking_type", type: "enum", values: ["enabled", "disabled", "auto"], default: "auto" } } } },
    { id: "pixverse/pixverse-v6/reference-to-video", name: "PixVerse V6 Reference", provider: "PixVerse", price: 0.225,
      params: { resolution: { paramName: "resolution", options: [{ label: "Auto", value: "auto" }, { label: "360p", value: "360p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "Auto", value: "auto" }, { label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "21:9", value: "21:9" }], default: "auto" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, imageParam: "images", maxImages: 10, sourceOptional: true, optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } },
    { id: "pixverse/pixverse-v6/transition", name: "PixVerse V6 Transition", provider: "PixVerse", price: 0.225,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: true, seed: true, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } },

    // Pika
    { id: "pika/v2.2-i2v", name: "Pika V2.2 I2V", provider: "Pika", price: 0.2,
      params: { resolution: { paramName: "size", options: [{ label: "1280x720", value: "1280*720" }, { label: "720x1280", value: "720*1280" }], default: "1280*720" }, duration: { options: [5,10], default: 5 }, negativePrompt: false, seed: false } },

    // ByteDance Waver 1.0 is image-conditioned despite its endpoint name.
    { id: "bytedance/waver-1.0", name: "Waver 1.0", provider: "ByteDance", price: 0.30,
      params: { resolution: null, duration: null, negativePrompt: false, seed: true } },

    // Vidu
    { id: "vidu/q3/image-to-video", name: "Vidu Q3 I2V", provider: "Vidu", price: 0.75, hot: true,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3-pro/image-to-video", name: "Vidu Q3 Pro I2V", provider: "Vidu", price: 0.625,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3-turbo/image-to-video", name: "Vidu Q3 Turbo I2V", provider: "Vidu", price: 0.30,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3/image-to-video-pro", name: "Vidu Q3 I2V High-Res", provider: "Vidu", price: 0.45, flagship: true,
      params: { resolution: RES_VIDEO_720_1080_2K_4K, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3/start-end-to-video", name: "Vidu Q3 Start + End", provider: "Vidu", price: 0.75,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image", requiresLastImage: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3-pro/start-end-to-video", name: "Vidu Q3 Pro Start + End", provider: "Vidu", price: 0.625,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image", requiresLastImage: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3-turbo/start-end-to-video", name: "Vidu Q3 Turbo Start + End", provider: "Vidu", price: 0.30,
      params: { resolution: RES_VIDEO_540_720_1080_DEFAULT_720, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image", requiresLastImage: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, bgm: { paramName: "bgm", type: "boolean", default: true } } } },
    { id: "vidu/q3/reference-to-video", name: "Vidu Q3 Reference", provider: "Vidu", price: 0.77,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_WAN3, duration: { options: DUR_1_16, default: 5 }, negativePrompt: false, seed: true, imageParam: "images", maxImages: 4,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "vidu/q3-ad", name: "Vidu Q3 Ad", provider: "Vidu", price: 0.75,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_WAN3, duration: { options: Array.from({ length: 14 }, (_, i) => i + 3), default: 5 }, negativePrompt: false, seed: true, imageParam: "images", maxImages: 7,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

    // ByteDance Seedance I2V
    { id: "bytedance/seedance-v1.5-pro/image-to-video", name: "Seedance 1.5 Pro I2V", provider: "ByteDance", price: 0.26, hot: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: AR_SEEDANCE, duration: { options: [4,5,6,7,8,9,10,11,12], default: 5 }, negativePrompt: false, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, cameraFixed: { paramName: "camera_fixed", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-v1.5-pro/image-to-video-fast", name: "Seedance 1.5 Pro I2V Fast", provider: "ByteDance", price: 0.20,
      params: { resolution: RES_VIDEO_720_1080, aspectRatio: AR_SEEDANCE, duration: { options: [4,5,6,7,8,9,10,11,12], default: 5 }, negativePrompt: false, seed: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, cameraFixed: { paramName: "camera_fixed", type: "boolean", default: false } } } },

    // MiniMax H3 — official + WaveSpeed open-weights I2V/reference variants
    { id: "minimax/h3/image-to-video", name: "MiniMax H3 Official I2V", provider: "Minimax", price: 0.5, flagship: true,
      params: { resolution: RES_VIDEO_H3_OFFICIAL, duration: { options: [4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image" } },
    { id: "minimax/h3/reference-to-video", name: "MiniMax H3 Official Reference", provider: "Minimax", price: 0.5,
      params: { resolution: RES_VIDEO_H3_OFFICIAL, aspectRatio: AR_H3, duration: { options: [4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: false, seed: false, imageParam: "reference_images", maxImages: 9, sourceOptional: true } },
    { id: "wavespeed-ai/minimax-h3/image-to-video", name: "MiniMax H3 WaveSpeed I2V", provider: "Minimax", price: 0.10, hot: true,
      params: { resolution: RES_VIDEO_H3, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image" } },
    { id: "wavespeed-ai/minimax-h3/reference-to-video", name: "MiniMax H3 WaveSpeed Reference", provider: "Minimax", price: 0.135,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, imageParam: "reference_images", maxImages: 9, sourceOptional: true } },
    { id: "wavespeed-ai/minimax-h3/image-to-video-lora", name: "MiniMax H3 I2V LoRA", provider: "Minimax", price: 0.125,
      params: { resolution: RES_VIDEO_H3, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image" } },
    { id: "wavespeed-ai/minimax-h3/reference-to-video-lora", name: "MiniMax H3 Reference LoRA", provider: "Minimax", price: 0.16,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, imageParam: "reference_images", maxImages: 9, sourceOptional: true } },
    { id: "wavespeed-ai/minimax-h3-singularity/image-to-video", name: "MiniMax H3 Singularity I2V", provider: "Minimax", price: 0.125, hot: true,
      params: { resolution: RES_VIDEO_H3, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image" } },
    { id: "wavespeed-ai/minimax-h3-singularity/image-to-video-lora", name: "MiniMax H3 Singularity I2V LoRA", provider: "Minimax", price: 0.15625,
      params: { resolution: RES_VIDEO_H3, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, maxImages: 2, lastImageParam: "last_image" } },
    { id: "wavespeed-ai/minimax-h3-singularity/reference-to-video", name: "MiniMax H3 Singularity Reference", provider: "Minimax", price: 0.135,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, imageParam: "reference_images", maxImages: 9, sourceOptional: true } },
    { id: "wavespeed-ai/minimax-h3-singularity/reference-to-video-lora", name: "MiniMax H3 Singularity Reference LoRA", provider: "Minimax", price: 0.16,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true, imageParam: "reference_images", maxImages: 9, sourceOptional: true } },

    // WaveSpeed — Cosmos Predict I2V
    { id: "wavespeed-ai/cosmos-predict-2.5/image-to-video", name: "Cosmos Predict 2.5 I2V", provider: "WaveSpeed", price: 0.3,
      params: { resolution: null, duration: null, negativePrompt: false, seed: false } },

    // WaveSpeed — Kandinsky I2V
    /* DEAD 2026-12-09 (WaveSpeed removed: wavespeed-ai/kandinsky5-pro/image-to-video)
{ id: "wavespeed-ai/kandinsky5-pro/image-to-video", name: "Kandinsky 5 Pro I2V", provider: "WaveSpeed", price: 0.20,
      params: { resolution: RES_KANDINSKY, duration: { options: [5], default: 5 }, negativePrompt: false, seed: false } }, */

    // ─── 2026-06 additions (standard) ───
    { id: "bytedance/seedance-2.0/image-to-video", name: "Seedance 2.0 I2V", provider: "ByteDance", price: 1.08,
      params: { resolution: RES_VIDEO_480_4K, aspectRatio: AR_SEEDANCE, duration: DUR_SEEDANCE, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "kwaivgi/kling-v3.0-std/image-to-video", name: "Kling 3.0 Std I2V", provider: "Kwaivgi", price: 0.42,
      params: { resolution: null, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { sound: { paramName: "sound", type: "boolean", default: false } } } },
    { id: "nvidia/cosmos-3-super/image-to-video", name: "Cosmos 3 Super I2V", provider: "NVIDIA", price: 0.35,
      params: { resolution: null, duration: { options: DUR_COSMOS.options, default: 7 }, negativePrompt: false, seed: false } },
    { id: "alibaba/wan-2.7/reference-to-video", name: "WAN 2.7 Reference", provider: "Alibaba", price: 1,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }], default: "16:9" }, duration: { options: [2, 3, 4, 5, 6, 7, 8, 9, 10], default: 5 }, negativePrompt: true, seed: true, imageParam: "reference_images", maxImages: 10, sourceOptional: true, referenceVideos: "reference_videos", optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    { id: "alibaba/happyhorse-1.1/reference-to-video", name: "HappyHorse 1.1 Reference", provider: "Alibaba", price: 0.7,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }], default: "16:9" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, seed: true, imageParam: "images", maxImages: 9 } },
    { id: "alibaba/wan-2.7/image-to-video-pro", name: "WAN 2.7 I2V Pro", provider: "Alibaba", price: 0.7,
      params: { resolution: { paramName: "resolution", options: [{ label: "1080p", value: "1080p" }, { label: "2K", value: "2k" }, { label: "4K", value: "4k" }], default: "1080p" }, duration: { options: [5, 10, 15], default: 5 }, negativePrompt: true, seed: true, optional: { shotType: { paramName: "shot_type", type: "enum", values: ["single", "multi"], default: "single" }, enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false } } } },
    { id: "pixverse/pixverse-c1/image-to-video", name: "PixVerse C1 I2V", provider: "PixVerse", price: 0.25,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } },
    /* DEAD 2026-12-09 (WaveSpeed removed: pixverse/pixverse-c1/reference-to-video)
{ id: "pixverse/pixverse-c1/reference-to-video", name: "PixVerse C1 Reference", provider: "PixVerse", price: 0.25,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: true, imageParam: "images", maxImages: 7, optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } }, */
    { id: "pixverse/pixverse-c1/transition", name: "PixVerse C1 Transition", provider: "PixVerse", price: 1,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "4:3", value: "4:3" }, { label: "1:1", value: "1:1" }, { label: "3:4", value: "3:4" }, { label: "9:16", value: "9:16" }, { label: "2:3", value: "2:3" }, { label: "3:2", value: "3:2" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } },
    { id: "pruna-ai/p-video-2-pro/image-to-video", name: "P-Video 2 Pro I2V", provider: "Pruna", price: 0.175,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "768p", value: "768p" }], default: "768p" }, aspectRatio: null, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, seed: true, lastImageParam: "last_image", optional: { mode: { paramName: "mode", type: "enum", values: ["speed", "quality", "cost"], default: "speed" }, promptUpsampler: { paramName: "prompt_upsampler", type: "enum", values: ["off", "turbo", "max"], default: "turbo" } } } },
    { id: "pruna-ai/p-video-2-pro/reference-to-video", name: "P-Video 2 Pro Reference", provider: "Pruna", price: 0.185,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "768p", value: "768p" }], default: "768p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }, { label: "1:1", value: "1:1" }], default: "16:9" }, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, seed: true, imageParam: "images", maxImages: 9, sourceOptional: true, lastImageParam: "last_image", optional: { mode: { paramName: "mode", type: "enum", values: ["speed", "cost"], default: "speed" }, promptUpsampler: { paramName: "prompt_upsampler", type: "enum", values: ["off", "turbo", "max"], default: "off" } } } },
    { id: "pruna-ai/p-video-2/image-to-video", name: "P-Video 2 I2V", provider: "Pruna", price: 0.125,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: null, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], default: 5 }, seed: true, optional: { draft: { paramName: "draft", type: "boolean", default: false }, promptUpsampling: { paramName: "prompt_upsampling", type: "boolean", default: true }, saveAudio: { paramName: "save_audio", type: "boolean", default: true } } } },
    { id: "wavespeed-ai/open-video/image-to-video", name: "Open Video I2V", provider: "WaveSpeed", price: 0.1,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "480p" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], default: 5 }, negativePrompt: false, seed: true, optional: { preset: { paramName: "preset", type: "enum", values: ["tuned", "original"], default: "tuned" } } } },
    { id: "x-ai/grok-imagine-video-v1.5/image-to-video", name: "Grok Imagine Video 1.5 I2V", provider: "xAI", price: 0.85,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 6 } } },
    { id: "x-ai/grok-imagine-video-v1.5/reference-to-video", name: "Grok Imagine Video 1.5 Reference", provider: "xAI", price: 0.85,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "1:1", value: "1:1" }, { label: "9:16", value: "9:16" }, { label: "3:2", value: "3:2" }, { label: "2:3", value: "2:3" }], default: "16:9" }, duration: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 6 }, imageParam: "reference_images", maxImages: 7 } },
    { id: "bytedance/seedance-2.0-mini/image-to-video", name: "Seedance 2.0 Mini I2V", provider: "ByteDance", price: 0.6,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "1:1", value: "1:1" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0-mini/image-to-video-turbo", name: "Seedance 2.0 Mini I2V Turbo", provider: "ByteDance", price: 0.4,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "1:1", value: "1:1" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, maxImages: 2, lastImageParam: "last_image", optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "google/gemini-omni-1.1-flash/image-to-video", name: "Gemini Omni 1.1 Flash I2V", provider: "Google", price: 0.8,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }], default: "16:9" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10], default: 8 }, negativePrompt: false, seed: false, lastImageParam: "last_image" } },
    { id: "google/gemini-omni-1.1-flash/reference-to-video", name: "Gemini Omni 1.1 Flash Reference", provider: "Google", price: 0.8,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }], default: "16:9" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10], default: 8 }, negativePrompt: false, seed: false, imageParam: "images", maxImages: 10, sourceOptional: true } },
    { id: "heygen/video-1.0/image-to-video", name: "HeyGen Video 1.0 I2V", provider: "HeyGen", price: 0.18,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "768p", value: "768p" }, { label: "1080p", value: "1080p" }, { label: "2K", value: "2k" }], default: "768p" }, duration: { options: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: true, optional: { promptEnhancement: { paramName: "prompt_enhancement", type: "enum", values: ["disabled", "turbo", "quality"], default: "disabled" } } } },
// ─── 2026-11-30 additions (owner: "add all of magi models" + WAN/Qwen/ByteDance/Kandinsky refresh; params, prices and
//     release dates verified against WaveSpeed public schemas and the pricing API) ───
    { id: "bytedance/seedance-2.5-black-friday/image-to-video", name: "Seedance 2.5 Black Friday I2V", provider: "ByteDance", price: 1.3, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-black-friday/reference-to-video", name: "Seedance 2.5 Black Friday Reference", provider: "ByteDance", price: 1.3, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"reference_images","maxImages":30,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5/reference-to-video", name: "Seedance 2.5 Reference", provider: "ByteDance", price: 1.62, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"reference_images","maxImages":30,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/image-to-video-turbo", name: "Seedance 2.5 Flash I2V Turbo", provider: "ByteDance", price: 0.63, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/image-to-video", name: "Seedance 2.5 Flash I2V", provider: "ByteDance", price: 1.08, hot: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/reference-to-video-turbo", name: "Seedance 2.5 Flash Reference Turbo", provider: "ByteDance", price: 0.63, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"reference_images","maxImages":10,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/reference-to-video", name: "Seedance 2.5 Flash Reference", provider: "ByteDance", price: 1.08, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"reference_images","maxImages":10,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "alibaba/wan-3.0-prime/image-to-video-spicy", name: "WAN 3.0 Prime I2V Spicy", provider: "Alibaba", price: 0.675, flagship: true, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "alibaba/wan-3.0/image-to-video-spicy", name: "WAN 3.0 I2V Spicy", provider: "Alibaba", price: 0.45, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.5/image-to-video-spicy", name: "Seedance 2.5 I2V Spicy", provider: "ByteDance", price: 1.62, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/image-to-video-spicy", name: "Seedance 2.5 Flash I2V Spicy", provider: "ByteDance", price: 1.08, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5/reference-to-video-turbo", name: "Seedance 2.5 Reference Turbo", provider: "ByteDance", price: 0.9, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"reference_images","maxImages":30,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "alibaba/happyhorse-1.0/reference-to-video", name: "HappyHorse 1.0 Reference", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"}],"default":"16:9"},"duration":{"options":[3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"imageParam":"images","maxImages":9} },
    { id: "bytedance/seedance-2.0-mini/reference-to-video", name: "Seedance 2.0 Mini Reference", provider: "ByteDance", price: 0.48, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"reference_images","maxImages":9,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-mini/image-to-video-spicy", name: "Seedance 2.0 Mini I2V Spicy", provider: "ByteDance", price: 0.48, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.0/image-to-video-spicy", name: "Seedance 2.0 I2V Spicy", provider: "ByteDance", price: 1.08, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.0/reference-to-video", name: "Seedance 2.0 Reference", provider: "ByteDance", price: 1.08, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"reference_images","maxImages":9,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-fast/image-to-video", name: "Seedance 2.0 Fast I2V", provider: "ByteDance", price: 0.8, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-fast/image-to-video-spicy", name: "Seedance 2.0 Fast I2V Spicy", provider: "ByteDance", price: 0.8, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.0-fast/reference-to-video", name: "Seedance 2.0 Fast Reference", provider: "ByteDance", price: 0.8, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"reference_images","maxImages":9,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "alibaba/wan-2.7/image-to-video-spicy", name: "WAN 2.7 I2V Spicy", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[5,10,15],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.5/image-to-video", name: "WAN 2.5 I2V", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0/image-to-video-turbo", name: "Seedance 2.0 I2V Turbo", provider: "ByteDance", price: 0.63, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-mini/reference-to-video-turbo", name: "Seedance 2.0 Mini Reference Turbo", provider: "ByteDance", price: 0.32, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"reference_images","maxImages":9,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0/reference-to-video-turbo", name: "Seedance 2.0 Reference Turbo", provider: "ByteDance", price: 0.63, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"reference_images","maxImages":9,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-fast/image-to-video-turbo", name: "Seedance 2.0 Fast I2V Turbo", provider: "ByteDance", price: 0.48, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-2.0-fast/reference-to-video-turbo", name: "Seedance 2.0 Fast Reference Turbo", provider: "ByteDance", price: 0.48, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"1:1","value":"1:1"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"imageParam":"reference_images","maxImages":9,"sourceOptional":true,"referenceVideos":"reference_videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enableWebSearch":{"paramName":"enable_web_search","type":"boolean","default":false}}} },
    { id: "alibaba/wan-2.6/image-to-video-spicy", name: "WAN 2.6 I2V Spicy", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[5,10,15],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.6/reference-to-video-flash", name: "WAN 2.6 Reference Flash", provider: "Alibaba", price: 0.25, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"},{"label":"1920*1080","value":"1920*1080"},{"label":"1080*1920","value":"1080*1920"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"reference_files","maxImages":5,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.6/image-to-video-flash", name: "WAN 2.6 I2V Flash", provider: "Alibaba", price: 0.25, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.6/reference-to-video", name: "WAN 2.6 Reference", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"},{"label":"1920*1080","value":"1920*1080"},{"label":"1080*1920","value":"1080*1920"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"reference_files","maxImages":3,"optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.6/image-to-video-pro", name: "WAN 2.6 I2V Pro", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"1080p","value":"1080p"},{"label":"2k","value":"2k"},{"label":"4k","value":"4k"}],"default":"1080p"},"duration":{"options":[5,10,15],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.5/image-to-video-fast", name: "WAN 2.5 I2V Fast", provider: "Alibaba", price: 0.34, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "alibaba/happyhorse-1.1/image-to-video", name: "HappyHorse 1.1 I2V", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"imageParam":"image"} },
    { id: "alibaba/happyhorse-1.0/image-to-video", name: "HappyHorse 1.0 I2V", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"imageParam":"image"} },
    { id: "bytedance/seedance-v1-pro-i2v-480p", name: "Seedance 1 Pro I2V 480p", provider: "ByteDance", price: 0.15, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-pro-i2v-720p", name: "Seedance 1 Pro I2V 720p", provider: "ByteDance", price: 0.3, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-pro-i2v-1080p", name: "Seedance 1 Pro I2V 1080p", provider: "ByteDance", price: 0.6, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-lite-i2v-480p", name: "Seedance 1 Lite I2V 480p", provider: "ByteDance", price: 0.08, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-lite-i2v-720p", name: "Seedance 1 Lite I2V 720p", provider: "ByteDance", price: 0.16, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1-lite-i2v-1080p", name: "Seedance 1 Lite I2V 1080p", provider: "ByteDance", price: 0.45, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "wavespeed-ai/davinci-magihuman/image-to-video", name: "DaVinci MagiHuman I2V", provider: "Sand AI", price: 0.2, params: {"resolution":{"paramName":"resolution","options":[{"label":"256p","value":"256p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[5,6,7,8,9,10],"default":5},"seed":true,"imageParam":"image"} },
    { id: "bytedance/seedance-v1.5-pro/image-to-video-spicy", name: "Seedance 1.5 Pro I2V Spicy", provider: "ByteDance", price: 0.26, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "wavespeed-ai/wan-2.2/image-to-video", name: "WAN 2.2 I2V", provider: "WaveSpeed", price: 0.15, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2} },
    { id: "bytedance/seedance-v1-pro-fast/image-to-video", name: "Seedance 1 Pro Fast I2V", provider: "ByteDance", price: 0.06, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"480p"},"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"21:9","value":"21:9"},{"label":"16:9","value":"16:9"},{"label":"4:3","value":"4:3"},{"label":"1:1","value":"1:1"},{"label":"3:4","value":"3:4"},{"label":"9:16","value":"9:16"}],"default":"16:9"},"duration":{"options":[2,3,4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"imageParam":"image","optional":{"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "wavespeed-ai/wan-2.2-spicy/image-to-video", name: "WAN 2.2 Spicy I2V", provider: "WaveSpeed", price: 0.15, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"duration":{"options":[5,8],"default":5},"seed":true,"imageParam":"image"} },
    { id: "wavespeed-ai/wan-2.2/i2v-480p-ultra-fast", name: "WAN 2.2 I2V 480p Ultra Fast", provider: "WaveSpeed", price: 0.05, params: {"resolution":null,"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2} },
    { id: "wavespeed-ai/wan-2.2/i2v-720p-ultra-fast", name: "WAN 2.2 I2V 720p Ultra Fast", provider: "WaveSpeed", price: 0.1, params: {"resolution":null,"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2} },
    { id: "wavespeed-ai/wan-2.2/i2v-5b-720p", name: "WAN 2.2 I2V 5B 720p", provider: "WaveSpeed", price: 0.05, params: {"resolution":null,"seed":true,"imageParam":"image"} },
    { id: "wavespeed-ai/wan-2.2/i2v-480p", name: "WAN 2.2 I2V 480p", provider: "WaveSpeed", price: 0.15, params: {"resolution":null,"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2} },
    { id: "wavespeed-ai/wan-2.2/i2v-720p", name: "WAN 2.2 I2V 720p", provider: "WaveSpeed", price: 0.3, params: {"resolution":null,"duration":{"options":[5,8],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2} },
    { id: "wavespeed-ai/wan-2.1-14b-vace", name: "WAN 2.1 VACE 14B", provider: "WaveSpeed", price: 0.3, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"},{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"832*480"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"images","maxImages":2,"sourceOptional":true,"lastImageParam":"last_image","optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":16,"min":0,"max":30},"contextScale":{"paramName":"context_scale","type":"number","default":1,"min":0,"max":2}}} },
    { id: "wavespeed-ai/magi-1-24b", name: "Magi-1 24B", provider: "Sand AI", price: 0.32, hot: true, params: {"resolution":null,"seed":true,"negativePrompt":false,"imageParam":"image"} },
    { id: "wavespeed-ai/wan-flf2v", name: "WAN FLF2V", provider: "WaveSpeed", price: 0.3, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"},{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"832*480"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40}},"startEndFrames":true,"startImageParam":"image","endImageParam":"last_image","requiresLastImage":true} },
    { id: "wavespeed-ai/wan-2.1/i2v-720p-ultra-fast", name: "WAN 2.1 I2V 720p Ultra Fast", provider: "WaveSpeed", price: 0.225, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":5,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/i2v-480p-ultra-fast", name: "WAN 2.1 I2V 480p Ultra Fast", provider: "WaveSpeed", price: 0.125, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"}],"default":"832*480"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/i2v-480p", name: "WAN 2.1 I2V 480p", provider: "WaveSpeed", price: 0.2, params: {"resolution":{"paramName":"size","options":[{"label":"832*480","value":"832*480"},{"label":"480*832","value":"480*832"}],"default":"832*480"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/i2v-720p", name: "WAN 2.1 I2V 720p", provider: "WaveSpeed", price: 0.3, params: {"resolution":{"paramName":"size","options":[{"label":"1280*720","value":"1280*720"},{"label":"720*1280","value":"720*1280"}],"default":"1280*720"},"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"imageParam":"image","optional":{"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":5,"min":1,"max":10}}} },
    { id: "sand-ai/magi-2/reference-to-video", name: "Magi-2 Reference", provider: "Sand AI", price: 0.4, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"},{"label":"21:9","value":"21:9"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"images","maxImages":10,"sourceOptional":true,"referenceVideos":"videos","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "sand-ai/magi-2/image-to-video", name: "Magi-2 I2V", provider: "Sand AI", price: 0.4, hot: true, params: {"resolution":null,"aspectRatio":{"paramName":"aspect_ratio","options":[{"label":"16:9","value":"16:9"},{"label":"9:16","value":"9:16"},{"label":"1:1","value":"1:1"},{"label":"4:3","value":"4:3"},{"label":"3:4","value":"3:4"}],"default":"16:9"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"imageParam":"image","lastImageParam":"last_image","maxImages":2,"optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },

  ],

  v2v: [
    // Google Veo 3.1 extension tiers
    { id: "google/veo3.1/video-extend", name: "Veo 3.1 Extend", provider: "Google", price: 3.20,
      params: { resolution: { ...RES_VIDEO_720_1080, default: "1080p" }, negativePrompt: true, seed: true } },
    { id: "google/veo3.1-fast/video-extend", name: "Veo 3.1 Fast Extend", provider: "Google", price: 1.20, hot: true,
      params: { resolution: { ...RES_VIDEO_720_1080, default: "1080p" }, negativePrompt: true, seed: true } },

    // Kuaishou Kling O3 conversational editing and video-reference tiers
    { id: "kwaivgi/kling-video-o3-std/video-edit", name: "Kling O3 Standard Video Edit", provider: "Kwaivgi", price: 0.63, hot: true,
      params: { resolution: null, negativePrompt: false, seed: false,
        optional: { keepOriginalSound: { paramName: "keep_original_sound", type: "boolean", default: true } } } },
    { id: "kwaivgi/kling-video-o3-pro/video-edit", name: "Kling O3 Pro Video Edit", provider: "Kwaivgi", price: 0.84, flagship: true,
      params: { resolution: null, negativePrompt: false, seed: false,
        optional: { keepOriginalSound: { paramName: "keep_original_sound", type: "boolean", default: true } } } },
    { id: "kwaivgi/kling-video-o3-4k/video-edit", name: "Kling O3 4K Video Edit", provider: "Kwaivgi", price: 2.31,
      params: { resolution: null, negativePrompt: false, seed: false,
        optional: { keepOriginalSound: { paramName: "keep_original_sound", type: "boolean", default: true } } } },
    { id: "kwaivgi/kling-video-o3-4k/video-reference", name: "Kling O3 4K Video Reference", provider: "Kwaivgi", price: 2.31,
      params: { resolution: null, aspectRatio: AR_KLING, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: false, videoParam: "video", imageParam: "images", maxImages: 4, sourceOptional: true,
        optional: { keepOriginalSound: { paramName: "keep_original_sound", type: "boolean", default: true } } } },

    // ByteDance Seedance 2.5 video editing + extension
    { id: "bytedance/seedance-2.5/video-edit", name: "Seedance 2.5 Video Edit", provider: "ByteDance", price: 1.98, hot: true,
      params: { resolution: RES_VIDEO_480_720_1080_4K, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "bytedance/seedance-2.5/video-edit-turbo", name: "Seedance 2.5 Video Edit Turbo", provider: "ByteDance", price: 1.08, flagship: true,
      params: { resolution: RES_VIDEO_720_1080, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "bytedance/seedance-2.5/video-extend", name: "Seedance 2.5 Video Extend", provider: "ByteDance", price: 1.98,
      params: { resolution: RES_VIDEO_480_720_1080_4K, duration: { options: DUR_4_30, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

    // Alibaba WAN 3.0 + Prime video editing + extension
    { id: "alibaba/wan-3.0/video-edit", name: "WAN 3.0 Video Edit", provider: "Alibaba", price: 1, hot: true,
      params: { resolution: RES_VIDEO_480_720_1080, duration: { options: [2,3,4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: false, seed: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0/video-extend", name: "WAN 3.0 Video Extend", provider: "Alibaba", price: 0.50,
      params: { resolution: RES_VIDEO_480_720_1080, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0-prime/video-edit", name: "WAN 3.0 Prime Video Edit", provider: "Alibaba", price: 1.5, flagship: true,
      params: { resolution: RES_VIDEO_480_720_1080, duration: { options: [2,3,4,5,6,7,8,9,10,11,12,13,14,15], default: 5 }, negativePrompt: false, seed: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/wan-3.0-prime/video-extend", name: "WAN 3.0 Prime Video Extend", provider: "Alibaba", price: 0.75,
      params: { resolution: RES_VIDEO_480_720_1080, duration: { options: DUR_2_30, default: 5 }, negativePrompt: false, seed: true,
        optional: { enablePromptExpansion: { paramName: "enable_prompt_expansion", type: "boolean", default: false }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

    // Black Forest Labs FLUX 3 video workflows
    { id: "black-forest-labs/flux-3/video-edit", name: "FLUX 3 Video Edit", provider: "BFL", price: 0.15,
      params: { resolution: null, negativePrompt: false, seed: false } },
    { id: "black-forest-labs/flux-3/video-extend", name: "FLUX 3 Video Extend", provider: "BFL", price: 2.05,
      params: { resolution: RES_VIDEO_FLUX3, aspectRatio: AR_FLUX3, duration: { options: DUR_5_20, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    /* DEAD 2026-12-09 (WaveSpeed removed: black-forest-labs/flux-3/video-extend-draft)
{ id: "black-forest-labs/flux-3/video-extend-draft", name: "FLUX 3 Video Extend Draft", provider: "BFL", price: 0.60, hot: true,
      params: { resolution: null, aspectRatio: AR_FLUX3, duration: { options: DUR_5_20, default: 5 }, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } }, */
    { id: "black-forest-labs/flux-3/video-upscale", name: "FLUX 3 Video Upscale", provider: "BFL", price: 3.95,
      params: { resolution: null, negativePrompt: false, seed: false, noPrompt: true,
        optional: { creativity: { paramName: "creativity", type: "number", default: 1, min: 0, max: 1 }, upscaleFactor: { paramName: "upscale_factor", type: "number", default: 2, min: 1.5, max: 3 } } } },

    // MiniMax H3 video workflows
    { id: "wavespeed-ai/minimax-h3/video-edit", name: "MiniMax H3 Video Edit", provider: "Minimax", price: 0.25, hot: true,
      params: { resolution: RES_VIDEO_H3, aspectRatio: AR_H3_WS, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "wavespeed-ai/minimax-h3/video-extend", name: "MiniMax H3 Video Extend", provider: "Minimax", price: 0.10,
      params: { resolution: RES_VIDEO_H3, duration: { options: DUR_3_15, default: 5 }, negativePrompt: false, seed: true } },
    { id: "wavespeed-ai/minimax-h3/controlnet-union", name: "MiniMax H3 Motion Control", provider: "Minimax", price: 0.25,
      params: { resolution: RES_VIDEO_H3, negativePrompt: false, seed: true,
        optional: { controlType: { paramName: "control_type", type: "enum", values: ["pose", "depth", "canny", "soft_edge", "lines", "scribble", "gray"], default: "pose" }, controlStrength: { paramName: "control_strength", type: "number", default: 1, min: 0, max: 2 }, generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

    // Luma Ray 3.2 video editing + reframing
    { id: "luma/ray-3.2/video-edit", name: "Luma Ray 3.2 Video Edit", provider: "Luma", price: 0.72,
      params: { resolution: RES_VIDEO_540_720_1080, duration: { options: [5,10], default: 5 }, negativePrompt: false, seed: false } },
    { id: "luma/ray-3.2/video-reframing", name: "Luma Ray 3.2 Reframe", provider: "Luma", price: 0.3,
      params: { resolution: RES_VIDEO_540_720_1080, aspectRatio: AR_LUMA_REFRAME, negativePrompt: false, seed: false } },

    // PixVerse V6 video extension
    { id: "pixverse/pixverse-v6/extend", name: "PixVerse V6 Extend", provider: "PixVerse", price: 0.225,
      params: { resolution: RES_VIDEO_360_540_720_1080, duration: { options: DUR_1_15, default: 5 }, negativePrompt: true, seed: true,
        optional: { generateAudio: { paramName: "generate_audio_switch", type: "boolean", default: false } } } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    { id: "alibaba/happyhorse-1.0/video-edit", name: "HappyHorse 1.0 Video Edit", provider: "Alibaba", price: 1.4,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, seed: true } },
    { id: "alibaba/happyhorse-1.1/video-extend", name: "HappyHorse 1.1 Video Extend", provider: "Alibaba", price: 0.7,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, duration: { options: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, seed: true } },
    { id: "bytedance/seedance-2.0-fast/video-edit", name: "Seedance 2.0 Fast Video Edit", provider: "ByteDance", price: 1.3,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "1:1", value: "1:1" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0-fast/video-edit-turbo", name: "Seedance 2.0 Fast Video Edit Turbo", provider: "ByteDance", price: 0.75,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "4:3", value: "4:3" }, { label: "3:4", value: "3:4" }, { label: "1:1", value: "1:1" }, { label: "21:9", value: "21:9" }], default: "16:9" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0-fast/video-extend", name: "Seedance 2.0 Fast Video Extend", provider: "ByteDance", price: 1,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0-mini/video-edit", name: "Seedance 2.0 Mini Video Edit", provider: "ByteDance", price: 0.75,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0-mini/video-edit-turbo", name: "Seedance 2.0 Mini Video Edit Turbo", provider: "ByteDance", price: 0.475,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0-mini/video-extend", name: "Seedance 2.0 Mini Video Extend", provider: "ByteDance", price: 0.6,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0/video-edit", name: "Seedance 2.0 Video Edit", provider: "ByteDance", price: 1.35,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0/video-edit-turbo", name: "Seedance 2.0 Video Edit Turbo", provider: "ByteDance", price: 0.765,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "bytedance/seedance-2.0/video-extend", name: "Seedance 2.0 Video Extend", provider: "ByteDance", price: 1.08,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, duration: { options: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], default: 5 }, negativePrompt: false, seed: false, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true }, enableWebSearch: { paramName: "enable_web_search", type: "boolean", default: false } } } },
    { id: "google/gemini-omni-1.1-flash/video-edit", name: "Gemini Omni 1.1 Flash Video Edit", provider: "Google", price: 0.7,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "720p" }, duration: null, negativePrompt: false, seed: false } },
// ─── 2026-11-30 additions (owner: "add all of magi models" + WAN/Qwen/ByteDance/Kandinsky refresh; params, prices and
//     release dates verified against WaveSpeed public schemas and the pricing API) ───
    { id: "bytedance/seedance-2.5-black-friday/video-edit", name: "Seedance 2.5 Black Friday Video Edit", provider: "ByteDance", price: 1.28, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-black-friday/video-extend", name: "Seedance 2.5 Black Friday Video Extend", provider: "ByteDance", price: 1.44, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/video-extend", name: "Seedance 2.5 Flash Video Extend", provider: "ByteDance", price: 1.35, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],"default":5},"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/video-edit-turbo", name: "Seedance 2.5 Flash Video Edit Turbo", provider: "ByteDance", price: 0.765, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/video-edit", name: "Seedance 2.5 Flash Video Edit", provider: "ByteDance", price: 1.35, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"},{"label":"4k","value":"4k"}],"default":"720p"},"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "alibaba/happyhorse-1.0/video-extend", name: "HappyHorse 1.0 Video Extend", provider: "Alibaba", price: 0.7, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"videoParam":"video"} },
    { id: "alibaba/wan-2.7/video-edit", name: "WAN 2.7 Video Edit", provider: "Alibaba", price: 0.4, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[0,1,2,3,4,5,6,7,8,9,10],"default":0},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"audioSetting":{"paramName":"audio_setting","type":"enum","values":["auto","origin"],"default":"auto"}}} },
    { id: "alibaba/wan-2.7/video-extend", name: "WAN 2.7 Video Extend", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[5,6,7,8,9,10,11,12,13,14,15],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "alibaba/wan-2.6/video-extend", name: "WAN 2.6 Video Extend", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[5,10,15],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false},"shotType":{"paramName":"shot_type","type":"enum","values":["single","multi"],"default":"single"}}} },
    { id: "alibaba/wan-2.5/video-extend", name: "WAN 2.5 Video Extend", provider: "Alibaba", price: 0.5, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "alibaba/wan-2.5/video-extend-fast", name: "WAN 2.5 Video Extend Fast", provider: "Alibaba", price: 0.34, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[3,4,5,6,7,8,9,10],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"enablePromptExpansion":{"paramName":"enable_prompt_expansion","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1.5-pro/video-extend-fast", name: "Seedance 1.5 Pro Video Extend Fast", provider: "ByteDance", price: 0.2, params: {"resolution":{"paramName":"resolution","options":[{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "bytedance/seedance-v1.5-pro/video-extend", name: "Seedance 1.5 Pro Video Extend", provider: "ByteDance", price: 0.26, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"duration":{"options":[4,5,6,7,8,9,10,11,12],"default":5},"seed":true,"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true},"cameraFixed":{"paramName":"camera_fixed","type":"boolean","default":false}}} },
    { id: "wavespeed-ai/kandinsky/video-sr-2.0", name: "Kandinsky Video SR 2.0", provider: "Kandinsky", price: 0.2, hot: true, params: {"resolution":null,"videoParam":"video","noPrompt":true,"optional":{"targetResolution":{"paramName":"target_resolution","type":"enum","values":["720p","1080p","2k","4k"],"default":"1080p"}}} },
    { id: "bytedance/video-upscaler", name: "Video Upscaler", provider: "ByteDance", price: 0.0072, params: {"resolution":null,"videoParam":"video","noPrompt":true,"optional":{"targetResolution":{"paramName":"target_resolution","type":"enum","values":["1080p","2k","4k"],"default":"1080p"}}} },
    { id: "wavespeed-ai/wan-2.1/synthetic-to-real-ditto", name: "WAN 2.1 Ditto Synthetic to Real", provider: "WaveSpeed", price: 0.12, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"seed":true,"videoParam":"video","noPrompt":true} },
    { id: "wavespeed-ai/wan-2.1/ditto", name: "WAN 2.1 Ditto", provider: "WaveSpeed", price: 0.12, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"seed":true,"videoParam":"video","noPrompt":true,"briaPreset":{"paramName":"prompt","default":"RealDomain","options":[{"label":"RealDomain","value":"RealDomain"},{"label":"FireScene","value":"FireScene"},{"label":"Steampunk","value":"Steampunk"},{"label":"JapaneseAnime","value":"JapaneseAnime"},{"label":"PencilSketch","value":"PencilSketch"},{"label":"PixelArt","value":"PixelArt"},{"label":"Claymation","value":"Claymation"},{"label":"Ukiyo-e","value":"Ukiyo-e"},{"label":"Renaissance","value":"Renaissance"},{"label":"VanGogh","value":"VanGogh"},{"label":"Cyberpunk","value":"Cyberpunk"},{"label":"Watercolor","value":"Watercolor"},{"label":"ComicBook","value":"ComicBook"},{"label":"ChildrenBook","value":"ChildrenBook"},{"label":"Charcoal","value":"Charcoal"},{"label":"RickAndMorty","value":"RickAndMorty"},{"label":"SpiritedAway","value":"SpiritedAway"},{"label":"MoeAnime","value":"MoeAnime"},{"label":"Pixar","value":"Pixar"},{"label":"GoldenAge","value":"GoldenAge"},{"label":"MyLittlePony","value":"MyLittlePony"},{"label":"BronzeSculpture","value":"BronzeSculpture"},{"label":"CandySculpture","value":"CandySculpture"},{"label":"ChocolateSculpture","value":"ChocolateSculpture"},{"label":"SilverSculpture","value":"SilverSculpture"},{"label":"GoldSculpture","value":"GoldSculpture"},{"label":"RustedIronSculpture","value":"RustedIronSculpture"},{"label":"GlassSculpture","value":"GlassSculpture"},{"label":"BrickSculpture","value":"BrickSculpture"},{"label":"IceSculpture","value":"IceSculpture"},{"label":"SlimeSculpture","value":"SlimeSculpture"},{"label":"3DChibi","value":"3DChibi"},{"label":"Fabric","value":"Fabric"},{"label":"Ghibli","value":"Ghibli"},{"label":"Jojo","value":"Jojo"},{"label":"Lego","value":"Lego"},{"label":"PaperCutting","value":"PaperCutting"}]}} },
    { id: "wavespeed-ai/wan-2.1/mocha", name: "WAN 2.1 Mocha", provider: "WaveSpeed", price: 0.12, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"seed":true,"videoParam":"video","imageParam":"image"} },
    { id: "wavespeed-ai/wan-2.2-spicy/video-extend", name: "WAN 2.2 Spicy Video Extend", provider: "WaveSpeed", price: 0.15, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"duration":{"options":[5,8],"default":5},"seed":true,"videoParam":"video"} },
    { id: "wavespeed-ai/wan-2.2/video-edit", name: "WAN 2.2 Video Edit", provider: "WaveSpeed", price: 0.12, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"seed":true,"videoParam":"video"} },
    { id: "wavespeed-ai/wan-2.2/fun-control", name: "WAN 2.2 Fun Control", provider: "WaveSpeed", price: 0.12, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"seed":true,"videoParam":"video","imageParam":"image"} },
    { id: "wavespeed-ai/wan-2.1/v2v-720p-ultra-fast", name: "WAN 2.1 V2V 720p Ultra Fast", provider: "WaveSpeed", price: 0.225, params: {"resolution":null,"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"strength":{"paramName":"strength","type":"number","default":0.9,"min":0.1,"max":1},"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/v2v-720p", name: "WAN 2.1 V2V 720p", provider: "WaveSpeed", price: 0.3, params: {"resolution":null,"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"strength":{"paramName":"strength","type":"number","default":0.9,"min":0.1,"max":1},"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/v2v-480p", name: "WAN 2.1 V2V 480p", provider: "WaveSpeed", price: 0.2, params: {"resolution":null,"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"strength":{"paramName":"strength","type":"number","default":0.9,"min":0.1,"max":1},"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },
    { id: "wavespeed-ai/wan-2.1/v2v-480p-ultra-fast", name: "WAN 2.1 V2V 480p Ultra Fast", provider: "WaveSpeed", price: 0.125, params: {"resolution":null,"duration":{"options":[5,10],"default":5},"seed":true,"negativePrompt":true,"videoParam":"video","optional":{"strength":{"paramName":"strength","type":"number","default":0.9,"min":0.1,"max":1},"guidanceScale":{"paramName":"guidance_scale","type":"number","default":5,"min":0,"max":20},"numInferenceSteps":{"paramName":"num_inference_steps","type":"number","default":30,"min":1,"max":40},"flowShift":{"paramName":"flow_shift","type":"number","default":3,"min":1,"max":10}}} },

    // Alibaba HappyWan Prime video editing + extension
    { id: "alibaba/happywan-prime/video-edit", name: "HappyWan Prime Video Edit", provider: "Alibaba", price: 1.064,
      params: { resolution: RES_VIDEO_480_720_1080, videoParam: "video", negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/happywan-prime/video-extend", name: "HappyWan Prime Video Extend", provider: "Alibaba", price: 0.665,
      params: { resolution: RES_VIDEO_480_720_1080, duration: { options: DUR_2_45, default: 5 }, videoParam: "video", negativePrompt: false, seed: false,
        optional: { direction: { paramName: "direction", type: "enum", values: ["forward", "backward", "both"], default: "forward" },
                    generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },

  ],

  avatar: [
    { id: "bytedance/seedance-2.5/talking-avatar", name: "Seedance 2.5 Talking Avatar", provider: "ByteDance", price: 2.2, hot: true, requiresAudio: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "720p" }, negativePrompt: false, seed: false, noPrompt: true } },
    { id: "wavespeed-ai/infinitetalk", name: "InfiniteTalk", provider: "WaveSpeed", price: 0.15, requiresAudio: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "480p" }, negativePrompt: false, seed: true, audioParam: "audio" } },
    { id: "kwaivgi/kling-v2-ai-avatar-pro", name: "Kling Avatar Pro", provider: "Kwaivgi", price: 0.56, hot: true, requiresAudio: true,
      params: { resolution: null, negativePrompt: false, seed: false, audioParam: "audio" } },
    { id: "wavespeed-ai/wan-2.2/animate", name: "WAN 2.2 Animate", provider: "WaveSpeed", price: 0.2, requiresVideo: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "480p" }, negativePrompt: false, seed: true, videoParam: "video", optional: { mode: { paramName: "mode", type: "enum", values: ["animate", "replace"], default: "animate" } } } },
    { id: "wavespeed-ai/image-face-swap-pro", name: "Face Swap Pro", provider: "WaveSpeed", price: 0.025,
      params: { resolution: null, negativePrompt: false, seed: false, noPrompt: true,
        maxImages: 2, auxImageParam: "face_image", requiresSecondImage: true } },

    // ─── 2026-10-20 additions (WaveSpeed refresh, params + prices verified against public schemas) ───
    { id: "pruna-ai/p-video/animate", name: "P-Video Animate", provider: "Pruna", price: 0.15, requiresVideo: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, aspectRatio: null, duration: null, seed: true, optional: { fps: { paramName: "fps", type: "enum", values: ["original", "24", "48"], default: "original" }, saveAudio: { paramName: "save_audio", type: "boolean", default: true } } } },
    { id: "wavespeed-ai/wan-2.2/animate-2", name: "WAN 2.2 Animate 2", provider: "WaveSpeed", price: 0.2, requiresVideo: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "480p" }, negativePrompt: false, seed: true, videoParam: "video" } },
    { id: "bytedance/seedance-2.5/motion-control", name: "Seedance 2.5 Motion Control", provider: "ByteDance", price: 2.2, requiresVideo: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "720p" }, negativePrompt: false, seed: false, imageParam: "reference_images", maxImages: 30, sourceOptional: true, optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "heygen/avatar-iv", name: "HeyGen Avatar IV", provider: "HeyGen", price: 0.5, requiresAudio: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "360p", value: "360p" }, { label: "480p", value: "480p" }, { label: "540p", value: "540p" }, { label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }], default: "1080p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "5:4", value: "5:4" }, { label: "4:5", value: "4:5" }], default: "16:9" }, negativePrompt: false, seed: false, imageParam: "image", audioParam: "audio", optional: { expressiveness: { paramName: "expressiveness", type: "enum", values: ["low", "medium", "high"], default: "low" } } } },
    { id: "heygen/avatar-v", name: "HeyGen Avatar V", provider: "HeyGen", price: 0.75, requiresAudio: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "720p", value: "720p" }, { label: "1080p", value: "1080p" }, { label: "4K", value: "4k" }], default: "1080p" }, aspectRatio: { paramName: "aspect_ratio", options: [{ label: "16:9", value: "16:9" }, { label: "9:16", value: "9:16" }, { label: "1:1", value: "1:1" }, { label: "5:4", value: "5:4" }, { label: "4:5", value: "4:5" }], default: "16:9" }, negativePrompt: false, seed: false, noPrompt: true, imageParam: "avatar", audioParam: "audio" } },
// ─── 2026-11-30 additions (owner: "add all of magi models" + WAN/Qwen/ByteDance/Kandinsky refresh; params, prices and
//     release dates verified against WaveSpeed public schemas and the pricing API) ───
    { id: "bytedance/seedance-2.5-flash/motion-control", name: "Seedance 2.5 Flash Motion Control", provider: "ByteDance", price: 1.35, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"},{"label":"1080p","value":"1080p"}],"default":"720p"},"imageParam":"reference_images","maxImages":10,"sourceOptional":true,"requiresVideo":true,"videoParam":"video","optional":{"generateAudio":{"paramName":"generate_audio","type":"boolean","default":true}}} },
    { id: "bytedance/seedance-2.5-flash/talking-avatar", name: "Seedance 2.5 Flash Talking Avatar", provider: "ByteDance", price: 1.35, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"720p"},"imageParam":"image","requiresAudio":true,"audioParam":"audio","noPrompt":true} },
    { id: "bytedance/omni-human-2.0", name: "OmniHuman 2.0", provider: "ByteDance", price: 0.5, hot: true, params: {"resolution":null,"imageParam":"image","requiresAudio":true,"audioParam":"audio"} },
    { id: "bytedance/dreamactor-v2", name: "DreamActor V2", provider: "ByteDance", price: 0.05, params: {"resolution":null,"imageParam":"image","requiresVideo":true,"videoParam":"video","noPrompt":true} },
    { id: "bytedance/latentsync", name: "LatentSync", provider: "ByteDance", price: 0.09, params: {"resolution":null,"requiresAudio":true,"audioParam":"audio","requiresVideo":true,"videoParam":"video","noPrompt":true,"noSourceImage":true,"sourceOptional":true} },
    { id: "bytedance/avatar-omni-human-1.5", name: "OmniHuman 1.5", provider: "ByteDance", price: 0.16, params: {"resolution":null,"imageParam":"image","requiresAudio":true,"audioParam":"audio","noPrompt":true} },
    { id: "wavespeed-ai/wan-2.1/multitalk", name: "WAN 2.1 MultiTalk", provider: "WaveSpeed", price: 0.09, params: {"resolution":null,"seed":true,"imageParam":"image","requiresAudio":true,"audioParam":"audio"} },
    { id: "bytedance/avatar-omni-human", name: "OmniHuman", provider: "ByteDance", price: 0.12, params: {"resolution":null,"imageParam":"image","requiresAudio":true,"audioParam":"audio","noPrompt":true} },
    { id: "wavespeed-ai/latentsync", name: "LatentSync WaveSpeed", provider: "WaveSpeed", price: 0.03, params: {"resolution":null,"requiresAudio":true,"audioParam":"audio","requiresVideo":true,"videoParam":"video","noPrompt":true,"noSourceImage":true,"sourceOptional":true} },
    { id: "wavespeed-ai/multitalk", name: "WAN 2.1 MultiTalk WaveSpeed", provider: "WaveSpeed", price: 0.09, params: {"resolution":null,"seed":true,"imageParam":"image","requiresAudio":true,"audioParam":"audio"} },
    { id: "wavespeed-ai/wan-2.2/speech-to-video", name: "WAN 2.2 Speech to Video", provider: "WaveSpeed", price: 0.09, params: {"resolution":{"paramName":"resolution","options":[{"label":"480p","value":"480p"},{"label":"720p","value":"720p"}],"default":"480p"},"seed":true,"imageParam":"image","requiresAudio":true,"audioParam":"audio"} },

    // Alibaba HappyWan motion control + talking avatar
    { id: "alibaba/happywan/motion-control", name: "HappyWan Motion Control", provider: "Alibaba", price: 1.0, requiresVideo: true,
      params: { resolution: RES_VIDEO_480_720_1080, imageParam: "reference_images", maxImages: 50, sourceOptional: true, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/happywan/talking-avatar", name: "HappyWan Talking Avatar", provider: "Alibaba", price: 0.5, requiresAudio: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "720p" },
        imageParam: "image", negativePrompt: false, seed: false } },
    { id: "alibaba/happywan-prime/motion-control", name: "HappyWan Prime Motion Control", provider: "Alibaba", price: 1.12, requiresVideo: true,
      params: { resolution: RES_VIDEO_480_720_1080, imageParam: "reference_images", maxImages: 50, sourceOptional: true, negativePrompt: false, seed: false,
        optional: { generateAudio: { paramName: "generate_audio", type: "boolean", default: true } } } },
    { id: "alibaba/happywan-prime/talking-avatar", name: "HappyWan Prime Talking Avatar", provider: "Alibaba", price: 0.7, requiresAudio: true,
      params: { resolution: { paramName: "resolution", options: [{ label: "480p", value: "480p" }, { label: "720p", value: "720p" }], default: "720p" },
        imageParam: "image", negativePrompt: false, seed: false } },

  ],
};

// Picker order in every tab (owner, 2026-10-20): GPT → Nano Banana / Veo → Seedream / Seedance → Qwen → WAN → everything else.
// Gemini *-image models are Nano Banana under Google's other name. Within a family, newest first (WaveSpeed publish date,
// regenerate with `node scripts/wavespeed-model-data.mjs --release-dates=src/config/modelReleaseDates.js`); a model with
// no date yet counts as newest; same-day releases keep registry order (sort is stable).
export const MODEL_FAMILY_ORDER = [/gpt/, /nano-banana|gemini-[\d.]+-(pro|flash)-image|veo\d/, /seedream|seedance/, /qwen/, /(^|\/)wan-/];
export const modelFamilyRank = id => { const i = MODEL_FAMILY_ORDER.findIndex(re => re.test(id)); return i < 0 ? MODEL_FAMILY_ORDER.length : i; };
const released = id => MODEL_RELEASED[id] || "9999-12-31";
for (const list of Object.values(MODELS)) {
  list.sort((a, b) => modelFamilyRank(a.id) - modelFamilyRank(b.id) || released(b.id).localeCompare(released(a.id)));
}

export const TYPE_LABELS = { image: "Image", i2i: "Image Edit", i23d: "Image → 3D", t2v: "Text → Video", i2v: "Image → Video", v2v: "Video Edit", avatar: "Avatar" };
export const TYPE_ICONS = { image: "🖼️", i2i: "✏️", i23d: "🧊", t2v: "🎬", i2v: "📸→🎬", v2v: "🎞️", avatar: "🧑‍🎤" };
