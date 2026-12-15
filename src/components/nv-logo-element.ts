/*
 * <nv-logo> — NeuroVortex animatsiyali, interaktiv belgisi (Web Component).
 *
 * Neyron tugunlaridan tuzilgan 3 yengli girdob: sekin aylanadi, yenglar bo'ylab
 * markazga signal oqadi, markaz "nafas oladi". Sichqonchaga qarab 3D buriladi,
 * tugun ustiga borilsa yonadi, bosilganda markazdan to'lqin chiqib, neyronlar
 * ichkaridan tashqariga ketma-ket "o't oladi".
 *
 * O'lchami host elementdan olinadi (masalan class="h-9 w-9").
 * prefers-reduced-motion hurmat qilinadi.
 */
export {};

const CX = 100;
const CY = 100;
const ARMS = 3;
const PER_ARM = 6;
const STEP = 42; // daraja: qo'shni tugunlar orasidagi burilish
const R0 = 20;
const DR = 12.6;

type Node = { x: number; y: number; r: number; ring: number; arm: number };

function polar(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function build() {
  const nodes: Node[] = [];
  const arms: string[] = [];
  for (let k = 0; k < ARMS; k++) {
    const start = -90 + k * (360 / ARMS);
    // silliq spiral yo'li (ichkaridan tashqariga)
    let d = "";
    const total = (PER_ARM - 1) * STEP;
    for (let t = 0; t <= total; t += 3) {
      const [x, y] = polar(R0 + (t / STEP) * DR, start + t);
      d += (t === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1);
    }
    arms.push(d);
    for (let i = 0; i < PER_ARM; i++) {
      const [x, y] = polar(R0 + i * DR, start + i * STEP);
      nodes.push({ x, y, r: 2.6 + i * 0.55, ring: i, arm: k });
    }
  }
  // qo'shni yenglar orasidagi sinaps bog'lari (bir xil halqada)
  const links: string[] = [];
  for (let i = 1; i < PER_ARM; i += 2) {
    for (let k = 0; k < ARMS; k++) {
      const a = nodes[k * PER_ARM + i];
      const b = nodes[((k + 1) % ARMS) * PER_ARM + i - 1];
      const mx = (a.x + b.x) / 2 + (CX - (a.x + b.x) / 2) * 0.25;
      const my = (a.y + b.y) / 2 + (CY - (a.y + b.y) / 2) * 0.25;
      links.push(`M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`);
    }
  }
  return { nodes, arms, links };
}

const COLORS = ["#ECFDF5", "#A7F3D0", "#6EE7B7", "#34D399", "#10B981", "#059669"];

function markup() {
  const { nodes, arms, links } = build();
  const armSvg = arms
    .map(
      (d, k) => `
      <path class="arm" d="${d}" pathLength="100"/>
      <path class="pulse" d="${d}" pathLength="100" style="--k:${k}"/>`,
    )
    .join("");
  const linkSvg = links.map((d) => `<path class="link" d="${d}"/>`).join("");
  const nodeSvg = nodes
    .map(
      (n, i) => `
      <g class="n" style="--i:${n.ring * ARMS + n.arm};--ring:${n.ring}">
        <circle class="node" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(2)}" fill="${COLORS[n.ring]}"/>
        <circle class="hit" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(n.r + 5).toFixed(1)}" data-i="${i}"/>
      </g>`,
    )
    .join("");

  return `
<style>
  :host{display:inline-block;width:40px;height:40px;-webkit-tap-highlight-color:transparent}
  .tilt{width:100%;height:100%;transition:transform .25s ease-out;will-change:transform;cursor:pointer}
  svg{width:100%;height:100%;display:block;overflow:visible}

  .tile{fill:#000}
  .tile-edge{fill:none;stroke:#10B981;stroke-opacity:.38;stroke-width:3}
  .glow{transition:opacity .3s;opacity:.55}
  .tilt:hover .glow{opacity:1}

  .spin{transform-box:view-box;transform-origin:100px 100px;animation:spin 48s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .boost{transform-box:view-box;transform-origin:100px 100px}
  .fire .boost{animation:boost 1.2s cubic-bezier(.3,.6,.2,1) both}
  @keyframes boost{to{transform:rotate(360deg)}}

  .arm{fill:none;stroke:url(#nv-arm);stroke-width:3.2;stroke-linecap:round;stroke-dasharray:100;animation:draw 1.1s cubic-bezier(.3,.7,.2,1) .25s both}
  .ready .arm{animation:none;stroke-dasharray:none}
  @keyframes draw{from{stroke-dashoffset:100}}
  .link{fill:none;stroke:#10B981;stroke-opacity:.3;stroke-width:1.3;stroke-dasharray:3 4}

  .pulse{fill:none;stroke:#F0FDF4;stroke-width:3.2;stroke-linecap:round;stroke-dasharray:9 120;stroke-dashoffset:-100;
         filter:url(#nv-blur);animation:pulse var(--pulse,2.7s) linear infinite;animation-delay:calc(var(--k)*-.9s)}
  @keyframes pulse{from{stroke-dashoffset:-100}to{stroke-dashoffset:9}}

  .n{transform-box:view-box;transform-origin:100px 100px;animation:nin .9s cubic-bezier(.2,.8,.2,1) calc(var(--i)*35ms) both}
  .ready .n{animation:none}
  @keyframes nin{from{opacity:0;transform:rotate(-140deg) scale(1.9)}}
  .node{transform-box:fill-box;transform-origin:center;transition:transform .25s cubic-bezier(.34,1.56,.64,1),filter .25s}
  .hit{fill:transparent}
  .n:hover .node{transform:scale(1.9);filter:url(#nv-shine)}
  .fire .node{animation:fire .7s ease-out calc(var(--ring)*70ms) both}
  @keyframes fire{35%{transform:scale(2.1);fill:#fff;filter:url(#nv-shine)}}

  .core{transform-box:fill-box;transform-origin:center;animation:breathe 3.2s ease-in-out infinite}
  @keyframes breathe{50%{transform:scale(1.18)}}
  .halo{transform-box:fill-box;transform-origin:center;animation:breathe 3.2s ease-in-out infinite;opacity:.7}
  .wave{fill:none;stroke:#6EE7B7;stroke-width:2.5;transform-box:fill-box;transform-origin:center;opacity:0}
  .fire .wave{animation:wave .8s ease-out both}
  @keyframes wave{from{opacity:.95;transform:scale(1)}to{opacity:0;transform:scale(8.5)}}

  :host([still]) *{animation:none!important;transition:none!important}
  :host([still]) .pulse,:host([still]) .wave{display:none}
  @media (prefers-reduced-motion:reduce){
    *{animation:none!important;transition:none!important}
    .pulse,.wave{display:none}
  }
</style>
<div class="tilt">
  <svg viewBox="0 0 200 200" role="img" aria-label="NeuroVortex">
    <defs>
      <linearGradient id="nv-arm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6EE7B7"/><stop offset=".55" stop-color="#10B981"/><stop offset="1" stop-color="#047857"/>
      </linearGradient>
      <radialGradient id="nv-glow"><stop offset="0" stop-color="#10B981" stop-opacity=".45"/><stop offset="1" stop-color="#10B981" stop-opacity="0"/></radialGradient>
      <radialGradient id="nv-core"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#D1FAE5"/><stop offset="1" stop-color="#34D399"/></radialGradient>
      <filter id="nv-blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.1"/></filter>
      <filter id="nv-shine" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <clipPath id="nv-clip"><rect x="3" y="3" width="194" height="194" rx="54"/></clipPath>
    </defs>
    <rect class="tile" x="3" y="3" width="194" height="194" rx="54"/>
    <g clip-path="url(#nv-clip)">
      <circle class="glow" cx="100" cy="100" r="95" fill="url(#nv-glow)"/>
      <g class="spin"><g class="boost">
        ${linkSvg}
        ${armSvg}
        ${nodeSvg}
      </g></g>
      <circle class="halo" cx="100" cy="100" r="20" fill="url(#nv-glow)"/>
      <circle class="wave" cx="100" cy="100" r="10"/>
      <circle class="core" cx="100" cy="100" r="9.5" fill="url(#nv-core)"/>
    </g>
    <rect class="tile-edge" x="4.5" y="4.5" width="191" height="191" rx="52.5"/>
  </svg>
</div>`;
}

if (typeof window !== "undefined" && typeof customElements !== "undefined" && !customElements.get("nv-logo")) {
  const tpl = document.createElement("template");
  tpl.innerHTML = markup();

  class NvLogo extends HTMLElement {
    private $tilt: HTMLElement;
    private $svg: SVGSVGElement;
    private _t?: number;
    private _busy = false;
    private _mo?: MutationObserver;

    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.appendChild(tpl.content.cloneNode(true));
      this.$tilt = root.querySelector(".tilt") as HTMLElement;
      this.$svg = root.querySelector("svg") as SVGSVGElement;
      this._move = this._move.bind(this);
      this._leave = this._leave.bind(this);
      this._click = this._click.bind(this);
    }

    connectedCallback() {
      this.$tilt.addEventListener("pointermove", this._move);
      this.$tilt.addEventListener("pointerleave", this._leave);
      this.$tilt.addEventListener("click", this._click);
      this._t = window.setTimeout(() => this.$svg.classList.add("ready"), 1700);
    }

    disconnectedCallback() {
      this.$tilt.removeEventListener("pointermove", this._move);
      this.$tilt.removeEventListener("pointerleave", this._leave);
      this.$tilt.removeEventListener("click", this._click);
      clearTimeout(this._t);
      this._mo?.disconnect();
    }

    private _move(e: PointerEvent) {
      if (this.hasAttribute("still")) return;
      const r = this.$tilt.getBoundingClientRect();
      // kichik o'lchamlarda (navbar) burilish yumshoqroq
      const k = r.width < 80 ? 14 : 22;
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      this.$tilt.style.transform = `perspective(600px) rotateY(${(x * k).toFixed(1)}deg) rotateX(${(-y * k).toFixed(1)}deg) scale(1.04)`;
    }

    private _leave() {
      this.$tilt.style.transform = "";
    }

    private _click() {
      if (this._busy || this.hasAttribute("still")) return;
      this._busy = true;
      this.$svg.classList.add("ready");
      this.$svg.classList.remove("fire");
      void this.$svg.getBoundingClientRect(); // animatsiyani qayta boshlash
      this.$svg.classList.add("fire");
      this.$svg.style.setProperty("--pulse", "0.9s");
      window.setTimeout(() => {
        this.$svg.classList.remove("fire");
        this.$svg.style.removeProperty("--pulse");
        this._busy = false;
      }, 1300);
      this.dispatchEvent(new CustomEvent("logo-click", { bubbles: true, composed: true }));
    }
  }

  customElements.define("nv-logo", NvLogo);
}

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "nv-logo": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
