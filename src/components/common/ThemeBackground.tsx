"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

export function ThemeBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return <div className="fixed inset-0 bg-transparent z-0 pointer-events-none" />;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Particles
        id="tsparticles"
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: "bubble",
              },
            },
            modes: {
              bubble: {
                distance: 200,
                duration: 2,
                opacity: 0.8,
                size: 6,
              },
            },
          },
          particles: {
            color: {
              value: ["#c084fc", "#e0bbe4", "#a78bfa", "#f472b6"], // Magical purple & pink mix
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "out",
              },
              random: true,
              speed: 0.5,
              straight: false,
            },
            number: {
              density: {
                enable: true,
              },
              value: 100, // Lots of sparkles
            },
            opacity: {
              animation: {
                enable: true,
                speed: 1,
                sync: false,
              },
              value: { min: 0.1, max: 0.6 },
            },
            shape: {
              type: ["circle", "star"], // A mix of classic orbs and stars
            },
            size: {
              value: { min: 1, max: 3 },
            },
            shadow: {
              enable: true,
              blur: 5,
              color: "#fbbf24"
            }
          },
          detectRetina: true,
        }}
      />
    </div>
  );
}
