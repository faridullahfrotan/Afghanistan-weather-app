
import Particles from "@tsparticles/react";

export default function StarBackground() {
  return (
    <>
      {/* Deep space glow */}
      <div className="space-glow" />

      {/* Animated stars */}
      <Particles
        id="star-background"
        options={{
          fullScreen: {
            enable: true,
            zIndex: 1,
          },

          fpsLimit: 60,
          detectRetina: true,

          particles: {
            number: {
              value: 160,
              density: {
                enable: true,
                width: 900,
                height: 900,
              },
            },

            color: {
              value: ["#ffffff", "#c5ddff", "#8ebaff"],
            },

            shape: {
              type: "circle",
            },

            opacity: {
              value: { min: 0.15, max: 0.9 },
              animation: {
                enable: true,
                speed: 0.7,
                minimumValue: 0.1,
                sync: false,
              },
            },

            size: {
              value: { min: 0.5, max: 2.4 },
              animation: {
                enable: true,
                speed: 2,
                minimumValue: 0.3,
                sync: false,
              },
            },

            move: {
              enable: true,
              speed: { min: 0.1, max: 0.65 },
              direction: "none",
              random: true,
              straight: false,
              outModes: {
                default: "out",
              },
            },
          },

          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: "bubble",
              },
            },
            modes: {
              bubble: {
                distance: 120,
                size: 3,
                duration: 2,
                opacity: 1,
              },
            },
          },

          smooth: true,
        }}
      />

      {/* Shooting stars */}
      <div className="shooting-stars">
        <span className="shooting-star star-one" />
        <span className="shooting-star star-two" />
        <span className="shooting-star star-three" />
      </div>
    </>
  );
}
