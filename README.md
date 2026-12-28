# ARx Office 2027

Interactive 3D walkthrough of the ARx Office 2027 floor (level 8). Runs in the browser with three.js. There is no build step and no server code.

## Run it locally

The page loads its files with `fetch`, so open it through a local server, not by double-clicking `index.html`:

```
npx serve .
```

or

```
python3 -m http.server 8000
```

## Host it

Upload the folder as it is to any static host. On Vercel, import the repo, choose the **Other** framework preset and leave the build command empty.

Visitors need internet access to `cdn.jsdelivr.net` (three.js 0.170.0) and Google Fonts (Chakra Petch).

## Controls

- Overview: drag to turn, scroll or pinch to zoom, pick a room label to step inside
- Walk: drag to look, W A S D or arrow keys to move, or tap the floor
- Phones and tablets: push the stick at the bottom left to walk, drag anywhere else to look
- Doors, cabinets and drawers: tap or click them, or use the button at the right (F on a keyboard)
- Lights: tap a wall switch or ceiling light, or use the button at the right (L on a keyboard). Each room switches separately
- iPhone full screen: open the site in Safari, then Share, Add to Home Screen
- Tour, Day / Evening, As filmed / Black and white: buttons at the top right
- Link straight to a room with a hash, for example `/#lobby`, `/#reception`, `/#theatre`

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page, styles and interface |
| `viewer.js` | Rendering, camera, walking, tour |
| `scene.js` | Geometry, materials and the room list, in metres |
| `light-*` | Precomputed lighting for the geometry in `scene.js` |
| `tex-*` | Surface textures |
| `sign.jpg` | Reception sign, made from the ARx logo |
| `theatre-art.jpg` | Theatre screen and poster pictures |

`light-*` is computed from the exact geometry in `scene.js`. Moving or adding walls or furniture there makes the lighting wrong until it is computed again. Room names, notes and start positions (`ROOMS`) and colours (`MATS`) are safe to edit.

## Accuracy

Layout and finishes come from the walkthrough videos and the approved building plan. Sizes read from video can be off by about 0.3 m. Measure on site before ordering anything.
