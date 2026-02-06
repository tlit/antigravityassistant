import { useRef, useEffect } from 'react';

type State = 'idle' | 'listening' | 'thinking' | 'speaking';

interface Particle {
    x: number;
    y: number;
    angle: number;
    radius: number;
    speed: number;
    life: number;
}

export function VoiceVisualizer({ state }: { state: State }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        let frame = 0;

        const createParticle = (w: number, h: number) => {
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                angle: Math.random() * Math.PI * 2,
                radius: Math.random() * 100 + 50, // Distance from center
                speed: Math.random() * 0.02 + 0.005,
                life: Math.random()
            };
        };

        const draw = () => {
            frame++;
            const w = canvas.width;
            const h = canvas.height;
            const cx = w / 2;
            const cy = h / 2;

            // Trail effect
            ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
            ctx.fillRect(0, 0, w, h);

            // State-based configurations
            let particleCount = 200;
            let globalSpeed = 1;
            let turbulence = 0;
            let colorMult = 255;

            switch (state) {
                case 'idle':
                    globalSpeed = 0.5;
                    break;
                case 'listening':
                    globalSpeed = 2.0;
                    turbulence = 2;
                    particleCount = 400;
                    break;
                case 'thinking':
                    globalSpeed = 0.2;
                    turbulence = 5; // Jittery
                    colorMult = 200;
                    break;
                case 'speaking':
                    globalSpeed = 1.5;
                    // Pulse radius
                    break;
            }

            // Maintain particle count
            while (particles.current.length < particleCount) {
                particles.current.push(createParticle(w, h));
            }
            if (particles.current.length > particleCount) {
                particles.current.splice(0, particles.current.length - particleCount);
            }

            ctx.fillStyle = 'white';

            particles.current.forEach((p, i) => {
                // Update
                p.angle += p.speed * globalSpeed;
                p.life -= 0.005;

                if (state === 'speaking') {
                    p.radius = 100 + Math.sin(frame * 0.1) * 20 + Math.random() * 10;
                }

                if (p.life <= 0) {
                    particles.current[i] = createParticle(w, h);
                }

                // Fractal/Spiral Motion
                // x = cx + cos(angle) * radius
                // y = cy + sin(angle) * radius

                const entropyX = (Math.random() - 0.5) * turbulence;
                const entropyY = (Math.random() - 0.5) * turbulence;

                const x = cx + Math.cos(p.angle) * p.radius + entropyX;
                const y = cy + Math.sin(p.angle) * p.radius + entropyY;

                const size = p.life * 2;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();

                // Connect close particles (Fractal web)
                /* Expensive for high particle count, maybe optional
                particles.current.forEach(other => {
                     const dx = x - (cx + Math.cos(other.angle) * other.radius);
                     const dy = y - (cy + Math.sin(other.angle) * other.radius);
                     const dist = Math.sqrt(dx*dx + dy*dy);
                     if (dist < 20) {
                         ctx.strokeStyle = `rgba(255,255,255,${0.1 * p.life})`;
                         ctx.beginPath();
                         ctx.moveTo(x, y);
                         ctx.lineTo(cx + Math.cos(other.angle) * other.radius, cy + Math.sin(other.angle) * other.radius);
                         ctx.stroke();
                     }
                })
                */
            });

            animationId = requestAnimationFrame(draw);
        };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resize);
        resize();
        draw();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId);
        };
    }, [state]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 bg-black"
        />
    );
}
