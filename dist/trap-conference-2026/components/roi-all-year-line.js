// mzslide:generated
customElements.define("roi-all-year-line", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const list = (n) => (this.getAttribute(n) || "").split(",").map((s) => s.trim()).filter(Boolean);
    const years = list("years");
    const vals = list("values").map(Number);
    const focus = this.getAttribute("focus") || "";
    const labels = list("labels");
    const ticks = list("ticks");
    const head = this.getAttribute("head") || "";
    const W = 600, H = 250, L = 62, R = 82, T = 50, B = 40;
    const lo = Math.min(95, ...vals) - 3, hi = Math.max(...vals) + 3;
    const n = vals.length;
    const x = (i) => L + (W - L - R) * (n > 1 ? i / (n - 1) : 0);
    const y = (v) => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
    const pts = vals.map((v, i) => [x(i), y(v)]);
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    let s = "";
    s += `<line x1="${L - 8}" x2="${W - R + 8}" y1="${y(100)}" y2="${y(100)}" class="base"/>`;
    s += `<text x="${L - 14}" y="${y(100) + 5}" class="cap" text-anchor="end">100%</text>`;
    s += `<path id="ln" d="${d}" class="line"/>`;
    pts.forEach((p, i) => {
      const f = years[i] === focus;
      if (!f) s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.6" class="dot"/>`;
      if (labels.includes(years[i]) && !f)
        s += `<text x="${p[0]}" y="${p[1] - 11}" class="lab" text-anchor="middle">${Math.round(vals[i])}%</text>`;
      if (ticks.includes(years[i]))
        s += `<text x="${p[0]}" y="${H - 10}" class="${f ? "tick red" : "tick"}" text-anchor="middle">${years[i]}</text>`;
    });
    const fi = years.indexOf(focus);
    if (fi >= 0) {
      const p = pts[fi];
      s += `<g id="fo"><circle cx="${p[0]}" cy="${p[1]}" r="7" class="fdot"/>` +
        `<text x="${p[0] + 13}" y="${p[1] + 9}" class="flab" text-anchor="start">${Math.round(vals[fi])}%</text></g>`;
    }
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans)}
      .wrap{width:100cqw;height:100cqh;display:flex;flex-direction:column}
      .head{display:flex;align-items:center;gap:.4em;font-size:var(--mz-size-caption);color:var(--mz-gray);height:1.6em}
      .ic{width:1.5em;height:1.5em;background:var(--mz-sym-riekiritsu) center/contain no-repeat}
      svg{flex:1;min-height:0;width:100%}
      .base{stroke:var(--mz-gray);stroke-width:1;stroke-dasharray:5 5}
      .line{fill:none;stroke:var(--mz-gray);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
      .dot{fill:var(--mz-gray)}
      .fdot{fill:var(--mz-red)}
      .cap,.tick{fill:var(--mz-gray);font-size:13px}
      .tick.red{fill:var(--mz-red);font-weight:700}
      .lab{fill:var(--mz-gray);font-size:16px;font-weight:700}
      .flab{fill:var(--mz-red);font-size:24px;font-weight:700}
    </style><div class="wrap"><div class="head"><span class="ic"></span><span>${head}</span></div>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${s}</svg></div>`;
    if (!this._bound) {
      this._bound = true;
      this._anims = [];
      this.addEventListener("mz-play", (e) => {
        const { duration = 900, delay = 0 } = e.detail || {};
        const ln = this.shadowRoot.getElementById("ln");
        const fo = this.shadowRoot.getElementById("fo");
        if (!ln) return;
        const len = ln.getTotalLength();
        ln.style.strokeDasharray = len;
        this._anims = [ln.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration, delay, fill: "backwards", easing: "ease-out" })];
        if (fo) this._anims.push(fo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: delay + duration, fill: "backwards" }));
      });
      this.addEventListener("mz-stop", () => { this._anims.forEach((a) => a.cancel()); this._anims = []; });
    }
  }
});
