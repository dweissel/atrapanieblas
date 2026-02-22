import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";

const tabs = ["Sistema", "Calculadora", "Componentes", "Instalación"];

// ─── TEMAS ────────────────────────────────────────────────────────────────────
const DARK = {
  bg:           "linear-gradient(160deg, #0e0a04 0%, #1a1208 40%, #0d0f14 100%)",
  headerBg:     "linear-gradient(180deg, #1e1508 0%, #0e0a04 100%)",
  headerBorder: "#c8a96e33",
  tabsBorder:   "#c8a96e22",
  surface:      "#0a0804",
  surface2:     "#0e0a04",
  border:       "#c8a96e22",
  borderAccent: "#c8a96e44",
  accent:       "#c8a96e",
  accentText:   "#1a1208",
  textPrimary:  "#f0d890",
  textSecond:   "#d4c098",
  textMuted:    "#9a8060",
  textFaint:    "#6a5040",
  textXfaint:   "#4a3828",
  labelColor:   "#8a7050",
  meterBg:      "#2a2010",
  inputBg:      "#0e0a04",
  inputBorder:  "#c8a96e44",
  inputColor:   "#f0d890",
  badgeBg:      "#c8a96e08",
  badgeBorder:  "#c8a96e33",
  noteBg:       "#1a1a0a",
  noteBorder:   "#8a8a3a44",
  noteText:     "#7a7040",
  noteLabel:    "#a0a050",
  switchBg:     "#2a2010",
  switchTrack:  "#3a2a10",
  glow:         "radial-gradient(ellipse at 20% 50%, #c8a96e08 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, #3a7a9a08 0%, transparent 60%)",
  rainBg:       "#3a5a2a22",
  rainBorder:   "#5a8a3a44",
  rainLabel:    "#8aaa6a",
  rainText:     "#b0d890",
  moonSun:      "🌙",
  modeLabel:    "OSCURO",
};

const LIGHT = {
  bg:           "linear-gradient(160deg, #f0ece0 0%, #e8e0cc 40%, #e4eaf2 100%)",
  headerBg:     "linear-gradient(180deg, #faf6ec 0%, #ede5d0 100%)",
  headerBorder: "#b89040aa",
  tabsBorder:   "#b8900055",
  surface:      "#fdfaf2",
  surface2:     "#f5f0e4",
  border:       "#c8a05533",
  borderAccent: "#b8900066",
  accent:       "#8a5e10",
  accentText:   "#ffffff",
  textPrimary:  "#1e1200",
  textSecond:   "#2e1e08",
  textMuted:    "#5a4020",
  textFaint:    "#8a6838",
  textXfaint:   "#aa8850",
  labelColor:   "#7a5018",
  meterBg:      "#d8c898",
  inputBg:      "#ffffff",
  inputBorder:  "#c8a05566",
  inputColor:   "#1e1200",
  badgeBg:      "#8a5e1014",
  badgeBorder:  "#8a5e1044",
  noteBg:       "#f8f4d8",
  noteBorder:   "#909030aa",
  noteText:     "#5a5808",
  noteLabel:    "#6a6808",
  switchBg:     "#d8c880",
  switchTrack:  "#c0a850",
  glow:         "radial-gradient(ellipse at 20% 50%, #8a5e1014 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, #3a7a9a14 0%, transparent 60%)",
  rainBg:       "#c8e8a022",
  rainBorder:   "#5a9a3a66",
  rainLabel:    "#3a7a18",
  rainText:     "#2a5a10",
  moonSun:      "☀️",
  modeLabel:    "CLARO",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const componentData = [
  { id:"malla",       icon:"⬛", nombre:"Panel Atrapanieblas",           material:"Malla Raschel 35-50% de sombra o malla de acero inoxidable",                 funcion:"Intercepta las microgotas de la camanchaca y las condensa en agua líquida",    rendimiento:"3–10 L/m²/día en días con niebla densa",               tips:"Orientar perpendicular al viento dominante (sur/suroeste). Inclinación 15–30° respecto a la vertical mejora el goteo.", color:"#7ea8be" },
  { id:"estructura",  icon:"🔩", nombre:"Estructura Soporte",             material:"Perfil galvanizado o aluminio, cables tensores de acero",                   funcion:"Sostiene los paneles de malla resistiendo vientos de hasta 120 km/h",         rendimiento:"Vida útil 15–20 años con mantenimiento básico",         tips:"Fijar con anclajes de expansión al techo. Inclinación estructural de 10° hacia el canal colector.", color:"#a0825a" },
  { id:"canal",       icon:"🌊", nombre:"Canal Colector",                 material:"PVC o aluminio, sección mínima 10×10 cm",                                   funcion:"Recoge el agua que gotea desde la malla y la conduce al sistema",            rendimiento:"Capacidad 2–5 L/min por metro lineal",                  tips:"Pendiente mínima 1% hacia el punto de descarga. Colocar malla fina anti-hojas.", color:"#5a8a7a" },
  { id:"descartador", icon:"🔄", nombre:"Descartador de Primeras Aguas",  material:"Cámara de PVC 50–100 mm, válvula flotadora",                               funcion:"Elimina las primeras lluvias que arrastran polvo y contaminantes del techo", rendimiento:"Descarta 1–2 mm iniciales de lluvia (~1 L/m² de techo)", tips:"No aplica a la niebla (es agua muy limpia). Esencial para lluvia si se usa como agua de consumo.", color:"#b05a5a" },
  { id:"cisterna",    icon:"🪣", nombre:"Cisterna de Almacenamiento",     material:"Polietileno de alta densidad (HDPE) o concreto revestido",                 funcion:"Almacena el agua recolectada para uso doméstico, riego o emergencias",      rendimiento:"Capacidad recomendada: 30–90 días de consumo",          tips:"Enterrar o ubicar a la sombra para evitar evaporación y crecimiento de algas. Opaca al 100%.", color:"#6a5a8a" },
  { id:"filtracion",  icon:"💧", nombre:"Sistema de Filtración",           material:"Prefiltro de sedimentos 50µm + filtro carbón activo + UV si es consumo humano", funcion:"Purifica el agua recolectada según su uso final",           rendimiento:"Reduce turbidez, metales y microbios",                   tips:"Para riego: solo prefiltro. Para higiene: +carbón. Para beber: +UV o cloración.", color:"#3a7a9a" },
];

const installSteps = [
  { n:"01", titulo:"Evaluación del sitio",    icon:"🧭", desc:"Identifica la dirección del viento dominante con brújula o aplicación (en Copiapó: sur-suroeste). Mide el área de techo disponible y evalúa la estructura existente. Verifica que el techo soporte ≥ 30 kg/m² adicionales." },
  { n:"02", titulo:"Diseño y permisos",       icon:"📐", desc:"Calcula el área de malla necesaria con la calculadora. Diseña la orientación de los paneles. En Copiapó, consulta la DOM (Dirección de Obras Municipales) para estructuras sobre 3 m de altura." },
  { n:"03", titulo:"Anclajes y estructura",   icon:"🔧", desc:"Instala los perfiles galvanizados con anclajes químicos o mecánicos cada 1,5 m. Verifica nivel y aplomo. Tensiona los cables de acero a 80–100 kg de fuerza. Aplica sellador anticorrosión en todos los puntos de unión." },
  { n:"04", titulo:"Instalación de mallas",   icon:"⬛", desc:"Fija la malla Raschel con zunchos plásticos UV o tensores cada 30 cm. La malla debe quedar tensa sin arrugas. Instala el canal colector inferior con pendiente 1–2% hacia el punto de descarga." },
  { n:"05", titulo:"Plomería y cisterna",     icon:"🪣", desc:"Conecta el canal al bajante con tubo PVC 63–110 mm. Instala el descartador de primeras lluvias antes de la cisterna. La cisterna debe tener tapa hermética, ventilación con malla anti-mosquitos y válvula de rebose." },
  { n:"06", titulo:"Filtración y pruebas",    icon:"🧪", desc:"Instala los filtros en línea según el uso. Prueba el sistema con agua de manguera para verificar sellos. Recoge la primera agua de niebla y llévala a analizar a la SEREMI de Salud (gratuito) antes de consumirla." },
];

// ─── PDF EXPORT ───────────────────────────────────────────────────────────────
function exportPDF({ areaTecho, areaMalla, diasNiebla, personas, litrosDia, litrosAnio, lluvia, total, cisterna, consumoDia, diasCub, costo }) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, margin = 20, col = W - margin * 2;
  let y = 20;

  const gold  = [200, 169, 110];
  const dark  = [26,  18,  8];
  const muted = [120, 96,  64];
  const light = [240, 216, 144];

  // ── Fondo cabecera ──
  doc.setFillColor(...dark);
  doc.rect(0, 0, W, 52, "F");

  // ── Línea dorada superior ──
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.8);
  doc.line(margin, 8, W - margin, 8);

  // ── Título ──
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...gold);
  doc.text("ATRAPANIEBLAS RESIDENCIAL", margin, 24);

  doc.setFontSize(9);
  doc.setTextColor(...muted);
  doc.setFont("helvetica", "normal");
  doc.text("SISTEMA DE CAPTACIÓN HÍDRICA • COPIAPÓ, ATACAMA", margin, 32);

  doc.setFontSize(8);
  doc.text(`Informe generado el ${new Date().toLocaleDateString("es-CL", { day:"2-digit", month:"long", year:"numeric" })}`, margin, 40);

  doc.setDrawColor(...gold);
  doc.setLineWidth(0.4);
  doc.line(margin, 48, W - margin, 48);

  y = 62;

  // ── Sección: Parámetros ──
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.text("PARÁMETROS INGRESADOS", margin, y);
  y += 6;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 60, y);
  y += 8;

  const params = [
    ["Área de techo disponible",       `${areaTecho} m²`],
    ["Área de paneles de malla",       `${areaMalla} m²`],
    ["Días de niebla estimados al año",`${diasNiebla} días`],
    ["Personas en el hogar",           `${personas} personas`],
  ];

  params.forEach(([lbl, val]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...muted);
    doc.text(lbl, margin, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...dark);
    doc.text(val, margin + 90, y);
    y += 7;
  });

  y += 8;

  // ── Sección: Resultados ──
  doc.setFillColor(245, 240, 228);
  doc.roundedRect(margin, y - 4, col, 62, 3, 3, "F");
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y - 4, col, 62, 3, 3, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.text("RESULTADOS ESTIMADOS", margin + 6, y + 5);
  y += 14;

  const results = [
    ["Captación de niebla por día de niebla",  `${litrosDia.toFixed(0)} L/día`],
    ["Captación total de niebla al año",        `${Math.round(litrosAnio).toLocaleString("es-CL")} L/año`],
    ["Captación de lluvia al año",              `${Math.round(lluvia).toLocaleString("es-CL")} L/año`],
    ["PRODUCCIÓN TOTAL ANUAL",                  `${Math.round(total).toLocaleString("es-CL")} L/año`],
  ];

  results.forEach(([lbl, val], i) => {
    const isBold = i === 3;
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setFontSize(isBold ? 10 : 9);
    doc.setTextColor(...(isBold ? dark : muted));
    doc.text(lbl, margin + 6, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...(isBold ? gold : dark));
    doc.text(val, W - margin - 6, y, { align: "right" });
    if (isBold) {
      doc.setDrawColor(...gold);
      doc.setLineWidth(0.2);
      doc.line(margin + 6, y + 2, W - margin - 6, y + 2);
    }
    y += 9;
  });

  y += 14;

  // ── Sección: Dimensionamiento ──
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.text("DIMENSIONAMIENTO RECOMENDADO", margin, y);
  y += 6;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 80, y);
  y += 8;

  const sizing = [
    ["Consumo básico del hogar",         `${consumoDia.toLocaleString("es-CL")} L/día   (${personas} personas × 80 L)`],
    ["Capacidad de cisterna sugerida",   `${cisterna.toLocaleString("es-CL")} L   (30 días de autonomía)`],
    ["Cobertura hídrica estimada",       `~${diasCub}% del año cubierto con agua captada`],
    ["Costo estimado de instalación",    `$${costo.toLocaleString("es-CL")} CLP   (materiales + mano de obra)`],
  ];

  sizing.forEach(([lbl, val]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...muted);
    doc.text(lbl, margin, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...dark);
    const lines = doc.splitTextToSize(val, col - 90);
    doc.text(lines, margin + 90, y);
    y += 8;
  });

  y += 10;

  // ── Nota técnica ──
  doc.setFillColor(252, 248, 224);
  doc.setDrawColor(160, 160, 48);
  doc.setLineWidth(0.3);
  const noteLines = doc.splitTextToSize(
    "⚠ NOTA: Los cálculos son estimativos. La niebla en Copiapó varía significativamente por año y por sector. Se recomienda instalar un pluviómetro y llevar registro durante los primeros 12 meses para ajustar el dimensionamiento del sistema.",
    col - 10
  );
  const noteH = noteLines.length * 5 + 10;
  doc.roundedRect(margin, y, col, noteH, 2, 2, "FD");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(100, 96, 20);
  doc.text(noteLines, margin + 5, y + 7);
  y += noteH + 12;

  // ── Sección: Componentes ──
  if (y > 220) { doc.addPage(); y = 20; }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.text("COMPONENTES DEL SISTEMA", margin, y);
  y += 6;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 70, y);
  y += 8;

  componentData.forEach(comp => {
    if (y > 250) { doc.addPage(); y = 20; }

    // barra de color lateral
    const [r, g, b] = comp.color.match(/\w\w/g).map(h => parseInt(h, 16));
    doc.setFillColor(r, g, b);
    doc.rect(margin, y - 1, 2, 18, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...dark);
    doc.text(comp.nombre, margin + 6, y + 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...muted);
    const matLines = doc.splitTextToSize(`Material: ${comp.material}`, col - 8);
    doc.text(matLines, margin + 6, y + 10);
    doc.text(`Rendimiento: ${comp.rendimiento}`, margin + 6, y + 15 + (matLines.length - 1) * 4);

    y += 22 + (matLines.length - 1) * 4;
  });

  y += 6;

  // ── Pasos de instalación ──
  if (y > 200) { doc.addPage(); y = 20; }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.text("GUÍA DE INSTALACIÓN", margin, y);
  y += 6;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 55, y);
  y += 8;

  installSteps.forEach(step => {
    if (y > 255) { doc.addPage(); y = 20; }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...gold);
    doc.text(`PASO ${step.n}  ${step.titulo}`, margin, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...muted);
    const lines = doc.splitTextToSize(step.desc, col - 4);
    doc.text(lines, margin + 4, y);
    y += lines.length * 4.5 + 5;
  });

  // ── Footer ──
  const pages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFillColor(...dark);
    doc.rect(0, 284, W, 13, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...muted);
    doc.text("SISTEMA ATRAPANIEBLAS COPIAPÓ  •  USO DOMÉSTICO  •  REGIÓN DE ATACAMA", margin, 291);
    doc.text(`Página ${i} / ${pages}`, W - margin, 291, { align: "right" });
  }

  doc.save(`atrapanieblas-copiapo-${new Date().toISOString().slice(0,10)}.pdf`);
}

// ─── COMPONENTES UI ───────────────────────────────────────────────────────────
function ThemeToggle({ dark, onToggle, T }) {
  return (
    <button onClick={onToggle} title={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      style={{ display:"flex", alignItems:"center", gap:"8px", background:T.switchBg, border:`1px solid ${T.borderAccent}`, borderRadius:"999px", padding:"5px 12px 5px 6px", cursor:"pointer", transition:"all 0.35s ease", fontFamily:"'Courier New', monospace" }}>
      <div style={{ width:"34px", height:"18px", borderRadius:"999px", background:T.switchTrack, position:"relative", transition:"background 0.35s ease", border:`1px solid ${T.accent}55` }}>
        <div style={{ position:"absolute", top:"2px", left:dark?"16px":"2px", width:"12px", height:"12px", borderRadius:"50%", background:T.accent, transition:"left 0.3s ease", boxShadow:`0 0 6px ${T.accent}99` }} />
      </div>
      <span style={{ fontSize:"15px", lineHeight:1 }}>{T.moonSun}</span>
      <span style={{ fontSize:"9px", letterSpacing:"1.5px", color:T.labelColor, fontWeight:700 }}>{T.modeLabel}</span>
    </button>
  );
}

function Tab({ label, active, onClick, T }) {
  return (
    <button onClick={onClick} style={{ padding:"10px 22px", background:active?T.accent:"transparent", color:active?T.accentText:T.accent, border:active?"none":`1px solid ${T.accent}44`, borderRadius:"4px", cursor:"pointer", fontFamily:"'Courier New', monospace", fontSize:"12px", fontWeight:"700", letterSpacing:"2px", textTransform:"uppercase", transition:"all 0.2s" }}>
      {label}
    </button>
  );
}

function Meter({ label, value, unit, color, T }) {
  return (
    <div style={{ marginBottom:"18px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
        <span style={{ fontSize:"12px", color:T.textMuted, letterSpacing:"1px" }}>{label}</span>
        <span style={{ fontSize:"14px", fontWeight:"700", color:T.textPrimary }}>{value} <span style={{ fontSize:"11px", color:T.textMuted }}>{unit}</span></span>
      </div>
      <div style={{ height:"6px", background:T.meterBg, borderRadius:"3px" }}>
        <div style={{ height:"100%", width:`${Math.min(100,(value/(unit==="L/día"?200:5000))*100)}%`, background:color, borderRadius:"3px", transition:"width 0.5s ease" }} />
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark]           = useState(true);
  const T                         = dark ? DARK : LIGHT;
  const [activeTab, setActiveTab] = useState("Sistema");
  const [areaTecho, setAreaTecho] = useState(60);
  const [areaMalla, setAreaMalla] = useState(12);
  const [diasNiebla,setDiasNiebla]= useState(80);
  const [personas,  setPersonas]  = useState(4);
  const [selComp,   setSelComp]   = useState(null);
  const [animIn,    setAnimIn]    = useState(true);
  const [pdfLoading,setPdfLoading]= useState(false);

  useEffect(() => {
    setAnimIn(false);
    const t = setTimeout(() => setAnimIn(true), 60);
    return () => clearTimeout(t);
  }, [activeTab]);

  const litrosDia  = areaMalla * 5;
  const litrosAnio = litrosDia * diasNiebla;
  const lluvia     = areaTecho * 0.015 * 0.85;
  const total      = litrosAnio + lluvia;
  const consumoDia = personas * 80;
  const diasCub    = Math.round((total / consumoDia) / 3.65);
  const cisterna   = Math.round(consumoDia * 30);
  const costo      = Math.round(areaMalla * 18000 + 120000 + cisterna * 0.8);

  const handlePDF = () => {
    setPdfLoading(true);
    setTimeout(() => {
      exportPDF({ areaTecho, areaMalla, diasNiebla, personas, litrosDia, litrosAnio, lluvia, total, cisterna, consumoDia, diasCub, costo });
      setPdfLoading(false);
    }, 100);
  };

  const card = (extra = {}) => ({ background:T.surface, border:`1px solid ${T.border}`, borderRadius:"8px", padding:"20px", transition:"background 0.35s ease, border-color 0.35s ease", ...extra });
  const lbl  = { fontSize:"10px", letterSpacing:"3px", color:T.labelColor, marginBottom:"24px" };

  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:"'Courier New', monospace", color:T.textSecond, transition:"background 0.4s ease, color 0.4s ease" }}>

      {/* ── HEADER ── */}
      <div style={{ background:T.headerBg, borderBottom:`1px solid ${T.headerBorder}`, padding:"32px 40px 24px", position:"relative", overflow:"hidden", transition:"background 0.4s ease" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:T.glow, pointerEvents:"none" }} />

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"12px", marginBottom:"8px" }}>
          <div style={{ fontSize:"10px", letterSpacing:"4px", color:T.labelColor }}>SISTEMA DE CAPTACIÓN HÍDRICA • COPIAPÓ, ATACAMA</div>
          <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
            {/* PDF Button */}
            <button onClick={handlePDF} disabled={pdfLoading}
              style={{ display:"flex", alignItems:"center", gap:"7px", background:pdfLoading?"#6a5030":T.accent, color:pdfLoading?"#b8a080":T.accentText, border:"none", borderRadius:"999px", padding:"6px 14px", cursor:pdfLoading?"wait":"pointer", fontFamily:"'Courier New', monospace", fontSize:"9px", fontWeight:"700", letterSpacing:"1.5px", transition:"all 0.2s", opacity:pdfLoading?0.7:1 }}>
              <span style={{ fontSize:"13px" }}>📄</span>
              {pdfLoading ? "GENERANDO..." : "EXPORTAR PDF"}
            </button>
            <ThemeToggle dark={dark} onToggle={() => setDark(d => !d)} T={T} />
          </div>
        </div>

        <h1 style={{ margin:"0 0 4px 0", fontSize:"clamp(20px,4vw,32px)", fontWeight:"700", color:T.textPrimary, letterSpacing:"1px" }}>
          ATRAPANIEBLAS RESIDENCIAL
        </h1>
        <p style={{ margin:"0", fontSize:"13px", color:T.textMuted, lineHeight:"1.6" }}>
          Diseña y calcula tu propio sistema de captación de camanchaca y aguas lluvia para techo doméstico
        </p>

        <div style={{ display:"flex", gap:"12px", marginTop:"20px", flexWrap:"wrap" }}>
          {[{label:"Lluvia anual",val:"~15 mm"},{label:"Días de niebla",val:"60–120/año"},{label:"Altitud",val:"391 m.s.n.m."},{label:"Viento dominante",val:"S–SO"}].map(b=>(
            <div key={b.label} style={{ padding:"6px 14px", border:`1px solid ${T.badgeBorder}`, borderRadius:"3px", background:T.badgeBg, transition:"all 0.35s ease" }}>
              <div style={{ fontSize:"9px", color:T.labelColor, letterSpacing:"2px" }}>{b.label}</div>
              <div style={{ fontSize:"13px", color:T.accent, fontWeight:"700" }}>{b.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{ padding:"20px 40px 0", display:"flex", gap:"8px", flexWrap:"wrap", borderBottom:`1px solid ${T.tabsBorder}` }}>
        {tabs.map(t => <Tab key={t} label={t} active={activeTab===t} onClick={()=>setActiveTab(t)} T={T} />)}
      </div>

      {/* ── CONTENT ── */}
      <div style={{ padding:"32px 40px", opacity:animIn?1:0, transition:"opacity 0.3s ease" }}>

        {/* ══ SISTEMA ══ */}
        {activeTab==="Sistema" && (
          <div>
            <div style={{ ...card(), marginBottom:"32px" }}>
              <div style={{ textAlign:"center", fontSize:"10px", letterSpacing:"3px", color:T.labelColor, marginBottom:"24px" }}>ESQUEMA DEL SISTEMA</div>
              <div style={{ display:"flex", alignItems:"stretch", justifyContent:"center", gap:"0", flexWrap:"wrap" }}>
                {[
                  {icon:"🌫️",label:"Camanchaca",   sub:"Viento sur-suroeste",color:"#7ea8be"},
                  {arrow:true},
                  {icon:"⬛",label:"Panel Malla",   sub:"Raschel 35–50%",    color:"#5a7a8a"},
                  {arrow:true},
                  {icon:"🌊",label:"Canal Colector",sub:"PVC / Aluminio",    color:"#5a8a7a"},
                  {arrow:true},
                  {icon:"🔄",label:"Descartador",   sub:"Primeras lluvias",  color:"#8a5a5a"},
                  {arrow:true},
                  {icon:"🪣",label:"Cisterna",      sub:"HDPE opaco",        color:"#6a5a8a"},
                  {arrow:true},
                  {icon:"💧",label:"Filtración",    sub:"Sedimento + UV",    color:"#3a7a9a"},
                ].map((item,i)=> item.arrow
                  ? <div key={i} style={{display:"flex",alignItems:"center",padding:"0 4px",color:T.accent+"44",fontSize:"20px"}}>→</div>
                  : <div key={i} style={{textAlign:"center",padding:"16px 12px",background:item.color+"22",border:`1px solid ${item.color}44`,borderRadius:"6px",minWidth:"90px",flex:"0 0 auto"}}>
                      <div style={{fontSize:"28px",marginBottom:"8px"}}>{item.icon}</div>
                      <div style={{fontSize:"11px",color:T.textPrimary,fontWeight:"700",marginBottom:"4px"}}>{item.label}</div>
                      <div style={{fontSize:"9px",color:T.textFaint}}>{item.sub}</div>
                    </div>
                )}
              </div>
              <div style={{textAlign:"center",marginTop:"20px",padding:"12px",background:T.rainBg,border:`1px solid ${T.rainBorder}`,borderRadius:"6px"}}>
                <span style={{fontSize:"10px",letterSpacing:"2px",color:T.rainLabel}}>+ CAPTACIÓN LLUVIA: </span>
                <span style={{fontSize:"12px",color:T.rainText}}>Superficie de techo → Canal de canaleta existente → (Descartador) → Cisterna</span>
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px,1fr))",gap:"20px"}}>
              {[
                {titulo:"¿Cómo funciona la captación de niebla?", color:"#7ea8be", contenido:"La camanchaca es una niebla baja del Pacífico que llega a Copiapó por vientos del sur. Las microgotas (5–40 µm) colisionan con la malla y se unen hasta que su peso vence la tensión superficial y gotean. Con una malla de 12 m², puedes captar hasta 60 L en un buen día de niebla."},
                {titulo:"¿Por qué también captar lluvia?",         color:"#5a8a3a", contenido:"Aunque Copiapó recibe solo ~15 mm/año de lluvia, eventos El Niño pueden triplicar esa cifra. Un techo de 60 m² puede captar hasta 900 L en un año normal y 3.000–4.000 L en año Niño. Es agua que de otro modo se pierde."},
                {titulo:"Calidad del agua captada",                color:T.accent,  contenido:"El agua de niebla es muy pura (similar a agua destilada). La de lluvia puede contener polvo del desierto. Ambas requieren análisis antes del consumo humano. Para riego y sanitarios, generalmente no requiere tratamiento. La SEREMI de Salud analiza muestras gratuitamente."},
                {titulo:"Condiciones óptimas en Copiapó",          color:"#8a5a8a", contenido:"La niebla es más frecuente en invierno (mayo–agosto) entre las 6:00 y 10:00 hrs. Las mejores ubicaciones son sectores elevados como Cerro Los Peinetas o la Periferia Norte. Las mallas orientadas al sur-suroeste (220–250°) captan un 30–40% más de agua."},
              ].map(c=>(
                <div key={c.titulo} style={card()}>
                  <div style={{width:"32px",height:"3px",background:c.color,borderRadius:"2px",marginBottom:"14px"}}/>
                  <h3 style={{margin:"0 0 12px 0",fontSize:"13px",color:T.textPrimary,fontWeight:"700"}}>{c.titulo}</h3>
                  <p style={{margin:0,fontSize:"12px",color:T.textMuted,lineHeight:"1.8"}}>{c.contenido}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ CALCULADORA ══ */}
        {activeTab==="Calculadora" && (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px,1fr))",gap:"32px"}}>
            <div>
              <div style={lbl}>PARÁMETROS DE TU SISTEMA</div>
              {[
                {label:"Área de techo disponible (m²)", value:areaTecho,set:setAreaTecho,min:10,max:200,step:5},
                {label:"Área de paneles de malla (m²)", value:areaMalla,set:setAreaMalla,min:2,max:100,step:1},
                {label:"Días de niebla estimados al año",value:diasNiebla,set:setDiasNiebla,min:20,max:150,step:5},
                {label:"Personas en el hogar",           value:personas,set:setPersonas,min:1,max:12,step:1},
              ].map(inp=>(
                <div key={inp.label} style={{marginBottom:"24px"}}>
                  <label style={{fontSize:"10px",letterSpacing:"2px",color:T.labelColor,textTransform:"uppercase",display:"block",marginBottom:"6px"}}>{inp.label}</label>
                  <div style={{display:"flex",gap:"12px",alignItems:"center"}}>
                    <input type="range" min={inp.min} max={inp.max} step={inp.step} value={inp.value} onChange={e=>inp.set(Number(e.target.value))} style={{flex:1,accentColor:T.accent}}/>
                    <input type="number" value={inp.value} onChange={e=>inp.set(Number(e.target.value))} style={{width:"70px",background:T.inputBg,border:`1px solid ${T.inputBorder}`,color:T.inputColor,padding:"8px 10px",fontFamily:"'Courier New', monospace",fontSize:"16px",borderRadius:"4px",boxSizing:"border-box"}}/>
                  </div>
                </div>
              ))}
              <div style={{...card({padding:"16px"}),background:T.surface2}}>
                <div style={{fontSize:"10px",letterSpacing:"2px",color:T.labelColor,marginBottom:"12px"}}>REFERENCIA COPIAPÓ</div>
                <div style={{fontSize:"11px",color:T.textMuted,lineHeight:"1.9"}}>
                  • Rendimiento niebla: <span style={{color:T.accent}}>3–10 L/m²/día</span> (prom. 5)<br/>
                  • Días niebla promedio: <span style={{color:T.accent}}>60–120/año</span><br/>
                  • Lluvia anual: <span style={{color:T.accent}}>15 mm</span> (año normal)<br/>
                  • Eficiencia canaleta: <span style={{color:T.accent}}>85%</span>
                </div>
              </div>
            </div>

            <div>
              <div style={lbl}>RESULTADOS ESTIMADOS</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"24px"}}>
                {[
                  {label:"Captación niebla/día",val:litrosDia.toFixed(0),              unit:"L/día",color:"#7ea8be"},
                  {label:"Captación niebla/año",val:Math.round(litrosAnio).toLocaleString("es-CL"),unit:"L/año",color:"#5a9abe"},
                  {label:"Captación lluvia/año", val:Math.round(lluvia).toLocaleString("es-CL"),    unit:"L/año",color:"#5a8a3a"},
                  {label:"Total agua/año",        val:Math.round(total).toLocaleString("es-CL"),     unit:"L/año",color:T.accent},
                ].map(r=>(
                  <div key={r.label} style={{...card({padding:"16px"}),border:`1px solid ${r.color}44`}}>
                    <div style={{fontSize:"9px",letterSpacing:"2px",color:T.labelColor,marginBottom:"8px"}}>{r.label}</div>
                    <div style={{fontSize:"clamp(18px,3vw,28px)",fontWeight:"700",color:r.color}}>{r.val}</div>
                    <div style={{fontSize:"10px",color:T.textFaint}}>{r.unit}</div>
                  </div>
                ))}
              </div>

              <Meter label="Captación diaria en días de niebla" value={Math.round(litrosDia)} unit="L/día" color="#7ea8be" T={T}/>
              <Meter label="Producción anual total" value={Math.round(total/100)*100} unit="L/año" color={T.accent} T={T}/>

              <div style={{...card({padding:"20px"}),border:`1px solid ${T.borderAccent}`,marginTop:"8px"}}>
                <div style={{fontSize:"10px",letterSpacing:"2px",color:T.labelColor,marginBottom:"16px"}}>DIMENSIONAMIENTO RECOMENDADO</div>
                {[
                  {label:"Cisterna sugerida",        val:`${cisterna.toLocaleString("es-CL")} L`,note:"30 días de consumo básico"},
                  {label:"Consumo básico hogar",      val:`${consumoDia.toLocaleString("es-CL")} L/día`,note:`${personas} personas × 80 L`},
                  {label:"Días anuales cubiertos",    val:`~${diasCub}%`,note:"del año con agua captada"},
                  {label:"Costo estimado instalación",val:`$${costo.toLocaleString("es-CL")} CLP`,note:"materiales + mano de obra"},
                ].map(r=>(
                  <div key={r.label} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"10px 0",borderBottom:`1px solid ${T.border}`}}>
                    <div>
                      <div style={{fontSize:"11px",color:T.textMuted}}>{r.label}</div>
                      <div style={{fontSize:"9px",color:T.textFaint}}>{r.note}</div>
                    </div>
                    <div style={{fontSize:"16px",fontWeight:"700",color:T.textPrimary}}>{r.val}</div>
                  </div>
                ))}
              </div>

              {/* PDF CTA dentro de calculadora */}
              <button onClick={handlePDF} disabled={pdfLoading}
                style={{ marginTop:"16px", width:"100%", padding:"14px", background:T.accent, color:T.accentText, border:"none", borderRadius:"6px", cursor:pdfLoading?"wait":"pointer", fontFamily:"'Courier New', monospace", fontSize:"12px", fontWeight:"700", letterSpacing:"2px", transition:"all 0.2s", opacity:pdfLoading?0.7:1, display:"flex", alignItems:"center", justifyContent:"center", gap:"8px" }}>
                <span>📄</span> {pdfLoading ? "GENERANDO PDF..." : "EXPORTAR MI CÁLCULO COMO PDF"}
              </button>

              <div style={{marginTop:"12px",padding:"12px",background:T.noteBg,border:`1px solid ${T.noteBorder}`,borderRadius:"6px"}}>
                <span style={{fontSize:"10px",color:T.noteLabel,letterSpacing:"1px"}}>⚠ NOTA: </span>
                <span style={{fontSize:"10px",color:T.noteText}}>Los cálculos son estimativos. La niebla en Copiapó varía significativamente por año y por sector. Instalar un pluviómetro y llevar registro los primeros 12 meses.</span>
              </div>
            </div>
          </div>
        )}

        {/* ══ COMPONENTES ══ */}
        {activeTab==="Componentes" && (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px,1fr))",gap:"16px"}}>
            {componentData.map(comp=>(
              <div key={comp.id} onClick={()=>setSelComp(selComp?.id===comp.id?null:comp)}
                style={{background:selComp?.id===comp.id?comp.color+"1a":T.surface,border:`1px solid ${comp.color}${selComp?.id===comp.id?"88":"44"}`,borderRadius:"8px",padding:"20px",cursor:"pointer",transition:"all 0.2s",gridColumn:selComp?.id===comp.id?"1 / -1":"auto"}}>
                <div style={{fontSize:"32px",marginBottom:"12px"}}>{comp.icon}</div>
                <div style={{fontSize:"13px",fontWeight:"700",color:T.textPrimary,marginBottom:"8px"}}>{comp.nombre}</div>
                <div style={{fontSize:"10px",letterSpacing:"1px",color:comp.color,marginBottom:"12px"}}>{comp.rendimiento}</div>
                <div style={{fontSize:"11px",color:T.textMuted,lineHeight:"1.6"}}>{comp.material}</div>
                {selComp?.id===comp.id && (
                  <div style={{marginTop:"20px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"}}>
                    {[{t:"FUNCIÓN",v:comp.funcion},{t:"💡 CONSEJO DE INSTALACIÓN",v:comp.tips}].map(s=>(
                      <div key={s.t} style={{background:T.surface2,borderRadius:"6px",padding:"16px"}}>
                        <div style={{fontSize:"9px",letterSpacing:"2px",color:T.labelColor,marginBottom:"8px"}}>{s.t}</div>
                        <p style={{margin:0,fontSize:"12px",color:T.textMuted,lineHeight:"1.8"}}>{s.v}</p>
                      </div>
                    ))}
                  </div>
                )}
                {selComp?.id!==comp.id && <div style={{marginTop:"12px",fontSize:"9px",color:T.textFaint,letterSpacing:"1px"}}>Clic para detalles →</div>}
              </div>
            ))}
          </div>
        )}

        {/* ══ INSTALACIÓN ══ */}
        {activeTab==="Instalación" && (
          <div>
            <div style={lbl}>GUÍA PASO A PASO — INSTALACIÓN EN COPIAPÓ</div>
            <div style={{position:"relative"}}>
              <div style={{position:"absolute",left:"32px",top:0,bottom:0,width:"1px",background:`linear-gradient(180deg, ${T.accent} 0%, ${T.accent}22 100%)`}}/>
              {installSteps.map(step=>(
                <div key={step.n} style={{display:"flex",gap:"24px",marginBottom:"32px",position:"relative"}}>
                  <div style={{minWidth:"64px",display:"flex",flexDirection:"column",alignItems:"center"}}>
                    <div style={{width:"40px",height:"40px",background:T.surface,border:`1px solid ${T.accent}`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",zIndex:1}}>{step.icon}</div>
                    <div style={{fontSize:"9px",color:T.textFaint,marginTop:"4px",letterSpacing:"1px"}}>PASO {step.n}</div>
                  </div>
                  <div style={{flex:1,...card({padding:"20px"}),marginTop:"4px"}}>
                    <h3 style={{margin:"0 0 12px 0",fontSize:"15px",color:T.textPrimary,fontWeight:"700"}}>{step.titulo}</h3>
                    <p style={{margin:0,fontSize:"12px",color:T.textMuted,lineHeight:"1.9"}}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{...card(),border:"1px solid #5a8a7a44",marginTop:"16px"}}>
              <div style={{width:"32px",height:"3px",background:"#5a8a7a",borderRadius:"2px",marginBottom:"16px"}}/>
              <h3 style={{margin:"0 0 16px 0",fontSize:"14px",color:T.textPrimary}}>MANTENIMIENTO ANUAL</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px,1fr))",gap:"16px"}}>
                {[
                  {freq:"Mensual",   tareas:"Limpiar malla con agua a presión media. Revisar tensión de cables. Verificar pendiente del canal."},
                  {freq:"Semestral", tareas:"Limpiar cisterna con solución clorada (1 L cloro/1.000 L agua). Reemplazar prefiltros de sedimento."},
                  {freq:"Anual",     tareas:"Inspección estructural completa. Reemplazar filtro de carbón activado. Análisis de calidad del agua almacenada."},
                ].map(m=>(
                  <div key={m.freq} style={{background:T.surface2,borderRadius:"6px",padding:"16px"}}>
                    <div style={{fontSize:"11px",fontWeight:"700",color:"#5a9a7a",letterSpacing:"2px",marginBottom:"8px"}}>{m.freq.toUpperCase()}</div>
                    <p style={{margin:0,fontSize:"11px",color:T.textMuted,lineHeight:"1.8"}}>{m.tareas}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{...card(),marginTop:"20px"}}>
              <div style={{fontSize:"10px",letterSpacing:"2px",color:T.labelColor,marginBottom:"12px"}}>RECURSOS Y CONTACTOS EN COPIAPÓ</div>
              {[
                "SEREMI de Salud Atacama — Análisis de agua gratuito: Av. Matta 460, Copiapó",
                "DOM (Dirección de Obras Municipales) — Permisos de construcción: Plaza de Armas s/n",
                "Universidad de Atacama — Laboratorio de Recursos Hídricos (asesoría técnica)",
                "Referencia técnica: Fog Collection Manual, FogQuest (fogquest.org)",
              ].map((r,i)=>(
                <div key={i} style={{padding:"8px 0",borderBottom:i<3?`1px solid ${T.border}`:"none",fontSize:"11px",color:T.textMuted}}>
                  <span style={{color:`${T.accent}66`,marginRight:"8px"}}>→</span>{r}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── FOOTER ── */}
      <div style={{padding:"24px 40px",borderTop:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"8px"}}>
        <span style={{fontSize:"9px",color:T.textXfaint,letterSpacing:"2px"}}>SISTEMA ATRAPANIEBLAS COPIAPÓ</span>
        <span style={{fontSize:"9px",color:T.textXfaint,letterSpacing:"2px"}}>USO DOMÉSTICO • REGIÓN DE ATACAMA</span>
      </div>
    </div>
  );
}
