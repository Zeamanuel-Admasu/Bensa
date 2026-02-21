import { useEffect, useRef, useState } from "react";
import "../../styles/heroCoffeeScene.css";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function makeBean() {
  return {
    id: `${Date.now()}-${Math.random()}`,
    x: rand(10, 62),
    size: rand(14, 28),
    drift: rand(-18, 18),
    rot: rand(-140, 140),
    duration: rand(1.2, 2.1),
    startY: rand(2, 8),
    landY: rand(34, 43),
  };
}

export default function HeroCoffeeScene() {
  const [falling, setFalling] = useState([]);
  const [landed, setLanded] = useState([]);
  const [isActive, setIsActive] = useState(false);

  const timerRef = useRef(null);
  const sceneRef = useRef(null);

  // ✅ track previous active state (TOP LEVEL)
  const wasActiveRef = useRef(false);

  // 1) Activate only when the scene is in the viewport
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsActive(entry.isIntersecting),
      { root: null, threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 2) Pause when tab is hidden
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "hidden") setIsActive(false);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // ✅ reset when leaving view
  useEffect(() => {
    if (!isActive && wasActiveRef.current) {
      setFalling([]);
      setLanded([]);
    }
    wasActiveRef.current = isActive;
  }, [isActive]);

  // 3) Spawn beans only when active
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (!isActive) return;

    timerRef.current = setInterval(() => {
      setFalling((prev) => {
        const next = [...prev, makeBean()];
        return next.length > 70 ? next.slice(next.length - 70) : next;
      });
    }, 120);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [isActive]);

  const handleFallDone = (bean) => {
    setFalling((prev) => prev.filter((b) => b.id !== bean.id));
    setLanded((prev) => {
      const next = [...prev, bean];
      return next.length > 160 ? next.slice(next.length - 160) : next;
    });
  };

  return (
    <div
      ref={sceneRef}
      className={`coffeeScene ${isActive ? "" : "coffeeScene--paused"}`}
      aria-hidden="true"
    >
      <img className="coffeeScene__table" src="/table.png" alt="" />

      {landed.map((b) => (
        <div
          key={`l-${b.id}`}
          className="coffeeScene__landed"
          style={{
            left: `${b.x}%`,
            top: `${b.landY}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            transform: `translateX(-50%) rotate(${b.rot * 0.25}deg)`,
          }}
        >
          <img className="coffeeScene__img" src="/bean.png" alt="" />
        </div>
      ))}

      {falling.map((b) => (
        <div
          key={`f-${b.id}`}
          className="coffeeScene__particle coffeeScene__particle--bean"
          style={{
            left: `${b.x}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: `${b.duration}s`,
            "--drift": `${b.drift}px`,
            "--rot": `${b.rot}deg`,
            "--startY": `${b.startY}%`,
            "--landY": `${b.landY}%`,
          }}
          onAnimationEnd={() => handleFallDone(b)}
        >
          <img className="coffeeScene__img" src="/bean.png" alt="" />
        </div>
      ))}
    </div>
  );
}
