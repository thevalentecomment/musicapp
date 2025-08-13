let canvas,ctx;
let penColor = '#FDD030'

// Variables to keep track of the mouse position and left-button status 
let mouseX,mouseY,mouseDown=0;

document.querySelector('#performance-edit').addEventListener('click', editStart)

function editStart() {
    document.querySelector('#performance-edit').classList.add('hide')
    document.querySelector('#performance-edit-end').classList.remove('hide')

    document.querySelector('.pens').classList.remove('hidden')
    canvas = document.querySelector('.swiper-slide-active')
    ctx = canvas.getContext('2d');

    swiper.disable()

    canvas.addEventListener('mousedown', sketchpad_mouseDown, false);
    canvas.addEventListener('mousemove', sketchpad_mouseMove, false);
    window.addEventListener('mouseup', sketchpad_mouseUp, false);

    document.querySelector('#performance-edit').removeEventListener('click', editStart)
}

document.querySelector('#performance-edit-end').addEventListener('click', function() {
    document.querySelector('#performance-edit').classList.remove('hide')
    document.querySelector('#performance-edit-end').classList.add('hide')

    canvas.removeEventListener('mousedown', sketchpad_mouseDown);
    canvas.removeEventListener('mousemove', sketchpad_mouseMove);
    window.removeEventListener('mouseup', sketchpad_mouseUp);
    swiper.enable()
    document.querySelector('#performance-edit').addEventListener('click', editStart)
    document.querySelector('.pens').classList.add('hidden')
})

document.querySelector('.pens label[for=yellow-pen]').addEventListener('click', function() {
    penColor = '#FDD030'
})

document.querySelector('.pens label[for=blue-pen]').addEventListener('click', function() {
    penColor = '#3082FD'
})

document.querySelector('.pens label[for=red-pen]').addEventListener('click', function() {
    penColor = '#FD3030'
})

// https://stackoverflow.com/a/39050500

// Draws a dot at a specific position on the supplied canvas name
// Parameters are: A canvas context, the x position, the y position, the size of the dot
function drawDot(ctx,x,y,size) {
    // Let's use black by setting RGB values to 0, and 255 alpha (completely opaque)

    // Select a fill style
    ctx.fillStyle = penColor;

    // Draw a filled circle
    ctx.beginPath();
    ctx.arc(x * 6.3, y * 6.3, size, 0, Math.PI * 2, true); 
    ctx.closePath();
    ctx.fill();
} 

// Clear the canvas context using the canvas width and height
// function clearCanvas(canvas,ctx) {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
// }

// Keep track of the mouse button being pressed and draw a dot at current location
function sketchpad_mouseDown() {
    mouseDown=1;
    drawDot(ctx,mouseX,mouseY,12);
}

// Keep track of the mouse button being released
function sketchpad_mouseUp() {
    mouseDown=0;
}

// Keep track of the mouse position and draw a dot if mouse button is currently pressed
function sketchpad_mouseMove(e) { 
    // Update the mouse co-ordinates when moved
    getMousePos(e);

    // Draw a dot if the mouse button is currently being pressed
    if (mouseDown==1) {
        drawDot(ctx,mouseX,mouseY,12);
    }
}

// Get the current mouse position relative to the top-left of the canvas
function getMousePos(e) {
    if (!e)
        var e = event;

    if (e.offsetX) {
        mouseX = e.offsetX;
        mouseY = e.offsetY;
    }
    else if (e.layerX) {
        mouseX = e.layerX;
        mouseY = e.layerY;
    }
    console.log(mouseX)
 }