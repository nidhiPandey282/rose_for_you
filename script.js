const text =
"Just like this rose 🌹, my love for you grows stronger every day.\n\n" +
"Happy Rose Day, my love ❤️";

let i = 0;

function openCard() {
  document.getElementById("overlay").style.display = "flex";
  typeText();
}

function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML +=
      text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
    i++;
    setTimeout(typeText, 50);
  }
}
