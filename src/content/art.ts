import type { SpriteName } from "@/components/pixel/sprites";

/** The sticker that stands for each project and workstream. */
export const stickerFor: Record<string, SpriteName> = {
  "spec-tag": "tag",
  "fuel-analytics": "pump",
  "ev-coolant": "battery",
  undercurrent: "boat",
  tripline: "bug",
  "fin-ai": "candles",
  "lora-reproduction": "chip",
  "movie-recommendation-system": "popcorn",
  "document-qa-chatbot": "page",
};

/** The colour of each project's game card. All of them carry dark ink. */
export const cardColor: Record<string, string> = {
  undercurrent: "#5b9dff",
  tripline: "#ff5c78",
  "fin-ai": "#ffd23f",
  "lora-reproduction": "#b8a1ff",
  "movie-recommendation-system": "#ff8a3c",
  "document-qa-chatbot": "#7de8ff",
};
