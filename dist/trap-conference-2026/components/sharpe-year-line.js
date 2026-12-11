// mzslide:generated
customElements.define("sharpe-year-line", class extends HTMLElement {
  connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: "open" });
    const list = (k, d) => (this.getAttribute(k) || d).split(",");
    const years = list("years", "2021,2022,2023,2024,2025,2026");
    const vals = list("values", "1.91,1.03,2.15,1.38,0.59,2.01").map(Number);
    const focus = this.getAttribute("focus") || "2025";
    const partial = this.getAttribute("partial") || "";
    const note = this.getAttribute("note") || "";
    const max = 2.6, n = years.length;
    const px = (i) => 10 + (84 * i) / (n - 1);
    const py = (v) => 84 - (v / max) * 72;
    const solid = years.map((y, i) => (y === partial ? null : `${px(i)},${py(vals[i])}`)).filter(Boolean).join(" ");
    const pi = years.indexOf(partial);
    const dash = pi > 0 ? `<line x1="${px(pi - 1)}" y1="${py(vals[pi - 1])}" x2="${px(pi)}" y2="${py(vals[pi])}" stroke-dasharray="7 6" />` : "";
    const marks = years.map((y, i) => {
      const f = y === focus, p = y === partial;
      const dip = i > 0 && i < n - 1 && vals[i] < vals[i - 1] && vals[i] < vals[i + 1];
      return `<div class="m ${f ? "f" : ""} ${p ? "p" : ""}" style="left:${px(i)}%;top:${py(vals[i])}%"><i></i><b class="${dip ? "below" : ""}">${vals[i].toFixed(1)}</b></div>`;
    }).join("");
    const labels = years.map((y, i) => `<div class="y ${y === focus ? "f" : ""}" style="left:${px(i)}%">${y}${y === partial && note ? `<small>${note}</small>` : ""}</div>`).join("");
    root.innerHTML = `<style>
      :host{display:block;width:100%;height:100%;container-type:size;font-family:var(--mz-sans);color:var(--mz-text)}
      .w{position:relative;width:100%;height:100%}
      .h{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;font-size:var(--mz-size-caption);color:var(--mz-gray);white-space:nowrap}
      .h span{width:1.6em;height:1.6em;background:var(--mz-sym-sharpe) center/contain no-repeat}
      .plot{position:absolute;inset:0}
      svg{position:absolute;inset:0;width:100%;height:100%}
      polyline,svg .l line{fill:none;stroke:var(--mz-gray);stroke-width:4;vector-effect:non-scaling-stroke;stroke-linejoin:round}
      .base line{stroke:var(--mz-gray);stroke-width:1.5;vector-effect:non-scaling-stroke}
      .m{position:absolute;width:0;height:0}
      .m i{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:var(--mz-gray);box-sizing:border-box}
      .m b{position:absolute;left:0;bottom:10px;transform:translateX(-50%);font-size:var(--mz-size-sub);line-height:1;font-weight:700}
      .m b.below{bottom:auto;top:11px}
      .m.p i{background:var(--mz-white);border:3px solid var(--mz-gray)}
      .m.p b{color:var(--mz-gray);font-weight:400}
      .m.f i{background:var(--mz-red);left:-10px;top:-10px;width:20px;height:20px}
      .m.f b{color:var(--mz-red);font-size:var(--mz-size-body)}
      .y{position:absolute;top:87%;transform:translateX(-50%);font-size:var(--mz-size-caption);line-height:1.1;white-space:nowrap;text-align:center}
      .y small{display:block;font-size:.75em;color:var(--mz-gray)}
      .y.f{color:var(--mz-red);font-weight:700}
      .z{position:absolute;left:1%;top:84%;transform:translateY(-50%);font-size:var(--mz-size-caption);color:var(--mz-gray);line-height:1}
    </style><div class="w">
      <svg class="base" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="4" y1="84" x2="100" y2="84"/></svg>
      <div class="z">0</div>
      <div class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><g class="l"><polyline points="${solid}"/>${dash}</g></svg>${marks}</div>
      ${labels}
      <div class="h"><span></span>年率シャープレシオ</div></div>`;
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
