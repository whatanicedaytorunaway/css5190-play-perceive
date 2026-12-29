[← Play / Perceive](../../README.md)　 /　 CSS5190 · Assignment 04

# Lights Out

Switch off twenty lights with a limited number of moves.

[**Play in your browser ↗**](https://whatanicedaytorunaway.github.io/css5190-play-perceive/play.html?game=lights-out) · Unity · C# · WebGL

[![The five-by-four puzzle board](../../images/lights-out.png)](https://whatanicedaytorunaway.github.io/css5190-play-perceive/play.html?game=lights-out)

## How to play

Every press flips one tile and its horizontal and vertical neighbors. A corner changes three tiles, an edge four and an interior square five. Clear the board before the move counter runs out.

Enter a nickname, select **Easy** or **Hard**, then click **Start**. Click tiles to toggle them.

## How it works

The puzzle starts with a dark board and applies two legal presses on Easy or five on Hard. Each press is its own inverse, so reversing the setup always gives a solution. The move budgets are eight and fifteen respectively.

## Try this

Press the same tile twice. The board returns to its earlier pattern, but two moves are gone. Can you plan the next pair without touching the board?

---

[Credits and accessibility](https://whatanicedaytorunaway.github.io/css5190-play-perceive/#credits) · [Next project — Relay Run](../relay-run/)
