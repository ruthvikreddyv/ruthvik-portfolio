"use client";

import { useEffect, useRef } from "react";

export function PointerTrail() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = root.current;
    if (!layer) return;
    const enabled = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sprites = Array.from(layer.children, el => el as HTMLElement);
    const positions = sprites.map(() => ({ x: 0, y: 0 }));
    let x = 0, y = 0, frame = 0, last = 0;

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      layer?.removeAttribute("data-show");
    }

    function draw(time: number) {
      const elapsed = last ? Math.min(50, time - last) : 16;
      last = time;
      let tx = x, ty = y, distance = 0;
      positions.forEach((point, i) => {
        const follow = 1 - Math.exp(-elapsed / (i ? 36 : 24));
        point.x += (tx - point.x) * follow;
        point.y += (ty - point.y) * follow;
        distance += Math.abs(tx - point.x) + Math.abs(ty - point.y);
        sprites[i].style.transform = "translate3d(" + point.x + "px," + point.y + "px,0)";
        tx = point.x;
        ty = point.y;
      });
      frame = distance > 0.25 ? requestAnimationFrame(draw) : 0;
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return hide();
      x = event.clientX;
      y = event.clientY;
      if (!layer?.hasAttribute("data-show")) {
        positions.forEach(point => { point.x = x; point.y = y; });
        layer?.setAttribute("data-show", "");
      }
      layer?.toggleAttribute("data-action", !!(event.target as Element)?.closest?.("a, button, summary, [role=button]"));
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(draw);
      }
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={root} aria-hidden="true" className="pointer-trail"><i /><i /><i /><i /><i /></div>;
}
