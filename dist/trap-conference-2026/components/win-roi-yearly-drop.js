// mzslide:generated
customElements.define("win-roi-yearly-drop", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const vals = (this.getAttribute("values") || "").split(",").map(Number).filter((v) => !isNaN(v));
    const from = Number(this.getAttribute("from") || 2010);
    const split = Number(this.getAttribute("split") || 2020);
    const a1 = Number(this.getAttribute("avg1") || 0);
    const a2 = Number(this.getAttribute("avg2") || 0);
    const note = this.getAttribute("note") || "";
    const n = vals.length;
    const L = 9, R = 97, T = 14, B = 84, lo = 70, hi = 135;
    const x = (i) => L + ((R - L) * i) / (n - 1);
    const y = (v) => T + ((hi - v) / (hi - lo)) * (B - T);
    const si = split - from;
    let segs = "", dots = "", xl = "";
    for (let i = 0; i < n - 1; i++) segs += `<line class="yr" x1="${x(i)}%" y1="${y(vals[i])}%" x2="${x(i + 1)}%" y2="${y(vals[i + 1])}%"/>`;
    for (let i = 0; i < n; i++) dots += `<circle class="dot" cx="${x(i)}%" cy="${y(vals[i])}%" r="0.5cqw"/>`;
    for (let i = 0; i < n; i += 5) xl += `<div class="xl" style="left:${x(i)}%">${from + i}</div>`;
    const xs = x(si - 0.5), xe = x(n - 1);
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;width:100%;height:100%;position:relative;overflow:hidden;font-family:var(--mz-sans);color:var(--mz-text)}
svg{position:absolute;inset:0;width:100%;height:100%}
.yr{stroke:var(--mz-gray);stroke-width:0.45cqw;stroke-linecap:round}
.dot{fill:var(--mz-gray)}
.zero{stroke:var(--mz-gray);stroke-width:0.2cqw;stroke-dasharray:1cqw 1cqw;opacity:.7}
.a1{stroke:var(--mz-teal);stroke-width:1cqw;stroke-linecap:round}
.a2{stroke:var(--mz-red);stroke-width:1.2cqw;stroke-linecap:round}
.xl,.yl,.lab,.note{position:absolute;white-space:nowrap;line-height:1}
.xl{top:88%;transform:translateX(-50%);font-size:var(--mz-size-caption);color:var(--mz-gray)}
.yl{left:0;transform:translateY(-50%);font-size:var(--mz-size-caption);color:var(--mz-gray)}
.lab{font-size:var(--mz-size-sub);font-weight:700}
.l1{color:var(--mz-teal);left:${x(0)}%;top:0}
.l2{color:var(--mz-red);right:${100 - R}%;top:${y(a2) + 6}%;display:flex;align-items:center;gap:1cqw}
.ic{width:6cqw;height:6cqw;background:var(--mz-sym-other-ai) center/contain no-repeat}
.note{right:${100 - R}%;top:1%;font-size:var(--mz-size-caption);color:var(--mz-gray)}
:host([data-step="0"]) .late{visibility:hidden}
</style>
<svg>
  <line class="zero" x1="${L}%" y1="${y(100)}%" x2="${R}%" y2="${y(100)}%"/>
  ${segs}${dots}
  <line class="a1" x1="${x(0)}%" y1="${y(a1)}%" x2="${x(si - 0.5)}%" y2="${y(a1)}%"/>
</svg>
<svg class="late" id="a2"><line class="a2" x1="${xs}%" y1="${y(a2)}%" x2="${xe}%" y2="${y(a2)}%"/></svg>
<div class="yl" style="top:${y(100)}%">100%</div>
${xl}
<div class="lab l1">${from}〜${split - 1 - 2000}年 平均 ${Math.round(a1)}%</div>
<div class="lab l2 late" id="l2"><span class="ic"></span>平均 ${Math.round(a2)}%</div>
<div class="note">${note}</div>`;
    const dy = ((y(a1) - y(a2)) / 100);
    this._anims = [];
    this._stop = () => { this._anims.forEach((a) => a.cancel()); this._anims = []; };
    this._play = (e) => {
      const d = (e && e.detail) || {};
      if (this.getAttribute("data-step") === "0") return;
      const h = this.clientHeight || 1;
      const opt = { duration: d.duration || 900, delay: d.delay || 0, easing: "cubic-bezier(.3,0,.2,1)", fill: "backwards" };
      this._stop();
      this._anims.push(this.shadowRoot.getElementById("a2").animate(
        [{ transform: `translateY(${dy * h}px)`, opacity: 0.2 }, { transform: "translateY(0)", opacity: 1 }], opt));
      this._anims.push(this.shadowRoot.getElementById("l2").animate(
        [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], opt));
    };
    this.addEventListener("mz-play", this._play);
    this.addEventListener("mz-stop", this._stop);
  }
});
