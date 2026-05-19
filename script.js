// TYPING EFFECT

const typingText = document.getElementById("typing");

const words = [
  "MCA Student",
  "Web Developer",
  "PHP Learner",
  "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

  const currentWord = words[wordIndex];

  if(!isDeleting){

    typingText.textContent =
      currentWord.substring(0,charIndex + 1);

    charIndex++;

    if(charIndex === currentWord.length){

      isDeleting = true;

      setTimeout(typeEffect,1000);

      return;
    }

  }else{

    typingText.textContent =
      currentWord.substring(0,charIndex - 1);

    charIndex--;

    if(charIndex === 0){

      isDeleting = false;

      wordIndex++;

      if(wordIndex === words.length){
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect,120);
}

typeEffect();

// DARK/LIGHT MODE

const themeToggle =
  document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    themeToggle.textContent = "☀️";
  }else{
    themeToggle.textContent = "🌙";
  }
});

// SCROLL REVEAL

const hiddenElements =
  document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {

  hiddenElements.forEach(el => {

    const position =
      el.getBoundingClientRect().top;

    const screenPosition =
      window.innerHeight / 1.3;

    if(position < screenPosition){
      el.classList.add("show");
    }
  });
});

// NAVBAR SHADOW

window.addEventListener("scroll", () => {

  const nav = document.querySelector("nav");

  nav.classList.toggle(
    "sticky",
    window.scrollY > 0
  );
});