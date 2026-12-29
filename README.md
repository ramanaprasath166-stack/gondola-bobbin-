# Gondola Bobbin

A browser game with an 800 × 500 canvas, a pixel-art gondola valley, and a
reusable animation loop configured for five levels.

The title screen includes Play, station selection, a control guide, and settings.
Unlocked and cleared stations, best score, guide/HUD preferences, and separate
music and sound-effect volumes are saved in the browser's local storage on this
device.

## Project structure

- `index.html` contains the game page and canvas.
- `css/style.css` contains the page and canvas presentation.
- `js/game.js` defines the five level configurations, `Game` loop, rendering,
  and player controls.
- `js/level-guide.js` provides reusable, data-driven lesson steps.
- `js/level-objectives.js` checks objectives, mistake limits, score rewards,
  wins, and route unlocking.
- `js/sheave-mechanic.js` contains reusable winding, gear-coupling, seam-match,
  and crosswind logic.
- `js/audio-manager.js` generates the instrumental themes and gameplay sound
  effects with Web Audio, routed through independent music and effects controls.
- `js/pixel-particles.js` provides ambient pixel motes and action bursts.
- `assets/` is reserved for images, audio, and other game resources.

Audio begins after the first Play interaction to respect browser autoplay
policies. Music and sound effects can be adjusted independently in Settings;
the generated audio and pixel particles do not require external assets.

Open `index.html` in a browser to play. Match each route's target seam by
winding sheaves A, B, and C with keys 1–3, the on-screen buttons, or E while
near a sheave. Gear coupling (G) winds the next sheave too; an unbraced
crosswind can sway thread into a neighbor. Brace with B to wind steadily.
Click a sheave to walk over and wind it. Once all three wraps match the seam,
reach the gondola and press E to continue.

Level 1 is a calm mountain-station tutorial with guided, one-sheave-at-a-time
instructions and crosswind disabled for practice. Correct winding earns
100 points; three incorrect winding actions lose the lesson and offer a retry.
Completing the seam and boarding wins Level 1, awards a clean-run bonus, and
unlocks Level 2 through the result screen.

Every win or loss pauses the route and presents a clear result screen. Retry
restarts the current station immediately; a win offers the next unlocked
station, replay, or the main menu. The final station has a dedicated campaign
completion result. Cleared-station progress and unlocks survive reloads, and
Continue starts at the latest unlocked station.

Level 2 is the Cloudbreak Gear Station. Couple with G, brace with B, wind A
once and C once to transfer wraps clockwise, uncouple, then wind C once more
to finish the seam. A forecastable crosswind alternates direction: the display
counts down, gives a warning, then gusts for 2.5 seconds. The brace prevents
thread drift during a gust. The player can wait safely; gusts never cause
automatic damage or a time-out. Four incorrect puzzle actions fail the route.
Rejected actions leave the wraps unchanged, and Retry restarts Level 2.

Level 3 is Windly Ridge Station, with seam A · 1, B · 3, C · 1. Crosswinds
alternate direction with a shorter calm window and a visible warning. Each
winding objective is safe when the player waits for calm or braces with B;
unsafe turns are rejected without changing wraps. Unbraced gusts also push the
player sideways while airborne; steer into the wind or brace to resist it.
Four incorrect actions fail the route, but waiting through gusts never causes
a time-out.

Level 4 is the Frostthread Gear Workshop. Its A · 2, B · 3, C · 2 seam has a
five-spool limit and a guided route: couple and brace, wind A, B, and C once
each, uncouple, release the brace, then wind B during a calm window. Gear
transfers make the route possible in four turns, leaving one spare. The final
turn is timing-locked; an early or late attempt leaves wraps unchanged but
spends a spool and counts as a mistake. Three incorrect actions or running
out of spools before alignment fails the workshop. Waiting through gusts is
safe; the forecast warns before each one.

Level 5 is the final Grand Tramway Summit. Its A · 3, B · 2, C · 3 seam uses
a strong crosswind: the opening unbraced A turn must catch the first left gust,
which routes two extra wraps to C. Couple and brace for linked A and B turns,
then uncouple, release the brace, and finish A independently in a calm window.
The four correct winds use four of five spools, leaving one recovery attempt.
Mistimed turns spend a spool without changing wraps; three errors or running
out of spools before alignment fails the route. Strong wind also doubles its
airborne push and visible sway. For the final boarding, keep the seam at
A · 3, B · 2, C · 3, leave the gears uncoupled and the brace released, and
board from the gondola during calm; a mistimed boarding counts as an error but
does not spend a spool. A clean run earns 300 bonus points, preserving a spool
earns 200, and clearing the final route earns a 500-point victory bonus. The
final calm window lasts two seconds to allow the finishing wind and boarding.

Player interactions require grounded sprite overlap with the sheave or gondola
hitbox. The loom labels each sheave as ready, in reach, or aligned, and shows
when the gondola is locked or ready to board.

Movement and wind forces use a fixed 120 Hz physics step. Platform landings
resolve at the player's swept crossing point, preventing missed collisions
during falls; falling out of the valley resets the player safely. Small screens
and touch devices get press-and-hold left/right controls and a jump button. The
pixel-art canvas keeps nearest-neighbor scaling, and its static landscape is
cached per station.

The live HUD shows the current station, cumulative score, per-level elapsed
time, completed objective count, seam alignment, and any spool or wind warning.
The timer resets on retry or level change and pauses on a win or loss; it is
informational and never creates a timeout.

Level configuration, drawing, and input are in `js/game.js`; the reusable
wind/coupling/crosswind logic is in `js/sheave-mechanic.js`. Call
`game.setLevel(index)` to load another configured level.
