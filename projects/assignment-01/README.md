[← Play / Perceive](../../README.md)　 /　 CSS5190 · Assignment 01

# Physics Study

How far will the ball travel after its next collision?

[**Play in your browser ↗**](https://whatanicedaytorunaway.github.io/css5190-play-perceive/play.html?game=assignment-01) · Unity · C# · WebGL

[![A yellow ball between green targets](../../images/assignment-01.png)](https://whatanicedaytorunaway.github.io/css5190-play-perceive/play.html?game=assignment-01)

## How to play

Watch the ball meet the ground and move between the targets. Pick a point where you think it will stop. Replay the scene and follow the distance between successive impacts.

The simulation starts automatically. Reload the player to run it again.

## How it works

The controller tracks speed before contact. On impact it retains a fraction of that speed for the return trip. Ground damping slows the ball between impacts, and a low-speed cutoff brings it to rest.

## Try this

Try predicting the next turnaround from the previous one. Which part of the motion tells you more about the energy lost, the impact or the roll?

---

[Credits and accessibility](https://whatanicedaytorunaway.github.io/css5190-play-perceive/#credits) · [Next project — LIMEN](../limen/)
