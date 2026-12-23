import React, { useState, useEffect, useRef } from 'react';
import { IconCode, IconCheck, IconTerminal } from './Icons';

export const SplashScreen = ({ onComplete }) => {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isMounted, setIsMounted] = useState(true);
  const canvasRef = useRef(null);

  const terminalSteps = [
    { text: 'Initializing Portfolio...', color: 'var(--sky-accent)' },
    { text: 'Loading React Components...', color: '#61dafb' },
    { text: 'Connecting Firebase...', color: '#ffca28' },
    { text: 'Compiling Experience...', color: 'var(--violet-accent)' },
    { text: 'Loading Projects...', color: 'var(--cyan-accent)' },
    { text: 'Ready...', color: 'var(--emerald-accent)', isReady: true },
  ];

  // Lock scroll during splash screen
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Step-by-step Terminal Execution Timer
  useEffect(() => {
    const stepInterval = 320; // Time per line in ms (~1.9s total for 6 lines)
    const fadeOutDelay = 2400; // Trigger fade out at 2.4s
    const completeDelay = 2850; // Total completion time

    // Line printing timer
    terminalSteps.forEach((step, idx) => {
      setTimeout(() => {
        setDisplayedLines((prev) => [...prev, step]);
        setProgress(((idx + 1) / terminalSteps.length) * 100);
      }, 200 + idx * stepInterval);
    });

    // Fade Out Trigger
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, fadeOutDelay);

    // Unmount Trigger
    const completeTimer = setTimeout(() => {
      setIsMounted(false);
      if (onComplete) onComplete();
    }, completeDelay);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Floating Canvas Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particleCount = prefersReducedMotion ? 10 : 35;

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? 'rgba(56, 189, 248, ' : 'rgba(139, 92, 246, ',
      alpha: Math.random() * 0.4 + 0.2,
      speedY: -(Math.random() * 0.7 + 0.3),
      speedX: (Math.random() - 0.5) * 0.4,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(56, 189, 248, 0.6)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Ramit Sahani Developer Terminal"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#07090e',
        opacity: isFading ? 0 : 1,
        transform: isFading ? 'scale(1.02)' : 'scale(1)',
        transition: 'opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1), transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: isFading ? 'none' : 'auto',
        overflow: 'hidden',
        padding: '20px',
      }}
    >
      {/* Dynamic Background Ambient Glow Aura */}
      <div className="terminal-splash-bg" />

      {/* Floating Canvas Particles */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Main Glassmorphic Terminal Window Container */}
      <div className="terminal-window">
        {/* Terminal Header Bar */}
        <div className="terminal-header">
          {/* Window Control Buttons */}
          <div className="terminal-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>

          {/* Terminal Title & Icon */}
          <div className="terminal-title">
            <IconTerminal size={14} style={{ color: 'var(--sky-accent)' }} />
            <span>ramit@portfolio:~ (zsh)</span>
          </div>

          {/* Status Indicator */}
          <div className="terminal-badge">
            <span className="terminal-badge-dot" />
            <span>BUILDING</span>
          </div>
        </div>

        {/* Developer Header Banner inside Window */}
        <div className="terminal-brand-banner">
          <div className="terminal-brand-icon">
            <IconCode size={20} />
          </div>
          <div>
            <div className="terminal-brand-name">
              Ramit <span style={{ color: 'var(--sky-accent)' }}>Sahani</span>
            </div>
            <div className="terminal-brand-sub">React Native Developer</div>
          </div>
        </div>

        {/* Terminal Console Output Area */}
        <div className="terminal-body">
          {displayedLines.map((step, idx) => (
            <div
              key={idx}
              className="terminal-line"
              style={{
                animation: 'terminalLineFade 0.25s ease-out forwards',
              }}
            >
              <span className="terminal-prompt">&gt;</span>
              <span style={{ color: step.color, fontWeight: step.isReady ? 700 : 500 }}>
                {step.text}
              </span>
              {step.isReady && (
                <span className="ready-badge">
                  <IconCheck size={12} />
                  <span>SUCCESS</span>
                </span>
              )}
            </div>
          ))}

          {/* Active Terminal Cursor */}
          <div className="terminal-cursor-line">
            <span className="terminal-prompt">&gt;</span>
            <span className="terminal-cursor" />
          </div>
        </div>

        {/* Terminal Footer with Loader & Progress Bar */}
        <div className="terminal-footer">
          <div className="terminal-progress-info">
            <span>STATUS: {progress >= 100 ? 'COMPLETE' : 'LOADING'}</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>{Math.round(progress)}%</span>
          </div>

          <div className="terminal-progress-track">
            <div
              className="terminal-progress-fill"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Embedded Terminal Styles & GPU Animations */}
      <style>{`
        .terminal-splash-bg {
          position: absolute;
          inset: -50%;
          background: radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.14) 0%, rgba(139, 92, 246, 0.08) 35%, rgba(7, 9, 14, 0.96) 70%);
          animation: splashGradientRotate 14s linear infinite;
          pointer-events: none;
        }

        @keyframes splashGradientRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .terminal-window {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 540px;
          background: rgba(10, 15, 26, 0.92);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(56, 189, 248, 0.35);
          border-radius: 18px;
          box-shadow: 0 0 60px rgba(56, 189, 248, 0.22), 0 25px 50px rgba(0, 0, 0, 0.75);
          overflow: hidden;
          animation: terminalWindowAppear 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }

        @keyframes terminalWindowAppear {
          0% {
            opacity: 0;
            transform: scale(0.92) translateY(24px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .terminal-header {
          background: rgba(15, 23, 42, 0.95);
          padding: 12px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .terminal-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          display: inline-block;
        }
        .dot-red { background: #ff5f56; box-shadow: 0 0 6px rgba(255, 95, 86, 0.5); }
        .dot-yellow { background: #ffbd2e; box-shadow: 0 0 6px rgba(255, 189, 46, 0.5); }
        .dot-green { background: #27c93f; box-shadow: 0 0 6px rgba(39, 201, 63, 0.5); }

        .terminal-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-secondary);
          letter-spacing: 0.03em;
        }

        .terminal-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--sky-accent);
          background: rgba(56, 189, 248, 0.1);
          padding: 3px 8px;
          border-radius: 9999px;
          border: 1px solid rgba(56, 189, 248, 0.25);
        }

        .terminal-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--sky-accent);
          box-shadow: 0 0 8px var(--sky-accent);
          animation: terminalPulse 1.2s infinite alternate;
        }

        @keyframes terminalPulse {
          0% { opacity: 0.4; }
          100% { opacity: 1; }
        }

        .terminal-brand-banner {
          padding: 16px 22px 12px 22px;
          display: flex;
          align-items: center;
          gap: 14px;
          border-bottom: 1px dashed rgba(255, 255, 255, 0.08);
          background: rgba(15, 23, 42, 0.4);
        }

        .terminal-brand-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(139, 92, 246, 0.2));
          border: 1px solid rgba(56, 189, 248, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--sky-accent);
          box-shadow: 0 0 15px rgba(56, 189, 248, 0.2);
        }

        .terminal-brand-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.2rem;
          line-height: 1.1;
          color: var(--text-primary);
        }

        .terminal-brand-sub {
          font-family: var(--font-mono);
          font-size: 0.725rem;
          color: var(--text-muted);
        }

        .terminal-body {
          padding: 20px 22px;
          min-height: 210px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: clamp(0.825rem, 2vw, 0.925rem);
          line-height: 1.5;
        }

        .terminal-line {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        @keyframes terminalLineFade {
          0% { opacity: 0; transform: translateX(-6px); }
          100% { opacity: 1; transform: translateX(0); }
        }

        .terminal-prompt {
          color: var(--sky-accent);
          font-weight: 700;
          user-select: none;
        }

        .ready-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: var(--emerald-accent);
          padding: 2px 8px;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.3);
          animation: readyPulse 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes readyPulse {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .terminal-cursor-line {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 2px;
        }

        .terminal-cursor {
          display: inline-block;
          width: 8px;
          height: 16px;
          background: var(--sky-accent);
          box-shadow: 0 0 8px var(--sky-accent);
          animation: terminalBlink 0.7s infinite;
        }

        @keyframes terminalBlink {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }

        .terminal-footer {
          padding: 14px 22px 18px 22px;
          background: rgba(15, 23, 42, 0.6);
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .terminal-progress-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.7rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-weight: 600;
          letter-spacing: 0.05em;
        }

        .terminal-progress-track {
          width: 100%;
          height: 5px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 9999px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .terminal-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--sky-accent) 0%, var(--cyan-accent) 50%, var(--emerald-accent) 100%);
          border-radius: 9999px;
          box-shadow: 0 0 12px rgba(56, 189, 248, 0.8);
          transition: width 0.25s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .terminal-splash-bg,
          .terminal-window,
          .terminal-line,
          .ready-badge {
            animation: none !important;
          }
          .terminal-window {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
};
