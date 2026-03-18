import { loadFull } from "tsparticles";
import Particles from "react-tsparticles";

function ParticleBackground() {

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: "#0b0b0b"
        },
        particles: {
          number: { value: 40 },
          color: { value: "#00ff9c" },
          links: {
            enable: true,
            color: "#00ff9c",
            opacity: 0.2
          },
          move: {
            enable: true,
            speed: 1
          },
          size: {
            value: 3
          }
        }
      }}
    />
  );
}

export default ParticleBackground;