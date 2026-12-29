"use client";
import { useId, useState } from "react";
import { ArrowRight, Check, Copy, MessageCircle, Sparkles, CheckCircle2, Clock3, Link2, Layers3, ShoppingBag, Circle } from "lucide-react";
import { businessPrompt, downloadSeconds, funnelCounts, taskHours, whatsappLink, type ExperienceKind } from "@/data/article-experiences";

const number = (n: number, digits = 1) => n.toLocaleString("es-PE", { maximumFractionDigits: digits });
function CopyButton({ text, label = "Copiar resultado" }: { text: string; label?: string }) {
  const [status, setStatus] = useState({ text: "", message: "" });
  return <div className="lab-copy"><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setStatus({ text, message: "Copiado. Ya puedes pegarlo." }); } catch { setStatus({ text, message: "No se pudo copiar. Selecciona el texto para copiarlo manualmente." }); } }}><Copy size={15} />{label}</button><span role="status">{status.text === text ? status.message : ""}</span></div>;
}
function Slider({ label, value, onChange, min, max, step = 1, unit = "" }: { label: string; value: number; onChange: (value: number) => void; min: number; max: number; step?: number; unit?: string }) {
  const id = useId();
  return <label className="lab-slider" htmlFor={id}><span>{label}<output htmlFor={id}>{number(value)}{unit}</output></span><input id={id} type="range" min={min} max={max} step={step} value={value} onChange={event => onChange(Number(event.target.value))} /><span className="lab-range-ends"><span>{min}{unit}</span><span>{max}{unit}</span></span></label>;
}
function WhatsappExample() {
  const [phone, setPhone] = useState("51924488034"), [message, setMessage] = useState("Hola, me interesa una página web para mi negocio. ¿Qué información necesitan para cotizar?");
  const link = whatsappLink(phone, message);
  return <div className="lab-split"><div><label className="play-field">Número con código de país<input type="tel" value={phone} maxLength={24} onChange={event => setPhone(event.target.value)} aria-invalid={!link} autoComplete="off" /><span className="play-note">Ejemplo: 51 + número de negocio de Perú.</span></label><label className="play-field">Mensaje que verá tu cliente<textarea rows={4} maxLength={700} value={message} onChange={event => setMessage(event.target.value)} /></label>{!link && <p role="status">Revisa el número: entre 8 y 15 dígitos, incluyendo país, sin letras ni un cero inicial.</p>}</div><div className="lab-chat"><div className="lab-chat-header"><MessageCircle size={20} /><span>Vista previa del mensaje<small>El cliente puede editarlo antes de enviar</small></span></div><p className="lab-chat-bubble">{message.trim() || "Escribe tu mensaje para ver cómo empieza la conversación."}<Check size={15} /></p><div className="lab-link-preview"><Link2 size={15} /><code>{link || "El enlace aparecerá al corregir el número."}</code></div>{link && <CopyButton text={link} label="Copiar mi enlace" />}</div></div>;
}
function PromptExample() {
  const [task, setTask] = useState("preparar tres ideas de contenido para presentar mi servicio"), [audience, setAudience] = useState("personas que están comparando proveedores"), [facts, setFacts] = useState("Atendemos en Lima. Primero evaluamos la necesidad y después enviamos una propuesta."), [format, setFormat] = useState("Tres propuestas con título, texto breve y una pregunta final");
  const prompt = businessPrompt(task, audience, facts, format);
  return <div className="lab-split"><div><label className="play-field">¿Qué quieres preparar?<input type="text" value={task} maxLength={200} onChange={e => setTask(e.target.value)} /></label><label className="play-field">¿Para quién?<input type="text" value={audience} maxLength={180} onChange={e => setAudience(e.target.value)} /></label><label className="play-field">Datos que sí puedes confirmar<textarea value={facts} rows={3} maxLength={800} onChange={e => setFacts(e.target.value)} /></label><label className="play-field">Formato<select value={format} onChange={e => setFormat(e.target.value)}><option>Tres propuestas con título, texto breve y una pregunta final</option><option>Una respuesta de WhatsApp de hasta 80 palabras</option><option>Una tabla con cinco ideas y su objetivo</option></select></label></div><div className="lab-prompt"><span className="lab-preview-label"><Sparkles size={16} /> Tu prompt, listo para revisar</span><pre>{prompt}</pre><CopyButton text={prompt} label="Copiar el prompt" /></div></div>;
}
function SavingsExample() {
  const [times, setTimes] = useState(60), [minutes, setMinutes] = useState(5), [percent, setPercent] = useState(50);
  const result = taskHours(times, minutes, percent);
  return <div className="lab-split"><div><Slider label="Veces por semana" min={1} max={300} value={times} onChange={setTimes} /><Slider label="Minutos por vez" min={1} max={30} value={minutes} onChange={setMinutes} unit=" min" /><Slider label="Parte que imaginas reducir" min={0} max={100} step={5} value={percent} onChange={setPercent} unit="%" /></div><div className="lab-metric"><Clock3 size={28} /><span>Tiempo que podrías dejar de dedicar a esta tarea</span><strong>{number(result.saved)}<small>h / semana</small></strong><div className="lab-bar" role="img" aria-label={`${percent}% del tiempo actual`}><span style={{ transform: `scaleX(${percent / 100})` }} /></div><dl><div><dt>Tiempo actual</dt><dd>{number(result.total)} h</dd></div><div><dt>Tiempo restante</dt><dd>{number(result.remaining)} h</dd></div></dl><p>Escenario hipotético. No incluye supervisión, construcción ni mantenimiento. Mide un piloto para comprobar el cambio real.</p></div></div>;
}
const outlines = [
  { title: "Cotizar un servicio", icon: MessageCircle, kind: "Landing de servicio", blocks: ["Qué resuelves y para quién", "Ejemplos de tu trabajo", "Qué incluye y cómo funciona", "Dudas frecuentes", "Contacto con el servicio elegido"], note: "Una propuesta principal y una conversación con contexto." },
  { title: "Explorar varios servicios", icon: Layers3, kind: "Web con páginas de servicio", blocks: ["Portada que orienta", "Una página por necesidad distinta", "Proyectos con contexto", "Quién atiende y cómo trabaja", "Contacto desde cada servicio"], note: "Cada servicio tiene espacio para su propia explicación." },
  { title: "Comprar un producto", icon: ShoppingBag, kind: "Tienda online", blocks: ["Catálogo y búsqueda", "Ficha, variantes y disponibilidad", "Carrito y condiciones de entrega", "Pago y validación", "Confirmación y atención posventa"], note: "Necesita funciones operativas, además de contenido." },
];
function StructureExample() {
  const [selected, setSelected] = useState(0), item = outlines[selected];
  return <><div className="play-options lab-choice-row" role="group" aria-label="Objetivo de la página">{outlines.map((option, index) => <button type="button" key={option.title} aria-pressed={selected === index} onClick={() => setSelected(index)}><option.icon size={17} />{option.title}</button>)}</div><div className="lab-browser"><div className="lab-browser-bar"><i /><i /><i /><span>Tu próximo recorrido</span></div><div className="lab-outline" aria-live="polite"><div><span className="lab-preview-label">Un esquema para empezar</span><h3>{item.kind}</h3><p>{item.note}</p></div><ol>{item.blocks.map((block, index) => <li key={block}><span>{index + 1}</span>{block}<ArrowRight size={15} /></li>)}</ol></div></div></>;
}
function FunnelExample() {
  const [visits, setVisits] = useState(1000), [product, setProduct] = useState(60), [cart, setCart] = useState(20), [payment, setPayment] = useState(50), [done, setDone] = useState(60);
  const counts = funnelCounts(visits, [product, cart, payment, done]);
  const names = ["Visitas", "Ven un producto", "Añaden al carrito", "Inician el pago", "Confirman el pedido"];
  return <div className="lab-split"><div><Slider label="Visitas del ejemplo" value={visits} onChange={setVisits} min={100} max={10000} step={100} />{[{ label: "De visita a producto", value: product, change: setProduct }, { label: "De producto a carrito", value: cart, change: setCart }, { label: "De carrito a pago", value: payment, change: setPayment }, { label: "De pago a pedido", value: done, change: setDone }].map(item => <Slider key={item.label} label={item.label} value={item.value} onChange={item.change} min={0} max={100} step={5} unit="%" />)}</div><div className="lab-funnel" aria-live="polite"><span className="lab-preview-label">Recorrido ilustrativo</span>{counts.map((value, index) => <div className="lab-funnel-step" key={names[index]}><div><span>{names[index]}</span><strong>{number(value, 0)}</strong></div><div className="lab-bar"><span style={{ transform: `scaleX(${value / visits})` }} /></div></div>)}<p>Cada paso usa el anterior y redondea personas. Cambiar una tasa en el simulador no provoca ese resultado en una tienda real.</p></div></div>;
}
const checklists: Record<string, string[]> = {
  launch: ["La primera pantalla explica qué hacemos y para quién.", "Probé menú, lectura y campos en un teléfono real.", "Confirmé el número y el mensaje de WhatsApp.", "El formulario llega al destino correcto.", "Las páginas internas abren desde un enlace directo.", "Precios, imágenes y condiciones están aprobados.", "Dominio, accesos y responsable de cambios están definidos.", "Revisé títulos, enlaces, errores e imágenes en la web pública."],
  local: ["Verifiqué si mi negocio cumple los requisitos del Perfil de Empresa.", "El teléfono y los horarios coinciden en web y perfil.", "La dirección o zona de servicio representa la atención real.", "Cada servicio explica qué hacemos y dónde atendemos.", "Las fotografías representan nuestro trabajo y tenemos permiso.", "Existe un responsable de responder reseñas y actualizar datos."],
  booking: ["Cada servicio tiene una duración y un recurso asignado.", "Definimos tiempo entre citas y anticipación mínima.", "El cliente distingue una solicitud de una reserva confirmada.", "Probamos dos solicitudes para un mismo horario.", "Tenemos reglas claras para cancelar y reprogramar.", "La confirmación muestra fecha, servicio y zona horaria.", "Sabemos quién atiende fallos y cambios de agenda."],
  agents: ["La tarea tiene un objetivo y límites por escrito.", "Comparamos primero una solución con reglas conocidas.", "Definimos qué datos puede leer y cuáles no necesita.", "Las acciones con consecuencias tienen revisión apropiada.", "Probamos entradas incompletas y fuera del alcance.", "El equipo puede pausar el flujo y revisar un error.", "Medimos correcciones y trabajo de supervisión en el piloto."],
};
function ChecklistExample({ variant = "launch" }: { variant?: string }) {
  const items = checklists[variant] || checklists.launch;
  const [checked, setChecked] = useState<string[]>([]), remaining = items.filter(item => !checked.includes(item));
  const copied = items.map(item => `${checked.includes(item) ? "[x]" : "[ ]"} ${item}`).join("\n");
  return <><div className="lab-check-summary"><CheckCircle2 size={26} /><div><strong>{checked.length} de {items.length} revisados</strong><span>{remaining.length ? `${remaining.length} puntos para continuar` : "Terminaste esta revisión inicial"}</span></div><div className="lab-bar"><span style={{ transform: `scaleX(${checked.length / items.length})` }} /></div></div><fieldset className="play-checks lab-checklist"><legend className="sr-only">Puntos para revisar</legend>{items.map(item => <label key={item} data-checked={checked.includes(item)}><input type="checkbox" checked={checked.includes(item)} onChange={e => setChecked(e.target.checked ? [...checked, item] : checked.filter(value => value !== item))} /><span>{item}</span></label>)}</fieldset><p className="play-note" role="status">{remaining.length ? `Siguiente pendiente: ${remaining[0]}` : "Puedes compartir el resultado con tu equipo. Esta lista no sustituye una revisión especializada de tu proyecto."}</p><CopyButton text={copied} label="Copiar mi revisión" /></>;
}
function SpeedExample() {
  const [size, setSize] = useState(4), [speed, setSpeed] = useState(10), [optimized, setOptimized] = useState(.8);
  const before = downloadSeconds(size, speed), after = downloadSeconds(optimized, speed);
  return <><div className="lab-speed-controls"><Slider label="Peso actual" value={size} onChange={setSize} min={.5} max={12} step={.5} unit=" MB" /><Slider label="Peso que quieres comparar" value={optimized} onChange={setOptimized} min={.1} max={12} step={.1} unit=" MB" /><Slider label="Velocidad de conexión" value={speed} onChange={setSpeed} min={1} max={100} unit=" Mbps" /></div><div className="lab-speed-results" aria-live="polite">{[{ label: "Descarga actual ideal", time: before, mb: size }, { label: "Descarga comparada ideal", time: after, mb: optimized }].map(item => <div key={item.label}><span>{item.label}</span><strong>{number(item.time, 2)}<small>seg</small></strong><div className="lab-bar"><span style={{ transform: `scaleX(${item.mb / 12})` }} /></div></div>)}</div><p className="play-note">Fórmula: MB × 8 ÷ Mbps. Modelo simplificado sin latencia, caché, compresión, límites del servidor o trabajo del dispositivo. No representa LCP ni una puntuación de velocidad.</p></>;
}
const pipelineStages = ["Nuevo", "En conversación", "Propuesta enviada", "Confirmado"];
function PipelineExample() {
  const [stages, setStages] = useState([0, 1, 2]);
  const contacts = ["Consulta de una cafetería", "Consulta de un taller", "Consulta de una tienda"];
  return <><div className="lab-kanban">{pipelineStages.map((stage, column) => <div className="lab-kanban-column" key={stage}><h3><Circle size={10} fill="currentColor" />{stage}<span>{stages.filter(value => value === column).length}</span></h3>{stages.map((value, index) => value === column && <div className="lab-opportunity" key={contacts[index]}><span>DEMO · {index + 1}</span><strong>{contacts[index]}</strong><p>{["Asignar responsable y responder.", "Aclarar necesidad y acordar el alcance.", "Resolver dudas sobre la propuesta.", "Confirmar condiciones y coordinar el inicio."][column]}</p><button type="button" onClick={() => setStages(stages.map((value, i) => i === index ? Math.min(3, value + 1) : value))} disabled={column === 3}>{column === 3 ? <><Check size={13} /> Confirmado</> : <>Avanzar etapa <ArrowRight size={13} /></>}</button></div>)}</div>)}</div><p className="play-note" role="status">{stages.filter(stage => stage === 3).length} de 3 consultas ficticias confirmadas.</p><button type="button" className="play-action" onClick={() => setStages([0, 1, 2])}>Reiniciar el tablero</button></>;
}
export function ExtraPlayground({ kind, variant }: { kind: ExperienceKind; variant?: string }) {
  switch (kind) {
    case "whatsapp": return <WhatsappExample />;
    case "prompts": return <PromptExample />;
    case "savings": return <SavingsExample />;
    case "structure": return <StructureExample />;
    case "funnel": return <FunnelExample />;
    case "checklist": return <ChecklistExample variant={variant} />;
    case "speed": return <SpeedExample />;
    case "pipeline": return <PipelineExample />;
    default: return null;
  }
}
