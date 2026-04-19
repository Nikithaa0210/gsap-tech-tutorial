// GSAP SETUP
gsap.registerPlugin(ScrollTrigger);

// HERO / PAGE LOAD ANIMATION
const tl = gsap.timeline();

tl.from(".nav", {
  y: -50,
  opacity: 0,
  duration: 1
})
.from(".title", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
})
.from(".subtitle span", {
  y: 20,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8
})
.from(".btn", {
  y: 30,
  opacity: 0,
  scale: 0.8,
  duration: 0.8,
  ease: "power3.out"
});

// FEATURE CARDS (SCROLL + STAGGER)
gsap.from(".card", {
  scrollTrigger: {
    trigger: ".features",
    start: "top 85%",
    end: "top 30%",
    scrub: true
  },
  opacity: 0,
  y: 100,
  rotation: 10,
  duration: 1,
  stagger: 0.3,
  ease: "power2.out"
});

// SHORTHAND TRANSFORM DEMO 

//Heading Animation
gsap.from(".demo h2", {
  scrollTrigger: {
    trigger: ".demo",
    start: "top 80%",
    toggleActions: "play reverse play reverse"
  },
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  ease: "power2.out"
});

// Box Animation
gsap.from(".box", {
  scrollTrigger: {
    trigger: ".demo",
    start: "top 70%",
    toggleActions: "play reverse play reverse"
  },
  x: -150,
  y: 50,
  scale: 0.8,
  rotation: -45,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
onComplete: () => {
  gsap.to(".box", {
    y: "-=10",
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}
});

// SCROLLTRIGGER CODE CARD

//Title Animation
gsap.from(".code-title", {
  scrollTrigger: {
    trigger: ".code-demo",
    start: "top 80%",
    toggleActions: "play reverse play reverse"
  },
  y: 40,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

// Card Animation
gsap.from(".code-card", {
  scrollTrigger: {
    trigger: ".code-demo",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  x: 180,
  rotation: 12,
  scale: 0.8,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out",
  onComplete: () => {
    gsap.to(".code-card", {
      y: "-=8",
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }
}); 

// Hover Animation for Cards (Interactive)
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, { scale: 1.1, duration: 0.3 });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, { scale: 1, duration: 0.3 });
  });
});

// THEME ELEMENT (SCROLL INDICATOR)

// Text Changes Based on Scroll
ScrollTrigger.create({
  trigger: "body",
  start: "top top",
  end: "bottom bottom",
  scrub: true,
  onUpdate: self => {
    const progress = self.progress;
    const theme = document.querySelector(".theme");

    if (progress < 0.25) {
      theme.textContent = "GSAP";
    } else if (progress < 0.5) {
      theme.textContent = "UI";
    } else if (progress < 0.75) {
      theme.textContent = "x y";
    } else {
      theme.textContent = "</>";
    }
  }
});

// Zig-Zag Movement
const circlePath = gsap.timeline({
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});

circlePath
.to(".theme", { y: 40,  x: -10,  rotation: 30 })
.to(".theme", { y: 100, x: -120, rotation: 70 })
.to(".theme", { y: 180, x: -20,  rotation: 110 })
.to(".theme", { y: 260, x: -170, rotation: 150 })
.to(".theme", { y: 340, x: -40,  rotation: 190 })
.to(".theme", { y: 430, x: -180, rotation: 230 })
.to(".theme", { y: 520, x: -60,  rotation: 270 })
.to(".theme", { y: 610, x: -150, rotation: 310 })
.to(".theme", { y: 700, x: -80,  rotation: 360 });