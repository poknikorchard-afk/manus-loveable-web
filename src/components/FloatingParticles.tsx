import { useEffect, useState } from "react";

const FloatingParticles = ({ count = 20 }: { count?: number }) => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      duration: `${10 + Math.random() * 20}s`,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      opacity: 0.1 + Math.random() * 0.5,
      delay: `${-Math.random() * 20}s`,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className="gt-particles-bg">
      {particles.map((p) => (
        <div
          key={p.id}
          className="gt-particle"
          style={{
            "--duration": p.duration,
            "--top": p.top,
            "--left": p.left,
            "--opacity": p.opacity,
            animationDelay: p.delay,
          } as any}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
