$( document ).ready(function() {
    console.log( "12345" );
});

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
  }

// function setup() {
//     // createCanvas(600, 600);
//     createCanvas(windowWidth, windowHeight);
//     background(0);
//     fill(255);
//     noStroke();
//     frameRate(200);
//     stroke(0);
//   }
  
//   function draw() {
//     // By giving background two values, the first is a greyscale value and the second is an alpha value, making the background 10% transparent!
//     background(0, 10);
  
//     // the blue circle to the bottom left of the mouse
//     fill(255, 100, 0);
//     ellipse(mouseX - 100, mouseY - 100, 30, 30);
  
//     // the green circle to the bottom right of the mouse
//     fill(100, 255, 0);
//     ellipse(mouseX + 100, mouseY + 100, 30, 30);
  
//     // the orange circle to the bottom left of the mouse
//     fill(0, 100, 255);
//     ellipse(mouseX - 100, mouseY + 100, 30, 30);
  
//     // the yellow circle to the top right of the mouse
//     fill(255, 255, 0);
//     ellipse(mouseX + 100, mouseY*2, 30, 30);
//   }
  