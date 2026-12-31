# ARx Office 2027

Interactive 3D walkthrough of the ARx Office 2027 floor (level 8). Runs in the browser with three.js. There is no build step. On Vercel, `middleware.js` asks for a password before any file is sent.

## Run it locally

The page loads its files with `fetch`, so open it through a local server, not by double-clicking `index.html`:

```
npx serve .
```

or

```
python3 -m http.server 8000
```

## Password

`middleware.js` runs on Vercel only. Other static hosts ignore it and would serve everything openly.

- Set `SITE_PASSWORD` in the Vercel project under Settings, Environment Variables, for all environments. Use at least 12 characters. The site stays closed without it.
- Redeploy after changing it. A new password signs everyone out.
- People stay signed in for 30 days on each device. `/logout` signs out.
- The password protects the website only. Anyone who can open this repository can still read every file in it.

## Host it

On Vercel, import the repo, choose the **Other** framework preset and leave the build command empty.

Visitors need internet access to `cdn.jsdelivr.net` (three.js 0.170.0) and Google Fonts (Chakra Petch).

## Controls

- Overview: drag to turn, scroll or pinch to zoom, pick a room label to step inside
- Walk: drag to look, W A S D or arrow keys to move, Shift to run, Space to jump, or tap the floor
- Phones and tablets: push the stick at the bottom left to walk, drag anywhere else to look. Jump, run and torch buttons are by the mini map
- Doors, cabinets, lights, switches and the CCTV monitor: look at one until the centre dot becomes a hand, then press E, click or tap
- Chairs and sofas: look at one and press E to sit. E, Space or a walk key stands up
- V switches between behind the character and first person
- F is the torch, L the lights of the room, H hides the controls
- Top left: room list. Top right: menu with views, day and evening, lights, doors, torch, hide and about. Bottom right: mini map
- CCTV: use the monitor in the server room or the menu. Move, turn, add or remove cameras on the map and set the lens angle. Changes are kept in that browser only
- iPhone full screen: open the site in Safari, then Share, Add to Home Screen
- Link straight to a room with a hash, for example `/#lobby`, `/#reception`, `/#theatre`

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page, styles and interface |
| `middleware.js` | Password gate on Vercel |
| `viewer.js` | Rendering, camera, walking, tour |
| `player.glb` | The player character with its skeleton. The moves are made in `viewer.js` |
| `scene.js` | Geometry, materials and the room list, in metres |
| `light-*` | Precomputed lighting for the geometry in `scene.js` |
| `tex-*` | Surface textures |
| `sign.jpg` | Reception sign, made from the ARx logo |
| `theatre-art.jpg` | Theatre screen and poster pictures |

`light-*` is computed from the exact geometry in `scene.js`. Moving or adding walls or furniture there makes the lighting wrong until it is computed again. Room names, notes and start positions (`ROOMS`) and colours (`MATS`) are safe to edit.

## Accuracy

Layout and finishes come from the walkthrough videos and the approved building plan. Sizes read from video can be off by about 0.3 m. Measure on site before ordering anything.
