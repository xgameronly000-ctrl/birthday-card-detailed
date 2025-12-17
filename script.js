const slides = document.querySelectorAll(".slide");
let currentSlide = 0;
const music = document.getElementById("bgMusic"); // 🎶 connect to audio

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");

  // 🎶 Play music only on the last slide
  if (index === slides.length - 1) {
    music.play();
  }
}

document.getElementById("nextBtn").addEventListener("click", () => {
  currentSlide = 1;
  showSlide(currentSlide);
});

document.getElementById("nextBtn2").addEventListener("click", () => {
  currentSlide = 2;
  showSlide(currentSlide);
});
