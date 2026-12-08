// v6 — somente inglês (decisão de Lucas 11/11). Dados de summoner-study/app/lib/projects.ts, sem fatos novos.
// Jorak: URL correta https://jorakstudio.vercel.app/ (decisão 11/11); nome exibido "Jorak" até Lucas confirmar "Jorak Studio".
import manifest from "./media-manifest.json";

export type Shot = { id: string; w: number; h: number; widths: number[] };
export type Project = {
  n: string;
  slug: string;
  name: string;
  client: string;
  year: string;
  url: string;
  stack: string[];
  tags: ("web" | "motion" | "3d")[];
  kind: string;
  built: string;
  shots: Shot[];
  /** versão 1440p para telas grandes (opcional) */
  hq?: string;
};

const M = manifest as Record<string, Shot[]>;
const P = (p: Omit<Project, "shots">): Project => ({ ...p, shots: M[p.slug] ?? [] });

export const PROJECTS: Project[] = [
  P({
    n: "001", slug: "yuun", name: "Yuun", client: "Yuun — MMV editor", year: "2026",
    url: "https://yuun.online/", stack: ["React", "TS", "Vite", "Canvas 2D", "GSAP"], tags: ["web", "motion"],
    kind: "Commission · an MMV editor's portfolio cut like a timeline",
    built: "A torn-paper hero over an anime sky that opens as you scroll, a timecode scrubber driving the featured edits, view counts per platform, commissions and socials — in EN, FR and PT."
  }),
  P({
    n: "002", slug: "daniel", name: "Daniel Does Graphics", client: "Daniel — motion designer & animator", year: "2026",
    url: "https://danieldoesgraphics.com/", stack: ["React", "TS", "Vite", "GSAP", "ScrollTrigger", "Lenis"], tags: ["web", "motion"],
    kind: "Commission · an animator's portfolio printed like a comic book",
    built: "A comic issue that prints itself on load, then halftone panels, speed lines and splash pages carry the scroll: series of edits with their own players, a rigging breakdown, socials and open commissions."
  }),
  P({
    n: "003", slug: "aizawa", name: "Aizawa Studio", client: "Aizawa — MMV animator & editor", year: "2026",
    url: "https://aizawastudio.vercel.app/", stack: ["React", "TS", "Vite", "Three.js", "GSAP", "Lenis", "Blender", "Node.js"], tags: ["web", "motion", "3d"],
    kind: "Commission · MMV editor portfolio with a private admin",
    built: "A lit door opens onto a real-time 3D corridor: every framed cover is an edit with its own sheet and player, an EXIT sign leads to a forest footer, plus a commissions form, a projects archive and an admin for the client to publish releases.",
  }),
  P({
    n: "004", slug: "danz", name: "DanZ Editor", client: "DanZ — video editor & motion", year: "2026",
    url: "https://danzeditor.vercel.app/", stack: ["React", "TS", "Vite", "Three.js", "GSAP", "Lenis", "Node.js"], tags: ["web", "motion", "3d"],
    kind: "Commission · video editor portfolio with a private admin",
    built: "Retro VHS world in real-time 3D: tapes on a counter play muted previews on a CRT, a glitch tab intro, a tape library, commissions form and an admin for the client to publish on his own.",
  }),
  P({
    n: "005", slug: "olucius", name: "Olucius", client: "Lucius — MMV / AMV editor", year: "2026",
    url: "https://oluciusedito.vercel.app/", stack: ["React", "TS", "Vite", "Canvas 2D", "GSAP", "Lenis"], tags: ["web", "motion"],
    kind: "Commission · a portfolio you play, in pixel art",
    built: "A pixel-art adventure that leads to the work: a house, an isometric forest with turn-based goblin fights and a cave boss, then a trophy and contact footer. Saved progress, touch controls and a Spotify-style projects grid with clip previews.",
  }),
  P({
    n: "006", slug: "orinoco", name: "Orinoco", client: "Petroquímica Orinoco S/A", year: "2026",
    url: "https://orinoco-ind.vercel.app/", stack: ["HTML", "CSS", "JS", "GLSL", "Node"], tags: ["3d"],
    kind: "Industrial corporate site · Cascavel, BR",
    built: "Numbered intro, hero and brand catalogue — development and direction, with custom GLSL.",
  }),
  P({
    n: "007", slug: "ado", name: "ADO Lavanderias", client: "ADO Limpeza", year: "2026",
    url: "https://ado-limpeza.vercel.app/", stack: ["Next.js", "React", "TS", "GSAP", "Lenis", "R3F"], tags: ["web", "motion", "3d"],
    kind: "Cleaning products and laundries",
    built: "Preloader, manifesto, product range and a laundry scene with WebGL water.",
  }),
  P({
    n: "008", slug: "rio-uruguay", name: "Rio Uruguay", client: "Rio Uruguay Logística", year: "2026",
    url: "https://rio-uruguay.vercel.app/", stack: ["React", "TS", "Vite"], tags: ["web"],
    kind: "Freight across southern Brazil and Mercosur",
    built: "Interactive coverage map with zoom and drag, in PT, ES and EN.",
  }),
  P({
    n: "009", slug: "ikari", name: "Ikari Studio", client: "Ikari — 2D animator", year: "2026",
    url: "https://www.ikari-studio.me/", stack: ["Front-end", "GSAP"], tags: ["web", "motion"],
    kind: "2D animation portfolio",
    built: "Front-end with a REC / 24 FPS opening, hero and commission tiers.",
  }),
  P({
    n: "010", slug: "jorak", name: "Jorak", client: "Jorak — MMV & motion editor", year: "2026",
    url: "https://jorakstudio.vercel.app/", hq: "/media/projects/jorak/desktop-1440.mp4", stack: ["Next.js", "React", "TS", "GSAP", "Three.js"], tags: ["web", "motion", "3d"],
    kind: "Editing and motion design portfolio",
    built: "Intro and a record collection that reveals the edits.",
  }),
  P({
    n: "011", slug: "ohm", name: "Ohm Engenharia", client: "OHM Engenharia", year: "2026",
    url: "https://ohm-engenharia.netlify.app/", stack: ["Astro", "TS", "GSAP", "Lenis", "Three.js"], tags: ["motion", "3d"],
    kind: "Electrical engineering and electronic security",
    built: "Interactive model of the Energy and Protection systems.",
  }),
  P({
    n: "012", slug: "infernai", name: "InfernAI", client: "InfernAI — Guarulhos, BR", year: "2026",
    url: "https://infernai.com.br/", stack: ["HTML", "CSS", "JavaScript", "Canvas 2D"], tags: ["web"],
    kind: "Sites, AI scheduling and automations for small businesses · Guarulhos, BR",
    built: "Co-built with a second developer: static landing with a Canvas 2D particle hero, services, the FadeUp scheduling chat demo, pricing and FAQ.",
  }),
  P({
    n: "013", slug: "mavell", name: "Mavell Studio", client: "Mavell Studio — independent website studio", year: "2026",
    url: "https://mavell-studio.netlify.app/", stack: ["Next.js", "GSAP", "ScrollTrigger", "Lenis", "Tailwind"], tags: ["web", "motion"],
    kind: "Website studio for local businesses and brands",
    built: "The studio's own site: hero, statement, a pinned horizontal showcase, services and a CSS 3D brand card you can drag and flip.",
  }),
];

export const TOTAL = PROJECTS.length;
/** 15/11 (Lucas): hero do Home sem a DanZ (só no Works), Mavell como 01, 8 projetos. 23/11: Aizawa entra só no Works (1º), DanZ 2º. 26/11: Olucius só no Works (3º) */
export const HERO_PROJECTS: Project[] = [...PROJECTS.filter((p) => p.slug === "mavell"), ...PROJECTS.filter((p) => p.slug !== "mavell" && p.slug !== "danz" && p.slug !== "aizawa" && p.slug !== "olucius" && p.slug !== "yuun" && p.slug !== "daniel")];
export const HERO_TOTAL = HERO_PROJECTS.length;
export const TAG_LABEL = { web: "Web", motion: "GSAP", "3d": "3D" } as const;
export const bySlug = (slug: string | null | undefined) => PROJECTS.find((p) => p.slug === slug);
export const indexOf = (slug: string) => PROJECTS.findIndex((p) => p.slug === slug);
export const nextOf = (p: Project) => PROJECTS[(PROJECTS.indexOf(p) + 1) % TOTAL];

export const media = (p: Project) => `/media/projects/${p.slug}`;
/** 23/11 (Lucas): vídeos regravados em 1920×1200 (telas ≥ 768 px) + 1280×800 com bitrate alto (celular e textura dos cards).
 *  Projetos com `hq` (Jorak) mantêm o vídeo editado próprio. */
const HD_MQ = "(min-width: 768px)";
export const videoSrc = (p: Project): { src: string; type: string; media?: string }[] => [
  ...(p.hq ? [{ src: p.hq, type: "video/mp4", media: "(min-width: 2200px)" }] : []),
  ...(p.hq ? [] : [
    { src: `${media(p)}/desktop-hd.webm`, type: "video/webm", media: HD_MQ },
    { src: `${media(p)}/desktop-hd.mp4`, type: "video/mp4", media: HD_MQ },
  ]),
  { src: `${media(p)}/desktop.webm`, type: "video/webm" },
  { src: `${media(p)}/desktop.mp4`, type: "video/mp4" },
];
export const shotUrl = (p: Project, id: string, w: number, ext: "avif" | "webp" = "webp") => `/media/4k/${p.slug}/${id}-${w}.${ext}`;
export const srcSet = (p: Project, s: Shot, ext: "avif" | "webp") => s.widths.map((w) => `${shotUrl(p, s.id, w, ext)} ${w}w`).join(", ");
/** textura do card (WebGL): 1280 px basta para ~666 px de tela em DPR 2 */
export const cardTexture = (p: Project) => shotUrl(p, p.shots[0]?.id ?? "s00", 1280);

/** nome gigante do painel: 2+ palavras → última em blackletter; 1 palavra → inteira em blackletter (PROMPT-MESTRE §7.4 A) */
export function splitName(name: string): { grot: string; black: string } {
  const parts = name.split(" ");
  if (parts.length < 2) return { grot: "", black: name };
  return { grot: parts.slice(0, -1).join(" "), black: parts[parts.length - 1] };
}
