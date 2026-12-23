"""Batch of drafts: one idea in four shapes with the low-cost Flash, one call."""

from tikiapi import batch, save, wait

ORDER = dict(
    model="seedream-5.0-flash",
    prompt="A bottle of cold brew coffee on black volcanic rock, a splash of coffee frozen in the air behind it, one orange light from the side, an ad photo",
    resolution="1K",
)
SHAPES = ["1:1", "3:4", "9:16", "16:9"]

items = batch([{**ORDER, "aspect_ratio": shape} for shape in SHAPES])
for shape, item in zip(SHAPES, items):
    if item["ok"]:
        print("Saved", save(wait(item["generation"]), f"batch-{shape.replace(':', 'x')}"))
    else:
        print(shape, "was refused:", item["error"]["message"])
