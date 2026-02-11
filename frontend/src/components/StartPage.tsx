import { useEffect, useRef, useState } from 'react';
import { Sparkles, Zap } from 'lucide-react';

interface StartPageProps {
  onEnter: () => void;
}

export function StartPage({ onEnter }: StartPageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Cosmic particles for the start page
    class CosmicParticle {
      x: number;
      y: number;
      z: number;
      size: number;
      speedZ: number;
      color: string;

      constructor() {
        this.x = (Math.random() - 0.5) * canvas!.width * 2;
        this.y = (Math.random() - 0.5) * canvas!.height * 2;
        this.z = Math.random() * 1000;
        this.size = Math.random() * 2 + 1;
        this.speedZ = Math.random() * 3 + 2;

        const colors = [
          '147, 51, 234',   // purple
          '59, 130, 246',   // blue
          '236, 72, 153',   // pink
          '34, 211, 238',   // cyan
          '168, 85, 247',   // violet
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update(speed: number) {
        this.z -= this.speedZ * speed;

        if (this.z <= 0) {
          this.z = 1000;
          this.x = (Math.random() - 0.5) * canvas!.width * 2;
          this.y = (Math.random() - 0.5) * canvas!.height * 2;
        }
      }

      draw() {
        if (!ctx) return;

        const x = (this.x / this.z) * 400 + canvas!.width / 2;
        const y = (this.y / this.z) * 400 + canvas!.height / 2;

        if (
          x < -50 || x > canvas!.width + 50 ||
          y < -50 || y > canvas!.height + 50
        ) {
          return;
        }

        const size = (1 - this.z / 1000) * this.size * 8;

        // Draw particle with glow (no trails)
        ctx.shadowBlur = 20;
        ctx.shadowColor = `rgba(${this.color}, 0.8)`;
        ctx.fillStyle = `rgba(${this.color}, ${1 - this.z / 1000})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      }
    }

    const particles: CosmicParticle[] = [];
    for (let i = 0; i < 200; i++) {
      particles.push(new CosmicParticle());
    }

    let animationSpeed = 1;
    let targetSpeed = 1;

    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationSpeed += (targetSpeed - animationSpeed) * 0.05;

      particles.forEach((particle) => {
        particle.update(animationSpeed);
        particle.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    // Show button after initial animation
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 1000);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(buttonTimer);
    };
  }, []);

  const handleEnter = () => {
    setIsAnimating(true);

    // Trigger portal animation
    setTimeout(() => {
      onEnter();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-black">
      {/* Cosmic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950" />

      {/* Starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Portal animation overlay */}
      {isAnimating && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm transition-all duration-500">
          <div className="portal-animation">
            <div className="portal-ring portal-ring-1" />
            <div className="portal-ring portal-ring-2" />
            <div className="portal-ring portal-ring-3" />
            <div className="portal-ring portal-ring-4" />
            <div className="portal-core" />
          </div>
        </div>
      )}

      {/* Content overlay */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        {/* Logo/Title */}
        <div className="text-center mb-16 animate-fadeIn">
          <div className="flex items-center justify-center mb-8">
            <Sparkles className="w-20 h-20 text-purple-400 animate-pulse" />
          </div>

          <h1 className="text-9xl font-black mb-6 text-gradient-animate tracking-tight drop-shadow-2xl">
            AURA
          </h1>

          <div className="space-y-2">
            <p className="text-2xl text-white/90 font-medium tracking-wide">
              Your AI-Powered Personal Assistant
            </p>
            <p className="text-sm text-gray-500 tracking-widest uppercase">
              Welcome to the future of productivity
            </p>
          </div>
        </div>

        {/* Enter button */}
        {showButton && (
          <button
            onClick={handleEnter}
            disabled={isAnimating}
            className="group relative overflow-hidden px-14 py-5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl
                       text-white font-bold text-lg tracking-wider
                       transform transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/60
                       animate-fadeIn animation-delay-2000
                       disabled:opacity-50 disabled:cursor-not-allowed
                       border border-white/10 backdrop-blur-sm"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              ENTER THE AURA
              <Zap className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300" />
            </span>

            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Pulsing ring */}
            <div className="absolute inset-0 rounded-2xl bg-purple-500/30 group-hover:animate-ping" />
          </button>
        )}

      </div>

      {/* Ambient light effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse-slow animation-delay-4000" />
      </div>
    </div>
  );
}
