// Batch of drafts: one idea in four shapes with the low-cost Flash, one call.

import { batch, save, wait } from "./tikiapi.mjs";

const ORDER = {
  model: "seedream-5.0-flash",
  prompt: "A bottle of cold brew coffee on black volcanic rock, a splash of coffee frozen in the air behind it, one orange light from the side, an ad photo",
  resolution: "1K",
};
const SHAPES = ["1:1", "3:4", "9:16", "16:9"];

const items = await batch(SHAPES.map((aspect_ratio) => ({ ...ORDER, aspect_ratio })));
for (const [i, item] of items.entries()) {
  if (item.ok) console.log("Saved", await save(await wait(item.generation), `batch-${SHAPES[i].replace(":", "x")}`));
  else console.log(SHAPES[i], "was refused:", item.error.message);
}
