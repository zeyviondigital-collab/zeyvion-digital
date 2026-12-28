# 3D walk-ins: Atelier (store) and Azure (villa)

The pages in `public/atelier-walk-in` and `public/estate-walk-in` are generated from here. Edit these files, not the generated ones.

- **Words, buttons and stops:** `src/shell.py`, `src/atelier.js`, `src/estate.js`, `src/walk.css`
- **Walking, lights, reflections:** `src/engine.js`
- **Rooms and furniture:** `atelier.py`, `estate.py` (Blender, through the `bpy` package)

## Setup

    pip install bpy pyoidn opencv-python pillow fonttools brotli
    npm i three@0.160.0 esbuild @gltf-transform/cli meshoptimizer @fontsource/cormorant-garamond
    # put the font at fonts/cormorant.ttf, then: python tex.py && python tex2.py

## Change words or behaviour only

    python build.py

## Change a room (the light has to be baked again, about 25 minutes each)

    rm -f uv_atelier.npz vis_atelier.npz
    python bake.py atelier 4096 32
    DUMP=1 python bake.py atelier 4096 1
    EXPORT=1 python bake.py atelier 4096 1
    python pack.py atelier atelier light .78
    python build.py

The villa has two lights: run its bake with `eve` and with `day`, then pack `estate estate_eve evening .72` and `estate estate_day day .85`.
