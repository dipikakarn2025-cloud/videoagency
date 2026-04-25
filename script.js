const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  if (mobileMenu.style.display === "flex") {
    mobileMenu.style.display = "none";
  } else {
    mobileMenu.style.display = "flex";
  }
});


// work section

const cards = document.querySelectorAll(".video-card");

cards.forEach(card => {
  const video = card.querySelector("video");
  const button = card.querySelector(".watch-btn");

  // PLAY / PAUSE
  card.addEventListener("click", (e) => {

    // prevent button click from triggering play toggle
    if (e.target === button) return;

    // pause all others
    document.querySelectorAll("video").forEach(v => {
      if (v !== video) {
        v.pause();
        v.parentElement.classList.remove("playing");
      }
    });

    // toggle current
    if (video.paused) {
      video.play();
      card.classList.add("playing");
    } else {
      video.pause();
      card.classList.remove("playing");
    }
  });

  // OPEN YOUTUBE
  button.addEventListener("click", () => {
    const link = card.getAttribute("data-full");
    window.open(link, "_blank");
  });
});


// testimonial section for AUTO-SCROLL JS Start here 

const wrapper = document.querySelector(".testimonial-wrapper");
const track = document.querySelector(".testimonial-track");

// duplicate cards for infinite loop
track.innerHTML += track.innerHTML;

let speed = 0.5; // increase so you can SEE it first
let isPaused = false;

function autoScroll() {
  if (!isPaused) {
    wrapper.scrollLeft += speed;

    // reset when half reached
    if (wrapper.scrollLeft >= track.scrollWidth / 2) {
      wrapper.scrollLeft = 0;
    }
  }

  requestAnimationFrame(autoScroll);
}

// start scrolling AFTER page loads
window.addEventListener("load", () => {
  autoScroll();
});

// Pause on Hove

wrapper.addEventListener("mouseenter", () => {
  isPaused = true;
});

wrapper.addEventListener("mouseleave", () => {
  isPaused = false;
});


// pricing section start 

const cardsContainer = document.querySelector('.pricing-cards');

// Optional: smooth scroll (already handled by CSS in most browsers)
cardsContainer.style.scrollBehavior = "smooth";