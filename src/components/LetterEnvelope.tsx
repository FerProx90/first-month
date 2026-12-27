import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./LetterEnvelope.css";

export interface LetterEnvelopeProps {
  greeting?: string;
  paragraphs?: string[];
  signature?: string;
  date?: string;
  onCloseComplete?: () => void;
}

export function LetterEnvelope({
  greeting = "Para ti,",
  paragraphs = [
    "Aquí puedes escribir tu mensaje especial. Cuando abras el sobre, desaparecerá suavemente para que puedas leer esta hoja con comodidad.",
  ],
  signature = "Con cariño",
  date,
  onCloseComplete,
}: LetterEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const sceneRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<SVGSVGElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const envelopeParts = [
        backRef.current,
        frontRef.current,
        flapRef.current,
      ];

      gsap.set(flapRef.current, {
        transformOrigin: "top center",
        rotateX: 0,
        zIndex: 5,
      });
      gsap.set(sheetRef.current, {
        y: 0,
        zIndex: 3,
      });
      gsap.set(contentRef.current, {
        autoAlpha: 0,
        y: 12,
      });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.inOut" },
      });

      // 1. Abrir la solapa superior en 3D
      tl.to(flapRef.current, {
        rotateX: 180,
        duration: 0.55,
      })
        // A mitad del giro, pasar la solapa detrás de la hoja
        .set(flapRef.current, { zIndex: 1 }, 0.27)
        // Ocultar el texto guía
        .to(
          hintRef.current,
          {
            autoAlpha: 0,
            y: 8,
            duration: 0.3,
            ease: "power2.out",
          },
          0.1,
        )
        // 2. La hoja asoma suavemente desde dentro del bolsillo del sobre
        .to(
          sheetRef.current,
          {
            y: -58,
            duration: 0.5,
            ease: "power3.out",
          },
          0.38,
        )
        // 3. El sobre completo se desplaza hacia la derecha con fade out
        .to(
          envelopeParts,
          {
            x: 140,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power2.inOut",
          },
          0.82,
        )
        // 4. La hoja queda al frente y se expande centrada para lectura cómoda en mobile
        .set(sheetRef.current, { zIndex: 10 }, 0.9)
        .to(
          sheetRef.current,
          {
            y: 0,
            width: () => Math.min(window.innerWidth * 0.9, 380),
            height: () => Math.min(window.innerHeight * 0.74, 520),
            boxShadow:
              "0 24px 52px rgba(10, 22, 14, 0.42), 0 6px 18px rgba(10, 22, 14, 0.24)",
            duration: 0.65,
            ease: "power3.out",
          },
          0.9,
        )
        // 5. Mostrar el contenido de lectura
        .to(
          contentRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          1.22,
        );

      timelineRef.current = tl;
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    timelineRef.current?.play();
  };

  const handleClose = () => {
    if (!isOpen) return;
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }

    if (onCloseComplete) {
      gsap.to(sheetRef.current, {
        y: 28,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
          setIsOpen(false);
          onCloseComplete();
        },
      });
      return;
    }

    setIsOpen(false);
    timelineRef.current?.reverse();
  };

  return (
    <section
      ref={sceneRef}
      className="letter-scene"
      aria-label="Carta interactiva"
    >
      <div className={`letter-stage ${isOpen ? "is-open" : ""}`}>
        {/* Área clickeable del sobre cuando está cerrado */}
        {!isOpen && (
          <button
            type="button"
            className="envelope-hitbox"
            onClick={handleOpen}
            aria-label="Abrir la carta"
          />
        )}

        {/* Interior trasero del sobre */}
        <div ref={backRef} className="envelope-back" aria-hidden="true" />

        {/* Hoja blanca de lectura */}
        <article ref={sheetRef} className="letter-sheet" aria-hidden={!isOpen}>
          <div ref={contentRef} className="letter-sheet-content">
            {date && <p className="letter-date">{date}</p>}
            <h1 className="letter-greeting">{greeting}</h1>
            <div className="letter-body">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
            <p className="letter-signature">{signature}</p>

            <button
              type="button"
              className="letter-close-btn"
              onClick={handleClose}
            >
              Continuar
            </button>
          </div>
        </article>

        {/* Bolsillo frontal SVG con pliegues mate y pico inferior redondeado */}
        <svg
          ref={frontRef}
          className="envelope-front"
          viewBox="0 0 380 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="flap-left-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f2b6b4" />
              <stop offset="100%" stopColor="#e79d9b" />
            </linearGradient>
            <linearGradient
              id="flap-right-grad"
              x1="100%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#e79d9b" />
              <stop offset="100%" stopColor="#dc8e8c" />
            </linearGradient>
            <linearGradient
              id="flap-bottom-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#eea9a7" />
              <stop offset="100%" stopColor="#e39694" />
            </linearGradient>
            <filter
              id="fold-shadow"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feDropShadow
                dx="0"
                dy="-2"
                stdDeviation="3"
                floodColor="#8f4f4d"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          <path d="M 0,0 L 190,144 L 0,260 Z" fill="url(#flap-left-grad)" />
          <path
            d="M 380,0 L 190,144 L 380,260 Z"
            fill="url(#flap-right-grad)"
          />
          <path
            d="M 0,260 L 164,130 Q 190,110 216,130 L 380,260 Z"
            fill="url(#flap-bottom-grad)"
            filter="url(#fold-shadow)"
          />
        </svg>

        {/* Solapa superior animada en 3D */}
        <div ref={flapRef} className="envelope-flap-top" aria-hidden="true">
          <svg
            className="envelope-flap-top-svg"
            viewBox="0 0 380 156"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="flap-top-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f0b0ae" />
                <stop offset="60%" stopColor="#e79d9b" />
                <stop offset="100%" stopColor="#df9290" />
              </linearGradient>
            </defs>
            <path
              d="M 0,0 L 164,130 Q 190,150 216,130 L 380,0 Z"
              fill="url(#flap-top-grad)"
            />
          </svg>
        </div>
      </div>

      <p ref={hintRef} className="letter-hint">
        Toca la carta para abrirla
      </p>
    </section>
  );
}
