import { useEffect, useRef } from "react";

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationFrame;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const grid = 90;
      const shiftX = (mouseX - width / 2) * 0.008;
      const shiftY = (mouseY - height / 2) * 0.008;

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.035)";

      for (let x = -grid; x < width + grid; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x + shiftX, 0);
        ctx.lineTo(x + shiftX, height);
        ctx.stroke();
      }

      for (let y = -grid; y < height + grid; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y + shiftY);
        ctx.lineTo(width, y + shiftY);
        ctx.stroke();
      }

      const glow = ctx.createRadialGradient(
        mouseX,
        mouseY,
        0,
        mouseX,
        mouseY,
        420
      );

      glow.addColorStop(0, "rgba(255,255,255,0.045)");
      glow.addColorStop(1, "rgba(255,255,255,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="background-canvas" />
      <div className="background-noise" />
      <div className="background-vignette" />
    </>
  );
}