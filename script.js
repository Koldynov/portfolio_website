const words = ["Web Developer", "Game Developer", "Programmer"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
  const typingElement = document.getElementById("typing");
  currentWord = words[i];

  if (!isDeleting) {
    typingElement.textContent = currentWord.substring(0, j + 1);
    j++;

    if (j === currentWord.length) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    typingElement.textContent = currentWord.substring(0, j - 1);
    j--;

    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  }

  setTimeout(type, isDeleting ? 80 : 120);
}

type();
