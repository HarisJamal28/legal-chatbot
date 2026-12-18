import { useInView } from "../hooks";

// Engraving-style scenes. Each path draws itself in sequence once on screen.
// P = outline path (animated), F = shaded fill (fades in after the lines).
function build(scene) {
  let i = 0, f = 0;
  const P = (d) => { const n = i++; return <path key={`p${n}`} d={d} pathLength="1" style={{ "--i": n }} />; };
  const F = (d, cls = "") => <path key={`f${f++}`} d={d} className={`fill ${cls}`} />;
  return scene(P, F);
}

const minaret = (P, x, top, base = 335, w = 7) => [
  P(`M${x - w} ${base}V${top + 24}L${x} ${top}L${x + w} ${top + 24}V${base}`),
  P(`M${x - w - 3} ${top + 24}H${x + w + 3}`),
  ...[0.3, 0.5, 0.7].map((k) => P(`M${x - w - 2} ${top + (base - top) * k}H${x + w + 2}`)),
];
const crenels = (x0, y, n, w) =>
  Array.from({ length: n }, (_, k) => `M${x0 + k * w} ${y}V${y - 14}H${x0 + k * w + w / 2}V${y}`).join("");

const SCENES = {
  // Islamabad: Faisal Mosque beneath the Margalla Hills
  islamabad: (P, F) => [
    F("M0 250Q90 175 190 235T380 215T600 245V335H0Z"),
    F("M165 335L300 112V335Z", "hatch"), F("M300 112L435 335H300Z"),
    P("M0 250Q90 175 190 235T380 215T600 245"), P("M0 200Q100 150 200 190T400 170T600 205"),
    P("M165 335L300 112L435 335"), P("M300 112V335"), P("M233 335L300 112L367 335"),
    P("M140 335V302H460V335"), P("M275 335V292Q300 264 325 292V335"),
    ...minaret(P, 95, 105), ...minaret(P, 135, 150), ...minaret(P, 465, 150), ...minaret(P, 505, 105),
    P("M10 335H590"),
  ],
  // Lahore: Badshahi Mosque
  lahore: (P, F) => [
    F("M120 335V268H480V335Z"), F("M232 268Q222 160 300 160Q378 160 368 268Z", "hatch"),
    F("M148 268Q142 212 175 212Q208 212 202 268Z", "hatch"), F("M398 268Q392 212 425 212Q458 212 452 268Z", "hatch"),
    P("M120 335V268H480V335"),
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => P(`M${130 + k * 50} 335V312Q${144 + k * 50} 294 ${158 + k * 50} 312V335`)),
    P("M222 268H378"), P("M232 268Q222 160 300 160Q378 160 368 268"), P("M300 160V132M292 140H308"),
    P("M148 268Q142 212 175 212Q208 212 202 268"), P("M175 212V196"),
    P("M398 268Q392 212 425 212Q458 212 452 268"), P("M425 212V196"),
    ...minaret(P, 88, 110, 335, 8), ...minaret(P, 512, 110, 335, 8),
    P("M10 335H590"),
  ],
  // Karachi: Mazar-e-Quaid
  karachi: (P, F) => [
    F("M170 296V196H430V296Z"), F("M370 196H430V296H370Z", "hatch"), F("M300 110Q395 110 395 196H300Z", "hatch"),
    P("M90 335V322H110V309H130V296H470V309H490V322H510V335"),
    P("M170 296V196H430V296"), P("M205 196H395"), P("M205 196Q205 110 300 110Q395 110 395 196"),
    P("M300 110V84M293 90H307"),
    P("M268 296V232Q300 190 332 232V296"), P("M190 296V248Q208 224 226 248V296"), P("M374 296V248Q392 224 410 248V296"),
    P("M170 196V172H184V196M416 196V172H430V196"),
    P("M10 335H590"),
  ],
  // Peshawar: Bala Hisar Fort
  peshawar: (P, F) => [
    F("M0 215Q80 170 170 205T330 190T480 175T600 205V335H0Z"),
    F("M50 335V232H550V335Z", "hatch"), F("M70 335V190H130V335Z"), F("M470 335V190H530V335Z"), F("M245 335V160H355V335Z"),
    P("M0 215Q80 170 170 205T330 190T480 175T600 205"),
    P("M50 335V232H550V335"), P(crenels(50, 232, 25, 20)),
    P("M70 335V190H130V335"), P("M70 190V176H82V190M94 190V176H106V190M118 190V176H130V190"),
    P("M470 335V190H530V335"), P("M470 190V176H482V190M494 190V176H506V190M518 190V176H530V190"),
    P("M245 335V160H355V335"), P("M245 160V146H259V160M273 160V146H287V160M313 160V146H327V160M341 160V146H355V160"),
    P("M275 335V262Q300 228 325 262V335"), P("M290 235V215Q300 198 310 215V235Z"),
    P("M300 160V112"), F("M300 112L346 124L300 136Z", "flag"),
    P("M10 335H590"),
  ],
};

export default function Landmark({ city, label, className = "" }) {
  const [ref, seen] = useInView(0.15);
  return (
    <svg ref={ref} className={`landmark ${seen ? "is-drawn" : ""} ${className}`}
      viewBox="0 50 600 300" role="img" aria-label={label || `Illustration of a landmark in ${city}`}>
      {build(SCENES[city])}
    </svg>
  );
}

// Shared engraving hatch pattern. Render once near the top of the app.
export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V5" style={{ stroke: "var(--c-navy)", strokeWidth: 0.7, fill: "none" }} />
        </pattern>
      </defs>
    </svg>
  );
}

// Swaying scales of justice
export function Scales({ className = "" }) {
  return (
    <svg className={`scales ${className}`} viewBox="-20 0 340 360" role="img" aria-label="Scales of justice">
      <path d="M150 70V338M100 340H200M120 340Q150 316 180 340M132 300H168" />
      <circle cx="150" cy="60" r="9" />
      <g className="scales__beam">
        <path d="M30 80Q150 54 270 80" />
        <g className="scales__pan scales__pan--l">
          <path d="M30 80L0 190M30 80L60 190M-4 190H64Q58 222 30 222Q2 222 -4 190Z" />
        </g>
        <g className="scales__pan scales__pan--r">
          <path d="M270 80L240 190M270 80L300 190M236 190H304Q298 222 270 222Q242 222 236 190Z" />
        </g>
      </g>
    </svg>
  );
}
