"use strict";

const prevBtn = document.getElementById("prev");
const label = document.getElementById("label");
const nextBtn = document.getElementById("next");

const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
const slide3 = document.getElementById("slide3");
const slide4 = document.getElementById("slide4");

let slideNumber = 1;

function showSlide1() {
  slide1.classList.remove("hidden");
  slide2.classList.add("hidden");
  slide3.classList.add("hidden");
  slide4.classList.add("hidden");
  label.textContent = "Denim";
}

function showSlide2() {
  slide2.classList.remove("hidden");
  slide1.classList.add("hidden");
  slide3.classList.add("hidden");
  slide4.classList.add("hidden");
  label.textContent = "Dust";
}

function showSlide3() {
  slide3.classList.remove("hidden");
  slide2.classList.add("hidden");
  slide1.classList.add("hidden");
  slide4.classList.add("hidden");
  label.textContent = "sparkle";
}

function showSlide4() {
  slide4.classList.remove("hidden");
  slide2.classList.add("hidden");
  slide3.classList.add("hidden");
  slide1.classList.add("hidden");
  label.textContent = "Street";
}

function render() {
  if (slideNumber === 1) {
    showSlide1();
  } else if (slideNumber === 2) {
    showSlide2();
  } else if (slideNumber === 3) {
    showSlide3();
  } else {
    showSlide4();
  }
}

prevBtn.addEventListener("click", () => {
  slideNumber = slideNumber - 1;
  // or slideNumber--
  if (slideNumber < 1) {
    slideNumber = 4;
  }
  render();
});

nextBtn.addEventListener("click", () => {
  slideNumber = slideNumber + 1;
  // or slideNumber++
  if (slideNumber > 4) {
    slideNumber = 1;
  }
  render();
});

render();
