import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./FamilyScene.css";

export interface FamilySceneProps {
  title?: string;
  subtitle?: string;
  onContinue?: () => void;
}

export function FamilyScene({
  title = "Nosotros",
  subtitle = "Tú, yo, Simba y Sabrina",
  onContinue,
}: FamilySceneProps) {
  const containerRef = useRef<HTMLElement>(null);
  const simbaRef = useRef<SVGGElement>(null);
  const sabrinaRef = useRef<SVGGElement>(null);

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
        )
        .from(
          [".cat-simba", ".cat-sabrina"],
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
        )
        .from(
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

      gsap.to(".simba-tail", {
        rotation: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "12px 24px",
      });

      gsap.to(".sabrina-tail", {
        rotation: -12,
        duration: 1.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "8px 26px",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const bounceCat = (target: SVGGElement | null) => {
    if (!target) return;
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
        <svg
          className="family-svg"
          viewBox="0 0 360 360"
          role="img"
          aria-label="Ilustración de una pareja junto a su gato naranja panzón Simba y su gata negra Sabrina"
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

          {/* ===== SIMBA: Gato naranja panzón (frente izquierda) ===== */}
          <g transform="translate(52, 224)">
            <g
              ref={simbaRef}
              className="cat-simba"
              onClick={() => bounceCat(simbaRef.current)}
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

              {/* Cola rayada */}
              <g transform="translate(0, 48)">
                <g className="simba-tail">
                  <path
                    d="M 16,32 C 0,28 -4,10 8,4 C 15,0 20,6 16,12"
                    stroke="#e68a3e"
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 5,22 L 10,18 M 3,12 L 9,12"
                    stroke="#c46622"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              </g>

              {/* Cuerpo panzón y redondito */}
              <ellipse cx="44" cy="64" rx="33" ry="29" fill="#eb9147" />
              {/* Rayitas laterales */}
              <path
                d="M 16,56 Q 23,54 27,58 M 14,66 Q 21,65 25,68 M 72,56 Q 65,54 61,58 M 74,66 Q 67,65 63,68"
                stroke="#c96b24"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
              {/* Pancita crema gordita */}
              <ellipse cx="44" cy="69" rx="20" ry="18" fill="#fae1be" />

              {/* Patitas delanteras */}
              <ellipse cx="32" cy="89" rx="9" ry="5.5" fill="#f7d5a8" />
              <ellipse cx="56" cy="89" rx="9" ry="5.5" fill="#f7d5a8" />

              {/* Orejas */}
              <path d="M 22,28 L 20,8 L 36,20 Z" fill="#eb9147" />
              <path d="M 24,25 L 23,13 L 33,21 Z" fill="#f2b6b4" />
              <path d="M 66,28 L 68,8 L 52,20 Z" fill="#eb9147" />
              <path d="M 64,25 L 65,13 L 55,21 Z" fill="#f2b6b4" />

              {/* Cabeza redonda */}
              <ellipse cx="44" cy="34" rx="23" ry="19" fill="#f09b52" />

              {/* Rayitas en la frente (M de tabby) */}
              <path
                d="M 38,18 L 39,24 M 44,16 L 44,23 M 50,18 L 49,24"
                stroke="#c96b24"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Ojos */}
              <circle cx="35" cy="34" r="3.2" fill="#1c1816" />
              <circle cx="53" cy="34" r="3.2" fill="#1c1816" />
              <circle cx="36.2" cy="32.8" r="1.1" fill="#ffffff" />
              <circle cx="54.2" cy="32.8" r="1.1" fill="#ffffff" />

              {/* Nariz rosa y boquita */}
              <polygon points="41.5,39 46.5,39 44,42" fill="#e79d9b" />
              <path
                d="M 44,42 Q 41,45 38.5,43.5 M 44,42 Q 47,45 49.5,43.5"
                stroke="#7a4424"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Bigotes */}
              <path
                d="M 26,38 L 14,36 M 26,42 L 15,43 M 62,38 L 74,36 M 62,42 L 73,43"
                stroke="#fae1be"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* ===== SABRINA: Gata negra (frente derecha) ===== */}
          <g transform="translate(230, 232)">
            <g
              ref={sabrinaRef}
              className="cat-sabrina"
              onClick={() => bounceCat(sabrinaRef.current)}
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
              <g transform="translate(56, 40)">
                <g className="sabrina-tail">
                  <path
                    d="M 4,36 C 18,32 22,12 12,4 C 6,0 2,5 6,10"
                    stroke="#1a1a21"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              </g>

              {/* Cuerpo estilizado negro */}
              <path
                d="M 18,82 C 16,58 24,42 38,42 C 52,42 60,58 58,82 Z"
                fill="#1c1c24"
              />
              {/* Brillo sutil en el pecho */}
              <ellipse cx="38" cy="64" rx="10" ry="12" fill="#292934" />

              {/* Patitas */}
              <ellipse cx="30" cy="82" rx="7" ry="4.5" fill="#14141a" />
              <ellipse cx="46" cy="82" rx="7" ry="4.5" fill="#14141a" />

              {/* Orejas puntiagudas */}
              <path d="M 20,26 L 19,5 L 34,18 Z" fill="#1c1c24" />
              <path d="M 22,22 L 22,11 L 31,18 Z" fill="#3a2c33" />
              <path d="M 56,26 L 57,5 L 42,18 Z" fill="#1c1c24" />
              <path d="M 54,22 L 54,11 L 45,18 Z" fill="#3a2c33" />

              {/* Cabeza */}
              <ellipse cx="38" cy="31" rx="20" ry="17" fill="#22222c" />

              {/* Ojos dorados expresivos */}
              <ellipse cx="30.5" cy="31" rx="3.4" ry="3.8" fill="#e5c158" />
              <ellipse cx="45.5" cy="31" rx="3.4" ry="3.8" fill="#e5c158" />
              <ellipse cx="30.5" cy="31" rx="1.4" ry="2.8" fill="#111116" />
              <ellipse cx="45.5" cy="31" rx="1.4" ry="2.8" fill="#111116" />
              <circle cx="31.5" cy="29.5" r="0.9" fill="#ffffff" />
              <circle cx="46.5" cy="29.5" r="0.9" fill="#ffffff" />

              {/* Nariz rosa diminuta y boquita */}
              <polygon points="36,36 40,36 38,38.5" fill="#e79d9b" />
              <path
                d="M 38,38.5 Q 35.5,41 33.5,39.8 M 38,38.5 Q 40.5,41 42.5,39.8"
                stroke="#6c6878"
                strokeWidth="1.3"
                strokeLinecap="round"
                fill="none"
              />

              {/* Bigotes claros */}
              <path
                d="M 22,35 L 11,33 M 22,38.5 L 12,39.5 M 54,35 L 65,33 M 54,38.5 L 64,39.5"
                stroke="#d8dcde"
                strokeOpacity="0.65"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>

        <div className="pet-badges">
          <button
            type="button"
            className="pet-badge"
            onClick={() => bounceCat(simbaRef.current)}
          >
            <span className="pet-dot pet-dot-simba" aria-hidden="true" />
            Simba
          </button>
          <button
            type="button"
            className="pet-badge"
            onClick={() => bounceCat(sabrinaRef.current)}
          >
            <span className="pet-dot pet-dot-sabrina" aria-hidden="true" />
            Sabrina
          </button>
        </div>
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
