# Gondola Bobbin

A browser game with an 800 × 500 canvas, a pixel-art gondola valley, and a
reusable animation loop configured for five levels.

## Project structure

- `index.html` contains the game page and canvas.
- `css/style.css` contains the page and canvas presentation.
- `js/game.js` defines the five level configurations and `Game` loop.
- `assets/` is reserved for images, audio, and other game resources.

Open `index.html` in a browser to play. Move with A/D or the arrow keys, jump
with Space, or click a spot to walk there. Click a bobbin or the gondola to
walk to and interact with it. Collect all three bobbins in each route, then
press E near the gondola to continue.

Level configuration, drawing, and input are in `js/game.js`; call
`game.setLevel(index)` to render another configured level.
