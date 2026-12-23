// Edit with references: your product placed into another photo.

import { make } from "./tikiapi.mjs";

await make("edit_photo", {
  model: "seedream-5.5",
  prompt: "Place the bottle from the first image on the counter of the beach bar from the second image. Keep the label and its text exactly as they are. Close shot, warm light from the string lights, the sea out of focus behind, an ad photo",
  images: [
    "https://raw.githubusercontent.com/tikiapi/seedream-api/main/assets/inputs/bottle.jpg",
    "https://raw.githubusercontent.com/tikiapi/seedream-api/main/assets/inputs/beach-bar-night.jpg",
  ],
  aspect_ratio: "16:9",
  resolution: "2K",
});
