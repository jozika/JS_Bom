// Hämta alla knappar
const buttons = document.querySelectorAll(".itembut");

// Skapa element som vi kan manipulera
let header = document.createElement("h1");
header.textContent = "Welcome to My Page!";
header.style.textAlign = "center";
header.style.display = "none"; // dold från början

let image = document.createElement("img");
image.src = "https://picsum.photos/300";
image.alt = "Random picture";
image.style.display = "block";
image.style.margin = "20px auto";
image.style.borderRadius = "10px";

document.body.prepend(header);
document.body.appendChild(image);

// Funktioner för varje knapp
function changeBackground() {
  document.body.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 80%)`;
}

function hidePic() {
  image.style.display = "none";
}

function showPic() {
  image.style.display = "block";
}

function changePic() {
  image.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 1000)}`;
}

function showHeader() {
  header.style.display = "block";
}

function removeHeader() {
  header.remove();
}

function createHeader() {
  if (!document.querySelector("h1")) {
    document.body.prepend(header);
    header.style.display = "block";
  }
}

function goodVibes() {
  alert(" Keep smiling and stay positive!");
}

function showTime() {
  const time = new Date().toLocaleTimeString();
  alert(` Current time: ${time}`);
}

// Koppla knappar till funktioner i ordning
buttons[0].addEventListener("click", changeBackground); // Change Bg
buttons[1].addEventListener("click", hidePic);          // Hide Pic
buttons[2].addEventListener("click", createHeader);     // Header

buttons[3].addEventListener("click", changePic);        // Change Pic
buttons[4].addEventListener("click", goodVibes);        // Good Vibes
buttons[5].addEventListener("click", removeHeader);     // Remove Header

buttons[6].addEventListener("click", showTime);         // Time
buttons[7].addEventListener("click", showPic);          // Show Pic
buttons[8].addEventListener("click", showHeader);       // Show Header




