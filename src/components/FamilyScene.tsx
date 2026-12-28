import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./FamilyScene.css";

export type PetColor = "orange" | "black" | "white" | "gray" | "cream" | "brown";
export type PetSize = "fat" | "slim";

export interface PetConfig {
  name: string;
  dialogs: string[];
  color: PetColor;
  size: PetSize;
}

export interface FamilySceneProps {
  title?: string;
  subtitle?: string;
  pets?: PetConfig[];
  onContinue?: () => void;
}

interface PetPalette {
  body: string;
  head: string;
  tail: string;
  stripes: string | null;
  belly: string;
  paws: string;
  earInner: string;
  whiskers: string;
  whiskerOpacity?: number;
  mouth: string;
  eyeStyle: "dark" | "golden" | "blue";
  dotColor: string;
  dotRing?: string;
}

const PET_PALETTES: Record<PetColor, PetPalette> = {
  orange: {
    body: "#eb9147",
    head: "#f09b52",
    tail: "#e68a3e",
    stripes: "#c96b24",
    belly: "#fae1be",
    paws: "#f7d5a8",
    earInner: "#f2b6b4",
    whiskers: "#fae1be",
    mouth: "#7a4424",
    eyeStyle: "dark",
    dotColor: "#eb9147",
  },
  black: {
    body: "#1c1c24",
    head: "#22222c",
    tail: "#1a1a21",
    stripes: null,
    belly: "#292934",
    paws: "#14141a",
    earInner: "#3a2c33",
    whiskers: "#d8dcde",
    whiskerOpacity: 0.65,
    mouth: "#6c6878",
    eyeStyle: "golden",
    dotColor: "#1c1c24",
    dotRing: "#e5c158",
  },
  white: {
    body: "#f2efe9",
    head: "#faf8f4",
    tail: "#e6e1d8",
    stripes: null,
    belly: "#ffffff",
    paws: "#ffffff",
    earInner: "#f2b6b4",
    whiskers: "#cbc4b8",
    mouth: "#8c6d62",
    eyeStyle: "blue",
    dotColor: "#f2efe9",
  },
  gray: {
    body: "#7a808c",
    head: "#878d99",
    tail: "#6d737e",
    stripes: "#595e68",
    belly: "#cfd4dc",
    paws: "#bcc2cc",
    earInner: "#dfa8aa",
    whiskers: "#eef0f3",
    whiskerOpacity: 0.8,
    mouth: "#454852",
    eyeStyle: "golden",
    dotColor: "#7a808c",
  },
  cream: {
    body: "#e8c89b",
    head: "#efd3ab",
    tail: "#ddb987",
    stripes: "#c89f68",
    belly: "#fbf0df",
    paws: "#f7e7ce",
    earInner: "#f2b6b4",
    whiskers: "#fff8ee",
    mouth: "#7d583a",
    eyeStyle: "dark",
    dotColor: "#e8c89b",
  },
  brown: {
    body: "#7c5238",
    head: "#8a5c40",
    tail: "#6e4730",
    stripes: "#593722",
    belly: "#c9a384",
    paws: "#b89072",
    earInner: "#d99b99",
    whiskers: "#ead7c7",
    mouth: "#3e2415",
    eyeStyle: "golden",
    dotColor: "#7c5238",
  },
};

export const DEFAULT_PETS: PetConfig[] = [
  {
    name: "Simba",
    dialogs: ["¡Miau!", "Tengo hambre", "¿Y mis croquetas?", "Prrr..."],
    color: "orange",
    size: "fat",
  },
  {
    name: "Sabrina",
    dialogs: ["Miau~", "Hazme cariñitos", "Prrr...", "Yo mando aquí"],
    color: "black",
    size: "slim",
  },
];

interface ActiveBubble {
  text: string;
  tick: number;
  exiting: boolean;
}

export function FamilyScene({
  title = "Nosotros",
  subtitle = "Tú, yo, Simba y Sabrina",
  pets = DEFAULT_PETS,
  onContinue,
}: FamilySceneProps) {
  const containerRef = useRef<HTMLElement>(null);
  const catRefs = useRef<(SVGGElement | null)[]>([]);
  const dialogIndicesRef = useRef<Record<number, number>>({});
  const bubbleTimersRef = useRef<
    Record<number, { exit?: number; remove?: number }>
  >({});

  const [bubbles, setBubbles] = useState<Record<number, ActiveBubble>>({});

  useEffect(() => {
    const timers = bubbleTimersRef.current;
    return () => {
      Object.values(timers).forEach((pair) => {
        if (pair.exit) window.clearTimeout(pair.exit);
        if (pair.remove) window.clearTimeout(pair.remove);
      });
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".family-header", {
        y: 18,
        autoAlpha: 0,
        duration: 0.55,
      })
        .from(
          ".family-card",
          {
            y: 22,
            scale: 0.96,
            autoAlpha: 0,
            duration: 0.65,
          },
          0.12,
        )
        .from(
          ".couple-group",
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.55,
          },
          0.32,
        );

      if (pets.length > 0) {
        tl.from(
          ".cat-pet",
          {
            y: 18,
            scale: 0.85,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.55,
            ease: "back.out(1.6)",
            transformOrigin: "center bottom",
          },
          0.45,
        );
      }

      tl.from(
        ".family-footer",
        {
          y: 12,
          autoAlpha: 0,
          duration: 0.45,
        },
        0.65,
      );

      // Animaciones suaves continuas
      gsap.to(".floating-heart", {
        y: -6,
        scale: 1.08,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "center center",
      });

      gsap.utils.toArray<SVGGElement>(".cat-tail-left").forEach((tail, idx) => {
        gsap.to(tail, {
          rotation: 10,
          duration: 1.5 + idx * 0.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "12px 24px",
        });
      });

      gsap.utils.toArray<SVGGElement>(".cat-tail-right").forEach((tail, idx) => {
        gsap.to(tail, {
          rotation: -12,
          duration: 1.9 + idx * 0.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "8px 26px",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [pets.length]);

  const showPetBubble = (index: number) => {
    const pet = pets[index];
    if (!pet || !pet.dialogs || pet.dialogs.length === 0) return;

    const prevDialogIdx = dialogIndicesRef.current[index] ?? -1;
    const nextDialogIdx = (prevDialogIdx + 1) % pet.dialogs.length;
    dialogIndicesRef.current[index] = nextDialogIdx;
    const text = pet.dialogs[nextDialogIdx];

    const existingTimers = bubbleTimersRef.current[index];
    if (existingTimers?.exit) window.clearTimeout(existingTimers.exit);
    if (existingTimers?.remove) window.clearTimeout(existingTimers.remove);

    setBubbles((prev) => ({
      ...prev,
      [index]: {
        text,
        tick: (prev[index]?.tick ?? 0) + 1,
        exiting: false,
      },
    }));

    const exitTimer = window.setTimeout(() => {
      setBubbles((prev) => {
        const current = prev[index];
        if (!current) return prev;
        return {
          ...prev,
          [index]: { ...current, exiting: true },
        };
      });
    }, 2400);

    const removeTimer = window.setTimeout(() => {
      setBubbles((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }, 2680);

    bubbleTimersRef.current[index] = { exit: exitTimer, remove: removeTimer };
  };

  const bounceCat = (index: number) => {
    const target = catRefs.current[index];
    if (target) {
      gsap.fromTo(
        target,
        { scaleY: 0.9, scaleX: 1.07, y: 2 },
        {
          scaleY: 1,
          scaleX: 1,
          y: 0,
          duration: 0.55,
          ease: "elastic.out(1, 0.45)",
          transformOrigin: "center bottom",
        },
      );
    }
    showPetBubble(index);
  };

  const getPetPlacement = (index: number, total: number, size: PetSize) => {
    let headCenterX = 180;
    if (total === 2) {
      headCenterX = index === 0 ? 96 : 268;
    } else if (total > 2) {
      headCenterX = 76 + (index / (total - 1)) * 208;
    }

    const localCenterX = size === "fat" ? 44 : 38;
    const floorY = 318;
    const localShadowY = size === "fat" ? 94 : 86;
    const localEarTopY = size === "fat" ? 8 : 5;

    const x = headCenterX - localCenterX;
    const y = floorY - localShadowY;
    const earTopY = y + localEarTopY;
    const tailSide: "left" | "right" = headCenterX <= 180 ? "left" : "right";

    return { x, y, headCenterX, earTopY, tailSide };
  };

  const renderEyes = (
    cxLeft: number,
    cxRight: number,
    cy: number,
    style: PetPalette["eyeStyle"],
    isSlim: boolean,
  ) => {
    if (style === "golden") {
      return (
        <>
          <ellipse cx={cxLeft} cy={cy} rx="3.4" ry="3.8" fill="#e5c158" />
          <ellipse cx={cxRight} cy={cy} rx="3.4" ry="3.8" fill="#e5c158" />
          <ellipse cx={cxLeft} cy={cy} rx="1.4" ry="2.8" fill="#111116" />
          <ellipse cx={cxRight} cy={cy} rx="1.4" ry="2.8" fill="#111116" />
          <circle cx={cxLeft + 1} cy={cy - 1.5} r="0.9" fill="#ffffff" />
          <circle cx={cxRight + 1} cy={cy - 1.5} r="0.9" fill="#ffffff" />
        </>
      );
    }

    const irisColor = style === "blue" ? "#3a6b88" : "#1c1816";
    const radius = isSlim ? 3 : 3.2;
    return (
      <>
        <circle cx={cxLeft} cy={cy} r={radius} fill={irisColor} />
        <circle cx={cxRight} cy={cy} r={radius} fill={irisColor} />
        <circle cx={cxLeft + 1.2} cy={cy - 1.2} r="1.1" fill="#ffffff" />
        <circle cx={cxRight + 1.2} cy={cy - 1.2} r="1.1" fill="#ffffff" />
      </>
    );
  };

  const renderPetSvg = (pet: PetConfig, index: number) => {
    const palette = PET_PALETTES[pet.color] ?? PET_PALETTES.orange;
    const { x, y, tailSide } = getPetPlacement(index, pets.length, pet.size);

    if (pet.size === "fat") {
      return (
        <g key={`${pet.name}-${index}`} transform={`translate(${x}, ${y})`}>
          <g
            ref={(el) => {
              catRefs.current[index] = el;
            }}
            className="cat-pet cat-fat"
            onClick={() => bounceCat(index)}
          >
            {/* Sombra en el suelo */}
            <ellipse
              cx="44"
              cy="94"
              rx="34"
              ry="7"
              fill="#0f2014"
              fillOpacity="0.32"
            />

            {/* Cola */}
            {tailSide === "left" ? (
              <g transform="translate(0, 48)">
                <g className="cat-tail-left">
                  <path
                    d="M 16,32 C 0,28 -4,10 8,4 C 15,0 20,6 16,12"
                    stroke={palette.tail}
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {palette.stripes && (
                    <path
                      d="M 5,22 L 10,18 M 3,12 L 9,12"
                      stroke={palette.stripes}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              </g>
            ) : (
              <g transform="translate(68, 48)">
                <g className="cat-tail-right">
                  <path
                    d="M 4,32 C 20,28 24,10 12,4 C 5,0 0,6 4,12"
                    stroke={palette.tail}
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {palette.stripes && (
                    <path
                      d="M 15,22 L 10,18 M 17,12 L 11,12"
                      stroke={palette.stripes}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              </g>
            )}

            {/* Cuerpo panzón y redondito */}
            <ellipse cx="44" cy="64" rx="33" ry="29" fill={palette.body} />
            {palette.stripes && (
              <path
                d="M 16,56 Q 23,54 27,58 M 14,66 Q 21,65 25,68 M 72,56 Q 65,54 61,58 M 74,66 Q 67,65 63,68"
                stroke={palette.stripes}
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
            )}
            {/* Pancita gordita */}
            <ellipse cx="44" cy="69" rx="20" ry="18" fill={palette.belly} />

            {/* Patitas delanteras */}
            <ellipse cx="32" cy="89" rx="9" ry="5.5" fill={palette.paws} />
            <ellipse cx="56" cy="89" rx="9" ry="5.5" fill={palette.paws} />

            {/* Orejas */}
            <path d="M 22,28 L 20,8 L 36,20 Z" fill={palette.body} />
            <path d="M 24,25 L 23,13 L 33,21 Z" fill={palette.earInner} />
            <path d="M 66,28 L 68,8 L 52,20 Z" fill={palette.body} />
            <path d="M 64,25 L 65,13 L 55,21 Z" fill={palette.earInner} />

            {/* Cabeza redonda */}
            <ellipse cx="44" cy="34" rx="23" ry="19" fill={palette.head} />

            {/* Rayitas en la frente */}
            {palette.stripes && (
              <path
                d="M 38,18 L 39,24 M 44,16 L 44,23 M 50,18 L 49,24"
                stroke={palette.stripes}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}

            {/* Ojos */}
            {renderEyes(35, 53, 34, palette.eyeStyle, false)}

            {/* Nariz rosa y boquita */}
            <polygon points="41.5,39 46.5,39 44,42" fill="#e79d9b" />
            <path
              d="M 44,42 Q 41,45 38.5,43.5 M 44,42 Q 47,45 49.5,43.5"
              stroke={palette.mouth}
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Bigotes */}
            <path
              d="M 26,38 L 14,36 M 26,42 L 15,43 M 62,38 L 74,36 M 62,42 L 73,43"
              stroke={palette.whiskers}
              strokeOpacity={palette.whiskerOpacity ?? 1}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </g>
      );
    }

    return (
      <g key={`${pet.name}-${index}`} transform={`translate(${x}, ${y})`}>
        <g
          ref={(el) => {
            catRefs.current[index] = el;
          }}
          className="cat-pet cat-slim"
          onClick={() => bounceCat(index)}
        >
          {/* Sombra en el suelo */}
          <ellipse
            cx="38"
            cy="86"
            rx="26"
            ry="6.5"
            fill="#0f2014"
            fillOpacity="0.35"
          />

          {/* Cola estilizada */}
          {tailSide === "right" ? (
            <g transform="translate(56, 40)">
              <g className="cat-tail-right">
                <path
                  d="M 4,36 C 18,32 22,12 12,4 C 6,0 2,5 6,10"
                  stroke={palette.tail}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          ) : (
            <g transform="translate(0, 40)">
              <g className="cat-tail-left">
                <path
                  d="M 16,36 C 2,32 -2,12 8,4 C 14,0 18,5 14,10"
                  stroke={palette.tail}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          )}

          {/* Cuerpo estilizado */}
          <path
            d="M 18,82 C 16,58 24,42 38,42 C 52,42 60,58 58,82 Z"
            fill={palette.body}
          />
          {/* Pecho */}
          <ellipse cx="38" cy="64" rx="10" ry="12" fill={palette.belly} />

          {/* Patitas */}
          <ellipse cx="30" cy="82" rx="7" ry="4.5" fill={palette.paws} />
          <ellipse cx="46" cy="82" rx="7" ry="4.5" fill={palette.paws} />

          {/* Orejas puntiagudas */}
          <path d="M 20,26 L 19,5 L 34,18 Z" fill={palette.body} />
          <path d="M 22,22 L 22,11 L 31,18 Z" fill={palette.earInner} />
          <path d="M 56,26 L 57,5 L 42,18 Z" fill={palette.body} />
          <path d="M 54,22 L 54,11 L 45,18 Z" fill={palette.earInner} />

          {/* Cabeza */}
          <ellipse cx="38" cy="31" rx="20" ry="17" fill={palette.head} />

          {palette.stripes && (
            <path
              d="M 33,16 L 34,21 M 38,15 L 38,20 M 43,16 L 42,21"
              stroke={palette.stripes}
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}

          {/* Ojos */}
          {renderEyes(30.5, 45.5, 31, palette.eyeStyle, true)}

          {/* Nariz rosa diminuta y boquita */}
          <polygon points="36,36 40,36 38,38.5" fill="#e79d9b" />
          <path
            d="M 38,38.5 Q 35.5,41 33.5,39.8 M 38,38.5 Q 40.5,41 42.5,39.8"
            stroke={palette.mouth}
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Bigotes */}
          <path
            d="M 22,35 L 11,33 M 22,38.5 L 12,39.5 M 54,35 L 65,33 M 54,38.5 L 64,39.5"
            stroke={palette.whiskers}
            strokeOpacity={palette.whiskerOpacity ?? 1}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  };

  return (
    <section
      ref={containerRef}
      className="family-scene"
      aria-label="Nosotros, Simba y Sabrina"
    >
      <header className="family-header">
        <h1 className="family-title">{title}</h1>
        <p className="family-subtitle">{subtitle}</p>
      </header>

      <div className="family-card">
        <div className="family-stage">
          <svg
            className="family-svg"
            viewBox="0 0 360 360"
            role="img"
            aria-label="Ilustración de la pareja junto a sus mascotas"
          >
          {/* Arco decorativo de fondo */}
          <path
            d="M 42,326 L 42,162 A 138,138 0 0,1 318,162 L 318,326 Z"
            fill="#1b3822"
            stroke="#c47d5e"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />

          {/* Brillo suave rosado detrás de la pareja */}
          <circle cx="180" cy="148" r="88" fill="#e79d9b" fillOpacity="0.12" />

          {/* Alfombra cálida en el suelo */}
          <ellipse
            cx="180"
            cy="316"
            rx="134"
            ry="20"
            fill="#e79d9b"
            fillOpacity="0.22"
          />
          <ellipse
            cx="180"
            cy="316"
            rx="110"
            ry="13"
            fill="#f7f4ef"
            fillOpacity="0.1"
          />

          {/* Estrellitas decorativas en cobre */}
          <g fill="#e2ae96" opacity="0.75">
            <path d="M 88,82 L 90,88 L 96,90 L 90,92 L 88,98 L 86,92 L 80,90 L 86,88 Z" />
            <path d="M 274,98 L 275.5,102.5 L 280,104 L 275.5,105.5 L 274,110 L 272.5,105.5 L 268,104 L 272.5,102.5 Z" />
            <circle cx="116" cy="64" r="2" />
            <circle cx="250" cy="70" r="2" />
          </g>

          {/* Corazón flotante entre la pareja */}
          <path
            className="floating-heart"
            d="M 180,90 C 180,86 175,82 171,84 C 167,86 167,91 171,95 L 180,103 L 189,95 C 193,91 193,86 189,84 C 185,82 180,86 180,90 Z"
            fill="#e79d9b"
          />

          {/* ===== PAREJA ===== */}
          <g className="couple-group">
            {/* --- ÉL (izquierda: sudadera tinta y pantalón oscuro) --- */}
            <g className="person-him">
              {/* Piernas / pantalón oscuro */}
              <rect
                x="122"
                y="232"
                width="16"
                height="68"
                rx="8"
                fill="#1a1d21"
              />
              <rect
                x="142"
                y="232"
                width="16"
                height="68"
                rx="8"
                fill="#14171b"
              />
              {/* Zapatos */}
              <ellipse cx="129" cy="301" rx="11" ry="5" fill="#101215" />
              <ellipse cx="151" cy="301" rx="11" ry="5" fill="#101215" />

              {/* Brazo izquierdo (sudadera tinta) */}
              <path
                d="M 116,174 C 106,192 106,214 114,228"
                stroke="#6b2130"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
              />
              {/* Mano izquierda */}
              <circle cx="115" cy="231" r="6" fill="#e6b798" />

              {/* Torso / sudadera tinta */}
              <path
                d="M 114,174 C 114,160 124,154 140,154 C 156,154 166,160 166,174 L 164,238 L 116,238 Z"
                fill="#6b2130"
              />
              {/* Capucha / cuello de sudadera */}
              <path
                d="M 126,156 Q 140,168 154,156"
                stroke="#521724"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              {/* Cordones de la sudadera */}
              <path
                d="M 135,163 L 134,183 M 145,163 L 146,183"
                stroke="#d9c6c9"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Bolsillo canguro */}
              <path
                d="M 124,212 L 156,212 L 159,231 L 121,231 Z"
                fill="#5a1a27"
              />

              {/* Brazo derecho (rodeando hacia ella) */}
              <path
                d="M 162,174 C 171,188 174,205 174,220"
                stroke="#5c1b29"
                strokeWidth="13"
                strokeLinecap="round"
                fill="none"
              />

              {/* Cuello */}
              <rect
                x="134"
                y="140"
                width="12"
                height="17"
                rx="6"
                fill="#dfb08f"
              />

              {/* Cabeza */}
              <circle cx="140" cy="122" r="24" fill="#e6b798" />
              {/* Orejas */}
              <circle cx="116" cy="124" r="4.5" fill="#dfb08f" />
              <circle cx="164" cy="124" r="4.5" fill="#dfb08f" />

              {/* Cabello corto oscuro */}
              <path
                d="M 115,121 C 114,102 126,93 141,94 C 156,95 166,104 165,121 C 161,111 153,107 140,107 C 127,107 119,112 115,121 Z"
                fill="#1d1a1f"
              />
              {/* Rostro */}
              <circle cx="132" cy="123" r="2.2" fill="#1c191d" />
              <circle cx="148" cy="123" r="2.2" fill="#1c191d" />
              <circle
                cx="127"
                cy="129"
                r="3.5"
                fill="#e79d9b"
                fillOpacity="0.45"
              />
              <circle
                cx="153"
                cy="129"
                r="3.5"
                fill="#e79d9b"
                fillOpacity="0.45"
              />
              <path
                d="M 134,132 Q 140,137 146,132"
                stroke="#5a382b"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* --- ELLA (derecha: cabello oscuro, ropa oscura y pantalón oscuro) --- */}
            <g className="person-her">
              {/* Cabello oscuro largo por detrás */}
              <path
                d="M 192,126 C 188,154 186,184 191,206 C 198,212 242,212 249,206 C 254,184 252,154 248,126 C 246,103 235,95 220,95 C 205,95 194,103 192,126 Z"
                fill="#171419"
              />

              {/* Pantalón oscuro */}
              <rect
                x="202"
                y="226"
                width="16"
                height="74"
                rx="7"
                fill="#17181d"
              />
              <rect
                x="222"
                y="226"
                width="16"
                height="74"
                rx="7"
                fill="#121318"
              />
              {/* Botines oscuros */}
              <ellipse cx="209" cy="301" rx="10" ry="4.8" fill="#0d0e12" />
              <ellipse cx="231" cy="301" rx="10" ry="4.8" fill="#0d0e12" />

              {/* Brazo izquierdo (cerca de él) */}
              <path
                d="M 198,176 C 188,192 184,210 182,222"
                stroke="#22232a"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="180" cy="224" r="5.5" fill="#e6b798" />

              {/* Brazo derecho */}
              <path
                d="M 242,176 C 251,192 252,212 246,228"
                stroke="#22232a"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="245" cy="231" r="5.5" fill="#e6b798" />

              {/* Blusa / suéter oscuro */}
              <path
                d="M 198,174 C 198,162 208,158 220,158 C 232,158 242,162 242,174 L 240,232 L 200,232 Z"
                fill="#22232a"
              />
              {/* Cintura / borde del pantalón */}
              <path
                d="M 200,230 L 240,230"
                stroke="#30323c"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Escote suave */}
              <path d="M 211,158 Q 220,168 229,158" fill="#e6b798" />

              {/* Cuello */}
              <rect
                x="215"
                y="144"
                width="10"
                height="16"
                rx="5"
                fill="#dfb08f"
              />

              {/* Cabeza */}
              <circle cx="220" cy="127" r="22" fill="#e6b798" />

              {/* Flequillo / cabello oscuro enmarcando el rostro */}
              <path
                d="M 196,125 C 198,107 208,100 220,100 C 232,100 242,107 244,125 C 238,116 230,112 220,113 C 210,112 202,116 196,125 Z"
                fill="#171419"
              />
              {/* Mechón lateral suave con brillo sutil */}
              <path
                d="M 200,118 C 197,132 197,146 201,156"
                stroke="#2b2530"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 240,118 C 243,132 243,146 239,156"
                stroke="#2b2530"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />

              {/* Rostro */}
              <circle cx="213" cy="128" r="2.1" fill="#1c191d" />
              <circle cx="227" cy="128" r="2.1" fill="#1c191d" />
              <circle
                cx="208"
                cy="134"
                r="3.4"
                fill="#e79d9b"
                fillOpacity="0.5"
              />
              <circle
                cx="232"
                cy="134"
                r="3.4"
                fill="#e79d9b"
                fillOpacity="0.5"
              />
              <path
                d="M 215,137 Q 220,141.5 225,137"
                stroke="#6b3e38"
                strokeWidth="1.9"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>

          {/* ===== MASCOTAS ===== */}
          {pets.map((pet, index) => renderPetSvg(pet, index))}
          </svg>

          <div className="pet-speech-layer" aria-live="polite">
            {pets.map((pet, index) => {
              const activeBubble = bubbles[index];
              if (!activeBubble) return null;

              const { headCenterX, earTopY } = getPetPlacement(
                index,
                pets.length,
                pet.size,
              );
              const leftPct = (headCenterX / 360) * 100;
              const bottomPct = ((360 - earTopY + 9) / 360) * 100;

              return (
                <div
                  key={`${pet.name}-anchor-${index}`}
                  className="pet-speech-anchor"
                  style={{
                    left: `${leftPct}%`,
                    bottom: `${bottomPct}%`,
                  }}
                >
                  <div
                    key={activeBubble.tick}
                    className={`pet-speech-bubble${
                      activeBubble.exiting ? " is-exiting" : ""
                    }`}
                  >
                    {activeBubble.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {pets.length > 0 && (
          <div className="pet-badges">
            {pets.map((pet, index) => {
              const palette = PET_PALETTES[pet.color] ?? PET_PALETTES.orange;
              return (
                <button
                  key={`${pet.name}-badge-${index}`}
                  type="button"
                  className="pet-badge"
                  onClick={() => bounceCat(index)}
                >
                  <span
                    className="pet-dot"
                    style={{
                      backgroundColor: palette.dotColor,
                      boxShadow: palette.dotRing
                        ? `0 0 0 1.5px ${palette.dotRing}`
                        : undefined,
                    }}
                    aria-hidden="true"
                  />
                  {pet.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {onContinue && (
        <footer className="family-footer">
          <button
            type="button"
            className="back-to-letter-btn"
            onClick={onContinue}
          >
            Continuar
          </button>
        </footer>
      )}
    </section>
  );
}
