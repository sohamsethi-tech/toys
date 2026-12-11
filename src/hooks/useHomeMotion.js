import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHomeMotion(active) {
  useEffect(() => {
    if (!active) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      const video = document.querySelector(".video-stage img");
      if (video) {
        gsap.fromTo(
          video,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".video-stage",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      gsap.to(".brand-card", {
        y: (index) => (index % 2 === 0 ? -26 : 18),
        ease: "none",
        scrollTrigger: {
          trigger: ".brands",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(".insta-card", {
        y: (index) => (index % 2 === 0 ? 16 : -18),
        ease: "none",
        scrollTrigger: {
          trigger: ".community",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    });

    return () => ctx.revert();
  }, [active]);
}
