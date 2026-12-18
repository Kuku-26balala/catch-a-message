const claw = document.getElementById("claw");

let x = 0;
let y = 6.5;
let speed = 1;
// Claw is grabbing
let grabbing = false;

function moveClaw() {
    claw.style.transform = `translate(${x}%, ${y}%) scale(0.8)`;
}
moveClaw();

document.addEventListener("keydown", function(event) {
    if (grabbing || !popup.hidden) return;
    let key = event.key.toLowerCase();

    if (key === "a"){
        x -= speed;
    }

    if (key === "d"){
        x += speed;
    }
    // Limit the left and right movement
    x = Math.max(-8, Math.min(12, x));

    moveClaw();
});

// A list of possible answers
const messages = [
    "Trust your intuition.",
    "Give it more time.",
    "Go for it.",
    "Look at it differently.",
    "You have more options.",
    "The timing is not right.",
    "Don't do that",
    "Be open to change.",
    "Consider the unexpected.",
    "Give it a try.",
    "Let things happen naturally.",
    "Don't be afraid.",
    "Not everything needs an answer.",
    "Ask yourself why.",
    "There is another way.",
    "You might already know the answer.",
    "Think about what really matters.",
    "It's okay to leave things unfinished.",
    "Your actions will improve things.",
    "Focus on your home life.",
    "Definitely.",
    "Consider it an opportunity.",
    "Absolutely not.",
    "Perhaps, when you're older.",
    "Reprioritize what is important.",
    "Do it early.",
    "It is sensible.",
    "Doubt it.",
    "Be patient.",
    "Watch and see what happens.",
];

// HTML elements
const popup = document.getElementById("message-popup");
const message = document.getElementById("message");
const closeBtn = document.getElementById("close-btn");

// Press Space to start grabbing
document.addEventListener("keydown", function(event) {
    if (event.code !== "Space" || !popup.hidden) return;
    event.preventDefault();
    if (grabbing || event.repeat) return;
    grabbing = true;

    // Save the original height
    let originalY = y;

    // Lower the claw
    claw.classList.add("grabbing");
    y += 10;
    moveClaw();

    // Reveal a random message
    setTimeout(function() {
        let index = Math.floor(Math.random() * messages.length);

        message.textContent = messages[index];
        popup.hidden = false;

    // Raise the claw after the message appears
    setTimeout(function() {
        y = originalY;
        moveClaw();

    // Finish the grabbing animation
    setTimeout(function() {
        grabbing = false;
        claw.classList.remove("grabbing");
    }, 650);

        }, 500);

    }, 800);
});

// Close and return
closeBtn.addEventListener("click", function() {
    popup.hidden = true;
});