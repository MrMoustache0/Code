/*

Gamelet: a starting point for writing games
Author: Chris Minnick
Version: 1.0


Instructions:
Include gamelet.js in an HTML document containing
an element with an id of 'ball'.
The script will detect when the 'A' or 'D'
keys are pressed and will move the ball element
accordingly.

*/

const ball = document.getElementById("ball"); // Get the ball

document.addEventListener("keydown", handleKeyPress); // Listen for keys

let xposition = 0; // Set initial positions
let yposition = 0; //          v

/*
handleKeyPress
responds to certain key presses by updating position
*/
function handleKeyPress(e) {
  if (e.code === "KeyA") {
    xposition = xposition - 10;
  }
  if (e.code === "KeyD") {
    xposition = xposition + 10;
  }
  if (e.code === "KeyW") {
    yposition = yposition - 10;
  }
  if (e.code === "KeyS") {
    yposition = yposition + 10;
  }
  if (xposition < 0) {
    xposition = 0;
  }
  refresh(); // reposition the ball
}

/*
refresh
changes the position of the ball
*/
function refresh() {
  ball.style.left = xposition + "px";
  ball.style.top = yposition + "px";
}
