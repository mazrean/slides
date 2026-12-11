// mzslide:generated
customElements.define("roi-year-line", class extends HTMLElement {
  connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: "open" });
    const list = (k, d) => (this.getAttribute(k) || d).split(",").filter(Boolean);
    const years = list("years", "2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023");
    const vals = list("values", "108,129,114,113,129,136,118,120,121,108,117,91,96,102").map(Number);
    const focus = this.getAttribute("focus") || "2021";
    const shown = list("labels", "2015,2023");
    const ticks = list("ticks", "2010,2015,2020,2023");
    const head = this.getAttribute("head") || "回収率";
    const lo = Number(this.getAttribute("min") || 75), hi = Number(this.getAttribute("max") || 145), base = 100;
    const n = years.length;
    const px = (i) => 11 + (85 * i) / (n - 1);
    const py = (v) => 12 + (1 - (v - lo) / (hi - lo)) * 70;
    const pts = vals.map((v, i) => `${px(i)},${py(v)}`).join(" ");
    const marks = years.map((y, i) => {
      const f = y === focus, s = f || shown.includes(y);
      const below = f || (i > 0 && i < n - 1 && vals[i] < vals[i - 1] && vals[i] < vals[i + 1]);
      return `<div class="m ${f ? "f" : ""}" style="left:${px(i)}%;top:${py(vals[i])}%"><i></i>${s ? `<b class="${below ? "below" : ""}">${Math.round(vals[i])}%</b>` : ""}</div>`;
    }).join("");
    const labels = years.map((y, i) => (y === focus || ticks.includes(y)) ? `<div class="y ${y === focus ? "f" : ""}" style="left:${px(i)}%">${y}</div>` : "").join("");
    root.innerHTML = `<style>
      :host{display:block;width:100%;height:100%;container-type:size;font-family:var(--mz-sans);color:var(--mz-text)}
      .w{position:relative;width:100%;height:100%}
      .h{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;font-size:var(--mz-size-caption);color:var(--mz-gray);white-space:nowrap}
      .h span{width:1.6em;height:1.6em;background:var(--mz-sym-riekiritsu) center/contain no-repeat}
      .plot{position:absolute;inset:0}
      svg{position:absolute;inset:0;width:100%;height:100%}
      polyline{fill:none;stroke:var(--mz-gray);stroke-width:4;vector-effect:non-scaling-stroke;stroke-linejoin:round}
      .base line{stroke:var(--mz-gray);stroke-width:1.5;stroke-dasharray:6 6;vector-effect:non-scaling-stroke}
      .m{position:absolute;width:0;height:0}
      .m i{position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:var(--mz-gray)}
      .m b{position:absolute;left:0;bottom:10px;transform:translateX(-50%);font-size:var(--mz-size-sub);line-height:1;font-weight:700;white-space:nowrap}
      .m b.below{bottom:auto;top:13px}
      .m.f i{background:var(--mz-red);left:-10px;top:-10px;width:20px;height:20px}
      .m.f b{color:var(--mz-red);font-size:var(--mz-size-body)}
      .y{position:absolute;top:89%;transform:translateX(-50%);font-size:var(--mz-size-caption);line-height:1.1;white-space:nowrap}
      .y.f{color:var(--mz-red);font-weight:700}
      .z{position:absolute;left:0;top:${py(base)}%;transform:translateY(-50%);font-size:var(--mz-size-caption);color:var(--mz-gray);line-height:1}
    </style><div class="w">
      <svg class="base" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="9" y1="${py(base)}" x2="100" y2="${py(base)}"/></svg>
      <div class="z">100%</div>
      <div class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts}"/></svg>${marks}</div>
      ${labels}
      <div class="h"><span></span>${head}</div></div>`;
    if (!this._b) {
      this._b = true;
      this._a = [];
      this.addEventListener("mz-play", (e) => {
        this._a.forEach((a) => a.cancel());
        const d = (e.detail && e.detail.duration) || 900, dl = (e.detail && e.detail.delay) || 0;
        const p = this.shadowRoot.querySelector(".plot"), f = this.shadowRoot.querySelector(".m.f i");
        this._a = [p.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: d * 1.4, delay: dl, easing: "ease-in-out", fill: "backwards" })];
        if (f) this._a.push(f.animate([{ transform: "scale(1)" }, { transform: "scale(1.7)" }, { transform: "scale(1)" }], { duration: d * 0.6, delay: dl + d * 1.4, fill: "backwards" }));
      });
      this.addEventListener("mz-stop", () => { this._a.forEach((a) => a.cancel()); this._a = []; });
    }
  }
});
