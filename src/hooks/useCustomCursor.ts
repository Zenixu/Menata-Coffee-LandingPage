import { useEffect, useRef } from "react";

export function useCustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const follower = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if ("ontouchstart" in window) return;

    const cursor = cursorRef.current;
    const followerEl = followerRef.current;
    if (!cursor || !followerEl) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const onEnterLink = () => {
      cursor.classList.add("cursor-hover");
      followerEl.classList.add("follower-hover");
    };

    const onLeaveLink = () => {
      cursor.classList.remove("cursor-hover");
      followerEl.classList.remove("follower-hover");
    };

    document.addEventListener("mousemove", onMove);

    const links = document.querySelectorAll("a, button, [data-cursor-hover]");
    links.forEach((el) => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    let animFrame: number;
    function animateFollower() {
      const speed = 0.12;
      follower.current.x += (mouse.current.x - follower.current.x) * speed;
      follower.current.y += (mouse.current.y - follower.current.y) * speed;
      if (followerEl) {
        followerEl.style.left = `${follower.current.x}px`;
        followerEl.style.top = `${follower.current.y}px`;
      }
      animFrame = requestAnimationFrame(animateFollower);
    }

    animFrame = requestAnimationFrame(animateFollower);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return { cursorRef, followerRef };
}
