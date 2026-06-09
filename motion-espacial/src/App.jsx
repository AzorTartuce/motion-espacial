import { useState, useEffect, useRef, useCallback } from "react";

// ─── SLIDE DATA ────────────────────────────────────────────────────────────────
const SLIDES = [
  {
    id: 0,
    tag: "GLOBAL SOLUTION · 2026",
    titleLines: ["Economia", "Espacial"],
    sub: "1º Semestre · FIAP · 2ESPG-2026",
    body: "6 disciplinas. 1 missão. Democratizar e otimizar a economia espacial brasileira através de tecnologia integrada.",
    accent: "#00d4ff",
    dim: "#003d4d",
    items: [],
    icon: "◈",
  },
  {
    id: 1,
    tag: "JAVA · DDD",
    titleLines: ["Sistema de", "Controle de", "Missões"],
    sub: "Domain-Driven Design · Design Patterns",
    body: "Sistema robusto para gerenciar operações espaciais do planejamento até a entrega de resultados.",
    accent: "#00ff88",
    dim: "#003d20",
    icon: "⬡",
    items: [
      "Arquitetura Domain-Driven Design (DDD)",
      "Factory, Singleton e Template Method",
      "Configurar e enviar missões ao espaço",
      "Monitorar e receber resultados",
    ],
  },
  {
    id: 2,
    tag: "NETWORK",
    titleLines: ["Infraestrutura", "Conectada"],
    sub: "Network Architect Solutions",
    body: "Solução de conectividade para regiões com baixa cobertura — escola real, problema real, solução escalável.",
    accent: "#ff7c35",
    dim: "#3d1e00",
    icon: "◎",
    items: [
      "Escola em região com sinal deficiente",
      "Infraestrutura de rede escalável",
      "Conectividade para equipes de monitoramento",
      "Pronta para implementação em campo",
    ],
  },
  {
    id: 3,
    tag: "AR/VR",
    titleLines: ["Visualização", "3D do Futuro"],
    sub: "Modelling & Simulation",
    body: "Foguete ultra tecnológico em Realidade Aumentada e Virtual — experiência imersiva para comunicar inovação.",
    accent: "#b66dff",
    dim: "#2a0050",
    icon: "◉",
    items: [
      "Modelo 3D detalhado do foguete",
      "Realidade Aumentada e Virtual",
      "Experiência imersiva para stakeholders",
      "Ferramenta educacional e de apresentação",
    ],
  },
  {
    id: 4,
    tag: "DYNAMIC PROGRAMMING",
    titleLines: ["Otimização", "Ambiental"],
    sub: "Monitoramento · Triagem · Riscos",
    body: "Sistema inteligente de monitoramento de riscos ambientais em municípios brasileiros usando programação dinâmica.",
    accent: "#fbbf24",
    dim: "#3d2e00",
    icon: "◆",
    items: [
      "Monitoramento de municípios brasileiros",
      "Algoritmos de programação dinâmica",
      "Identificar riscos antes de lançamentos",
      "Sustentabilidade nas operações espaciais",
    ],
  },
  {
    id: 5,
    tag: "DATA SCIENCE",
    titleLines: ["Decisões", "Baseadas", "em Dados"],
    sub: "Estatística Descritiva · Python",
    body: "Como a análise estatística apoia decisões estratégicas na economia espacial? Resposta em dados.",
    accent: "#06d6d6",
    dim: "#00303d",
    icon: "◇",
    items: [
      "Estatística Descritiva aplicada",
      "Exploração, organização e sumarização",
      "Interpretação orientada ao setor espacial",
      "Insights para decisões estratégicas",
    ],
  },
  {
    id: 6,
    tag: "DATABASE DESIGN",
    titleLines: ["Fundação", "de Dados"],
    sub: "Economia Espacial Brasileira",
    body: "Modelo de banco de dados que armazena e permite análise de toda a operação — base de todos os projetos.",
    accent: "#f43f5e",
    dim: "#3d0014",
    icon: "▣",
    items: [
      "Schema otimizado para análise",
      "Integridade referencial garantida",
      "Escalabilidade para crescimento futuro",
      "Suporta todos os outros projetos",
    ],
  },
  {
    id: 7,
    tag: "AGILE & SQUADS",
    titleLines: ["Execução", "Colaborativa"],
    sub: "Metodologia Ágil · Squads Multidisciplinares",
    body: "Times sincronizados, entregas consistentes. Agile não como burocracia — como estratégia de execução.",
    accent: "#10d48e",
    dim: "#00302a",
    icon: "◐",
    items: [
      "Squads multidisciplinares por disciplina",
      "Sincronização e revisão semanal",
      "Motion e documentação como entrega",
      "Projeto coeso e bem coordenado",
    ],
  },
  {
    id: 8,
    tag: "INTEGRAÇÃO GERAL",
    titleLines: ["O Quadro", "Completo"],
    sub: "Como Tudo Se Conecta",
    body: "Cada disciplina é uma peça vital de um único sistema integrado de economia espacial.",
    accent: "#00d4ff",
    dim: "#003d4d",
    icon: "⬟",
    items: [
      "Database → base de todos os dados",
      "Java → executa as missões espaciais",
      "Network → conecta geograficamente",
      "Data Science → analisa os resultados",
      "Dynamic Prog → otimiza recursos",
      "AR/VR → comunica visualmente",
    ],
  },
  {
    id: 9,
    tag: "CONCLUSÃO",
    titleLines: ["Impacto", "e Futuro"],
    sub: "Brasil na Corrida Espacial",
    body: "Infraestrutura integrada, decisões baseadas em dados, tecnologia escalável. O Brasil está pronto.",
    accent: "#00d4ff",
    dim: "#003d4d",
    icon: "★",
    items: [
      "Sistema escalável pronto para crescer",
      "Democratizar acesso a tecnologias",
      "Sustentabilidade como pilar central",
      "Implementação e iteração contínua",
    ],
  },
];

// ─── STAR FIELD CANVAS ─────────────────────────────────────────────────────────
function StarField({ accent }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      twinkleSpeed: Math.random() * 0.008 + 0.002,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame, t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      t += 0.016;
      stars.forEach((s) => {
        const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.twinkleSpeed * 60 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * c.width, s.y * c.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.9})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(frame); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

// ─── ORBIT RING ────────────────────────────────────────────────────────────────
function OrbitRing({ accent, size = 300, speed = 20, delay = 0, opacity = 0.12 }) {
  return (
    <div style={{
      position: "absolute",
      width: size, height: size,
      borderRadius: "50%",
      border: `1px solid ${accent}`,
      opacity,
      animation: `spin ${speed}s linear ${delay}s infinite`,
      pointerEvents: "none",
    }}>
      <div style={{
        position: "absolute",
        top: -4, left: "50%",
        width: 8, height: 8,
        borderRadius: "50%",
        background: accent,
        transform: "translateX(-50%)",
        boxShadow: `0 0 8px ${accent}, 0 0 16px ${accent}`,
      }} />
    </div>
  );
}

// ─── ANIMATED LIST ITEM ────────────────────────────────────────────────────────
function Item({ text, accent, delay }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 14,
      opacity: 0,
      animation: `itemSlide 0.6s cubic-bezier(.16,1,.3,1) ${delay}s both`,
    }}>
      <div style={{
        width: 7, height: 7, borderRadius: "50%",
        background: accent,
        flexShrink: 0,
        boxShadow: `0 0 6px ${accent}, 0 0 14px ${accent}66`,
        animation: `pulseDot 2.5s ease ${delay}s infinite`,
      }} />
      <span style={{ fontSize: 15, color: "rgba(255,255,255,0.72)", lineHeight: 1.5, fontWeight: 300 }}>
        {text}
      </span>
    </div>
  );
}

// ─── TITLE LINE ────────────────────────────────────────────────────────────────
function TitleLine({ text, accent, delay, isFirst }) {
  return (
    <div style={{ overflow: "hidden" }}>
      <div style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: "clamp(38px, 6.5vw, 78px)",
        fontWeight: 900,
        lineHeight: 1.0,
        color: isFirst ? "#ffffff" : accent,
        opacity: 0,
        animation: `titleRise 0.8s cubic-bezier(.16,1,.3,1) ${delay}s both`,
        letterSpacing: "-1px",
        textShadow: isFirst ? "none" : `0 0 40px ${accent}66`,
      }}>
        {text}
      </div>
    </div>
  );
}

// ─── HUD CORNERS ───────────────────────────────────────────────────────────────
function HUDCorners({ accent }) {
  const corners = [
    { top: 16, left: 16, bt: `2px solid ${accent}`, bl: `2px solid ${accent}` },
    { top: 16, right: 16, bt: `2px solid ${accent}`, br: `2px solid ${accent}` },
    { bottom: 16, left: 16, bb: `2px solid ${accent}`, bl: `2px solid ${accent}` },
    { bottom: 16, right: 16, bb: `2px solid ${accent}`, br: `2px solid ${accent}` },
  ];
  return (
    <>
      {corners.map(({ bt, bl, br, bb, ...pos }, i) => (
        <div key={i} style={{
          position: "absolute",
          width: 28, height: 28,
          borderTop: bt, borderLeft: bl, borderRight: br, borderBottom: bb,
          transition: "border-color 0.8s ease",
          pointerEvents: "none",
          zIndex: 10,
          ...pos,
        }} />
      ))}
    </>
  );
}

// ─── FLASH TRANSITION ──────────────────────────────────────────────────────────
function FlashLayer({ active, accent }) {
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      background: accent,
      opacity: active ? 0.08 : 0,
      transition: "opacity 0.15s ease",
      pointerEvents: "none",
      zIndex: 20,
    }} />
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [idx, setIdx] = useState(0);
  const [key, setKey] = useState(0);
  const [flashing, setFlashing] = useState(false);
  const total = SLIDES.length;
  const slide = SLIDES[idx];

  const go = useCallback((dir) => {
    setFlashing(true);
    setTimeout(() => {
      setIdx((i) => {
        const n = i + dir;
        return n < 0 ? total - 1 : n >= total ? 0 : n;
      });
      setKey((k) => k + 1);
      setFlashing(false);
    }, 220);
  }, [total]);

  const goTo = useCallback((i) => {
    if (i === idx) return;
    setFlashing(true);
    setTimeout(() => { setIdx(i); setKey((k) => k + 1); setFlashing(false); }, 220);
  }, [idx]);

  useEffect(() => {
    const h = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [go]);

  const acc = slide.accent;
  const dim = slide.dim;

  return (
    <div style={{
      width: "100%", minHeight: "100vh",
      background: "#03030e",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Exo 2', sans-serif",
      color: "#fff",
    }}>

      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;600;700&display=swap');

        @keyframes titleRise {
          from { opacity: 0; transform: translateY(48px) skewY(2deg); }
          to   { opacity: 1; transform: translateY(0)   skewY(0deg); }
        }
        @keyframes itemSlide {
          from { opacity: 0; transform: translateX(-28px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes lineExpand {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulseDot {
          0%,100% { transform: scale(1);   opacity: 1; }
          50%      { transform: scale(1.5); opacity: 0.6; }
        }
        @keyframes scanMove {
          from { transform: translateY(-100%); }
          to   { transform: translateY(800px); }
        }
        @keyframes floatY {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-12px); }
        }
        @keyframes tagPop {
          from { opacity: 0; transform: translateX(-16px) scale(0.92); }
          to   { opacity: 1; transform: translateX(0)    scale(1); }
        }
        @keyframes countBounce {
          from { opacity: 0; transform: scale(0.5) translateY(8px); }
          to   { opacity: 1; transform: scale(1)   translateY(0); }
        }
        @keyframes glowPulse {
          0%,100% { box-shadow: 0 0 12px var(--a), 0 0 24px var(--a)33; }
          50%      { box-shadow: 0 0 28px var(--a), 0 0 56px var(--a)66; }
        }
      `}</style>

      {/* ── STAR FIELD ── */}
      <StarField accent={acc} />

      {/* ── GRID OVERLAY ── */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(${acc}08 1px, transparent 1px),
          linear-gradient(90deg, ${acc}08 1px, transparent 1px)
        `,
        backgroundSize: "70px 70px",
        transition: "background 0.8s ease",
      }} />

      {/* ── AMBIENT GLOW ── */}
      <div style={{
        position: "absolute",
        width: 700, height: 700,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${acc}12 0%, transparent 65%)`,
        right: -180, top: -180,
        transition: "background 0.8s ease",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        width: 400, height: 400,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${acc}08 0%, transparent 65%)`,
        left: -100, bottom: -100,
        transition: "background 0.8s ease",
        pointerEvents: "none",
      }} />

      {/* ── ORBIT RINGS ── */}
      <div style={{
        position: "absolute",
        right: -80, top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        transition: "opacity 0.8s ease",
      }}>
        <OrbitRing accent={acc} size={340} speed={28} delay={0}  opacity={0.10} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}>
          <OrbitRing accent={acc} size={220} speed={18} delay={2}  opacity={0.14} />
        </div>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}>
          <OrbitRing accent={acc} size={110} speed={10} delay={1}  opacity={0.20} />
        </div>
      </div>

      {/* ── SCANLINE ── */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}>
        <div style={{
          width: "100%", height: "3px",
          background: `linear-gradient(90deg, transparent, ${acc}44, transparent)`,
          animation: "scanMove 10s linear infinite",
        }} />
      </div>

      {/* ── HUD CORNERS ── */}
      <HUDCorners accent={acc} />

      {/* ── FLASH LAYER ── */}
      <FlashLayer active={flashing} accent={acc} />

      {/* ══════════════════════════ SLIDE CONTENT ══════════════════════════ */}
      <div
        key={key}
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          padding: "clamp(1.5rem, 4vw, 3.5rem) clamp(1.5rem, 6vw, 5rem)",
          animation: "fadeIn 0.35s ease both",
        }}
      >
        {/* ── TOP BAR ── */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2.5rem",
          animation: "fadeUp 0.5s ease 0.05s both",
        }}>
          {/* Tag */}
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            animation: "tagPop 0.5s cubic-bezier(.16,1,.3,1) 0.1s both",
            opacity: 0,
          }}>
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: acc,
              boxShadow: `0 0 8px ${acc}`,
              animation: `pulseDot 2s ease infinite`,
            }} />
            <span style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "3px",
              color: acc,
              textTransform: "uppercase",
            }}>
              {slide.tag}
            </span>
          </div>

          {/* Slide counter */}
          <div style={{
            fontFamily: "'Orbitron', sans-serif",
            display: "flex", alignItems: "baseline", gap: 6,
            animation: "countBounce 0.5s cubic-bezier(.16,1,.3,1) 0.15s both",
            opacity: 0,
          }}>
            <span style={{ fontSize: 22, fontWeight: 900, color: acc }}>
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
              / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* ── PROGRESS PILLS ── */}
        <div style={{
          display: "flex", gap: 5, marginBottom: "3.5rem",
          animation: "fadeIn 0.5s ease 0.2s both", opacity: 0,
        }}>
          {SLIDES.map((_, i) => (
            <div
              key={i}
              onClick={() => goTo(i)}
              style={{
                height: 3,
                flex: i === idx ? 4 : 1,
                background: i === idx
                  ? acc
                  : i < idx ? `${acc}55` : "rgba(255,255,255,0.12)",
                borderRadius: 4,
                cursor: "pointer",
                transition: "all 0.5s cubic-bezier(.16,1,.3,1)",
                boxShadow: i === idx ? `0 0 10px ${acc}88` : "none",
              }}
            />
          ))}
        </div>

        {/* ── MAIN CONTENT ── */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "clamp(1rem, 2.5vw, 2rem)",
          maxWidth: 780,
        }}>

          {/* Large icon */}
          <div style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 32,
            color: acc,
            opacity: 0,
            animation: "fadeUp 0.6s ease 0.15s both",
            textShadow: `0 0 20px ${acc}`,
            animation: "floatY 4s ease-in-out infinite, fadeUp 0.6s ease 0.15s both",
          }}>
            {slide.icon}
          </div>

          {/* Title */}
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {slide.titleLines.map((line, li) => (
              <TitleLine
                key={li}
                text={line}
                accent={acc}
                delay={0.2 + li * 0.1}
                isFirst={li === 0}
              />
            ))}
          </div>

          {/* Divider */}
          <div style={{
            height: 1.5,
            width: "100%",
            maxWidth: 420,
            background: `linear-gradient(90deg, ${acc}, transparent)`,
            transformOrigin: "left center",
            animation: "lineExpand 0.8s cubic-bezier(.16,1,.3,1) 0.45s both",
            transform: "scaleX(0)",
            boxShadow: `0 0 8px ${acc}66`,
          }} />

          {/* Subtitle */}
          <div style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 10,
            letterSpacing: "3px",
            color: "rgba(255,255,255,0.4)",
            textTransform: "uppercase",
            opacity: 0,
            animation: "fadeUp 0.5s ease 0.5s both",
          }}>
            {slide.sub}
          </div>

          {/* Body */}
          <p style={{
            fontSize: "clamp(15px, 1.8vw, 18px)",
            fontWeight: 300,
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.75)",
            maxWidth: 520,
            margin: 0,
            opacity: 0,
            animation: "fadeUp 0.6s ease 0.55s both",
          }}>
            {slide.body}
          </p>

          {/* Items */}
          {slide.items.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
              {slide.items.map((item, i) => (
                <Item key={i} text={item} accent={acc} delay={0.6 + i * 0.1} />
              ))}
            </div>
          )}
        </div>

        {/* ── BOTTOM NAV ── */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          animation: "fadeIn 0.6s ease 0.8s both",
          opacity: 0,
        }}>

          <span style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 9,
            letterSpacing: "2.5px",
            color: "rgba(255,255,255,0.2)",
            textTransform: "uppercase",
          }}>
            FIAP · 2ESPG · 2026 · Global Solution
          </span>

          <div style={{ display: "flex", gap: 10 }}>
            <NavBtn label="← PREV" onClick={() => go(-1)} accent={acc} filled={false} />
            <NavBtn label="NEXT →" onClick={() => go(1)}  accent={acc} filled={true}  />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── NAV BUTTON ───────────────────────────────────────────────────────────────
function NavBtn({ label, onClick, accent, filled }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: filled
          ? hover ? "#fff" : accent
          : hover ? `${accent}18` : "transparent",
        border: `1px solid ${filled ? accent : hover ? accent : "rgba(255,255,255,0.2)"}`,
        borderRadius: 6,
        color: filled ? (hover ? accent : "#000") : (hover ? accent : "rgba(255,255,255,0.6)"),
        padding: "10px 22px",
        fontSize: 11,
        fontFamily: "'Orbitron', sans-serif",
        fontWeight: 700,
        letterSpacing: "2px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        boxShadow: filled && hover ? `0 0 20px ${accent}66` : "none",
        transform: hover ? "scale(1.03)" : "scale(1)",
      }}
    >
      {label}
    </button>
  );
}
