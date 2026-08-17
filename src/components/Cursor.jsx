import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const mobile = window.innerWidth <= 768;

    if (reduced || mobile) {
      setDisabled(true);
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let frame;

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      frame = requestAnimationFrame(animate);
    };

    const enter = (event) => {
      const target = event.target.closest("[data-cursor]");

      if (!target || !ringRef.current) return;

      ringRef.current.classList.add("cursor-hover");

      const text = target.getAttribute("data-cursor");

      ringRef.current.innerHTML = text
        ? `<span>${text}</span>`
        : "";
    };

    const leave = (event) => {
      const target = event.target.closest("[data-cursor]");

      if (!target || !ringRef.current) return;

      ringRef.current.classList.remove("cursor-hover");
      ringRef.current.innerHTML = "";
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", enter);
    document.addEventListener("mouseout", leave);

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", enter);
      document.removeEventListener("mouseout", leave);
    };
  }, []);

  if (disabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}