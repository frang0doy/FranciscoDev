"use client";

import { useEffect, useState, useRef } from "react";

interface PreloaderProps {
  onComplete?: () => void;
  duration?: number; // total ms approx
}

export default function Preloader({ onComplete, duration = 2800 }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // Segments: [targetValue, msPerStep, delayBefore]
    const segments: [number, number, number][] = [
      [30, 18, 900],
      [65, 22, 200],
      [85, 14, 100],
      [100, 8, 200],
    ];

    let current = 0;
    let cancelled = false;

    function animateToTarget(
      target: number,
      msPerStep: number,
      onDone: () => void
    ) {
      function step() {
        if (cancelled) return;
        current = Math.min(current + 1, target);
        setCount(current);

        if (current < target) {
          const t = setTimeout(step, msPerStep);
          timeoutsRef.current.push(t);
        } else {
          onDone();
        }
      }
      step();
    }

    function runSegment(idx: number) {
      if (cancelled || idx >= segments.length) return;
      const [target, speed, delay] = segments[idx];
      const t = setTimeout(() => {
        animateToTarget(target, speed, () => {
          if (idx === segments.length - 1) {
            // Finished — trigger exit
            const exitT = setTimeout(() => {
              if (!cancelled) setExiting(true);
            }, 420);
            timeoutsRef.current.push(exitT);
          } else {
            runSegment(idx + 1);
          }
        });
      }, delay);
      timeoutsRef.current.push(t);
    }

    // Small initial delay so headline animation plays first
    const startT = setTimeout(() => runSegment(0), 500);
    timeoutsRef.current.push(startT);

    return () => {
      cancelled = true;
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  // When exit animation ends, notify parent
  useEffect(() => {
    if (!exiting) return;
    const t = setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 900);
    return () => clearTimeout(t);
  }, [exiting, onComplete]);

  if (done) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

        .fg-preloader {
          position: fixed;
          inset: 0;
          background: #0a0a0a;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 40px 48px;
          z-index: 9999;
          will-change: transform, opacity;
          transition: opacity 0.85s cubic-bezier(0.76, 0, 0.24, 1),
                      transform 0.85s cubic-bezier(0.76, 0, 0.24, 1);
        }

        @media (max-width: 640px) {
          .fg-preloader { padding: 28px 24px; }
        }

        .fg-preloader.exiting {
          opacity: 0;
          transform: translateY(-64px);
          pointer-events: none;
        }

        /* Top bar */
        .fg-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          animation: fg-fadeIn 0.6s ease both;
          animation-delay: 0.15s;
        }

        .fg-logo {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: #ffffff;
          text-transform: uppercase;
        }

        .fg-tag {
          font-size: 11px;
          color: #555555;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-align: right;
          line-height: 1.8;
          animation: fg-fadeIn 0.6s ease both;
          animation-delay: 0.35s;
        }

        /* Hero headline */
        .fg-headline-wrap {
          position: absolute;
          bottom: 130px;
          left: 48px;
          right: 48px;
        }

        @media (max-width: 640px) {
          .fg-headline-wrap { bottom: 110px; left: 24px; right: 24px; }
        }

        .fg-headline {
          font-family: 'Bebas Neue', 'Arial Black', sans-serif;
          font-size: clamp(68px, 13vw, 148px);
          font-weight: 400;
          line-height: 0.9;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .fg-line {
          display: block;
          color: #ffffff;
          transform: translateY(110%);
          animation: fg-slideUp 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform;
        }

        .fg-line:nth-child(1) { animation-delay: 0.20s; }
        .fg-line:nth-child(2) { animation-delay: 0.36s; color: #2e2e2e; }
        .fg-line:nth-child(3) { animation-delay: 0.52s; }

        /* Bottom progress */
        .fg-bottom {
          display: flex;
          flex-direction: column;
          gap: 0;
          width: 100%;
        }

        .fg-divider {
          width: 100%;
          height: 1px;
          background: #1e1e1e;
          margin-bottom: 18px;
          animation: fg-fadeIn 0.4s ease both;
          animation-delay: 0.6s;
        }

        .fg-progress-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 14px;
          animation: fg-fadeIn 0.4s ease both;
          animation-delay: 0.8s;
        }

        .fg-label {
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #444444;
          padding-bottom: 4px;
        }

        .fg-counter {
          font-family: 'Bebas Neue', 'Arial Black', sans-serif;
          font-size: clamp(44px, 7vw, 76px);
          font-weight: 400;
          color: #ffffff;
          letter-spacing: -0.02em;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }

        .fg-counter-pct {
          font-size: 0.42em;
          font-weight: 400;
          color: #555555;
          margin-left: 2px;
        }

        .fg-bar-wrap {
          width: 100%;
          height: 1px;
          background: #222222;
          overflow: hidden;
          animation: fg-fadeIn 0.4s ease both;
          animation-delay: 0.85s;
        }

        .fg-bar-fill {
          height: 100%;
          background: #ffffff;
          transition: width 0.12s linear;
        }

        @keyframes fg-fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @keyframes fg-slideUp {
          from { transform: translateY(110%); }
          to   { transform: translateY(0%); }
        }
      `}</style>

      <div className={`fg-preloader${exiting ? " exiting" : ""}`} aria-label="Cargando portafolio">
        {/* Top */}
        <div className="fg-top">
          <span className="fg-logo">FG</span>
          <span className="fg-tag">
            Full Stack Dev<br />
            Buenos Aires, AR
          </span>
        </div>

        {/* Centered headline */}
        <div className="fg-headline-wrap">
          <div className="fg-headline" aria-hidden="true">
            <span className="fg-line">Francisco</span>
            <span className="fg-line">Godoy</span>
            <span className="fg-line">Dev.</span>
          </div>
        </div>

        {/* Bottom progress */}
        <div className="fg-bottom">
          <div className="fg-divider" />
          <div className="fg-progress-row">
            <span className="fg-label">Loading portfolio</span>
            <div className="fg-counter" aria-live="polite" aria-label={`${count}%`}>
              {count}<span className="fg-counter-pct">%</span>
            </div>
          </div>
          <div className="fg-bar-wrap">
            <div className="fg-bar-fill" style={{ width: `${count}%` }} />
          </div>
        </div>
      </div>
    </>
  );
}