const scrollContainer = document.querySelector("[data-scroll-container]");
const locoScroll = new LocomotiveScroll({
  el: scrollContainer,
  smooth: true,
});

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.scrollerProxy(scrollContainer, {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };
  },
  pinType: scrollContainer.style.transform ? "transform" : "fixed",
});

ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();

// Loader
gsap.to("#loader", {
  duration: 1,
  y: "-100vh",
  ease: "slow(0.7,0.7,false)",
});

// Responsive Animations
ScrollTrigger.matchMedia({
  // Desktop (full animations)
  "(min-width: 1024px)": function () {
    gsap.from(".name h1, .name .role", {
      delay: 0.9,
      opacity: 0,
      y: 20,
      stagger: 0.5,
      duration: 1,
    });
    gsap.from(".code-block", {
      opacity: 0,
      y: 10,
      delay: 1,
      duration: 2,
      ease: "sine.out",
      stagger: 0.1,
    });
    gsap.from(".code-block p", {
      opacity: 0,
      duration: 2,
      delay: 1.25,
      ease: "sine.out",
      stagger: 0.3,
    });

    gsap.from(".project", {
      opacity: 0,
      y: 50,
      stagger: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: "#trig",
        scroller: scrollContainer,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    gsap.from(".about .tech h1, .about .education h1, .about .tech h3", {
      opacity: 0,
      x: -10,
      stagger: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: ".about .tech",
        scroller: scrollContainer,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    gsap.from(".about .location h1", {
      opacity: 0,
      x: 10,
      duration: 1,
      scrollTrigger: {
        trigger: ".about .tech h3",
        scroller: scrollContainer,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    gsap.from(".about .tech p, .about .location p, .about .education p", {
      opacity: 0,
      stagger: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: ".about .tech h3",
        scroller: scrollContainer,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    gsap.from(".contact h1", {
      opacity: 0,
      duration: 1,
      y: -10,
      scrollTrigger: {
        trigger: ".contact",
        scroller: scrollContainer,
        start: "top 95%",
        end: "bottom 10%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(".socials a", {
      opacity: 0,
      duration: 0.5,
      stagger: 0.25,
      scrollTrigger: {
        trigger: ".socials",
        scroller: scrollContainer,
        start: "top 95%",
        end: "bottom 10%",
        toggleActions: "play none none reverse",
      },
    });
  },

  // Mobile & Tablet (simplified animations)
  "(max-width: 1023px)": function () {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.scrollerProxy(scrollContainer, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, 0, 0)
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: scrollContainer.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();

    gsap.from(".name h1, .name .role", {
      delay: 0.8,
      opacity: 0,
      y: 20,
      stagger: 0.3,
      duration: 1,
    });

    gsap.from(".code-block", {
      opacity: 0,
      y: 10,
      delay: 1,
      duration: 2,
      ease: "sine.out",
      stagger: 0.1,
    });
    gsap.from(".code-block p", {
      opacity: 0,
      duration: 2,
      delay: 1.25,
      ease: "sine.out",
      stagger: 0.3,
    });

    gsap.from(".project", {
      opacity: 0,
      y: 30,
      stagger: 0.4,
      duration: 1,
      scrollTrigger: {
        trigger: "#trig",
        scroller: scrollContainer,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(".about h1, .about h3, .about p", {
      opacity: 0,
      y: 30,
      stagger: 0.2,
      duration: 1,
      scrollTrigger: {
        trigger: ".about",
        scroller: scrollContainer,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(".contact h1", {
      opacity: 0,
      duration: 1,
      y: 20,
      scrollTrigger: {
        trigger: ".contact",
        scroller: scrollContainer,
        start: "top 95%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(".socials a", {
      opacity: 0,
      duration: 0.5,
      stagger: 0.25,
      scrollTrigger: {
        trigger: ".socials",
        scroller: scrollContainer,
        start: "top 95%",
        toggleActions: "play none none reverse",
      },
    });
  },
});
