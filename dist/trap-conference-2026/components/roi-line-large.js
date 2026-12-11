// mzslide:generated
customElements.define("roi-line-large", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const nums = (s) => (s || "").split(",").map((v) => v.trim()).filter(Boolean);
    const years = nums(this.getAttribute("years"));
    const values = nums(this.getAttribute("values")).map(Number);
    const focus = (this.getAttribute("focus") || "").trim();
    const labels = nums(this.getAttribute("labels"));
    const ticks = nums(this.getAttribute("ticks"));
    const base = Number(this.getAttribute("base") || 100);
    const n = values.length;
    const lo = Math.min(base, ...values) - 3;
    const hi = Math.max(...values) + 1;
    // plot area in % of the box
    const L = 9, R = 80, T = 16, B = 84;
    const x = (i) => L + ((R - L) * i) / Math.max(1, n - 1);
    const y = (v) => B - ((B - T) * (v - lo)) / (hi - lo);
    const pts = values.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`).join(" ");
    let html = "";
    values.forEach((v, i) => {
      const f = years[i] === focus;
      html += `<i class="dot${f ? " f" : ""}" style="left:${x(i)}%;top:${y(v)}%"></i>`;
      if (f) html += `<b class="val f" style="left:${x(i)}%;top:${y(v)}%">${Math.round(v)}%</b>`;
      else if (labels.includes(years[i])) html += `<b class="val" style="left:${x(i)}%;top:${y(v)}%">${Math.round(v)}%</b>`;
    });
    years.forEach((yr, i) => {
      if (ticks.includes(yr) || yr === focus)
        html += `<span class="tick${yr === focus ? " f" : ""}" style="left:${x(i)}%">${yr}</span>`;
    });
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; width:100%; height:100%; container-type:size; font-family:var(--mz-sans); overflow:hidden; }
        .box { position:relative; width:100cqw; height:100cqh; overflow:hidden; }
        svg { position:absolute; inset:0; width:100%; height:100%; }
        polyline { fill:none; stroke:var(--mz-gray); stroke-width:3; stroke-linejoin:round; stroke-linecap:round; vector-effect:non-scaling-stroke; }
        line { stroke:var(--mz-gray); stroke-width:1.5; stroke-dasharray:5 5; vector-effect:non-scaling-stroke; opacity:.8; }
        .dot { position:absolute; width:2.6cqh; height:2.6cqh; margin:-1.3cqh 0 0 -1.3cqh; border-radius:50%; background:var(--mz-gray); }
        .dot.f { width:5.5cqh; height:5.5cqh; margin:-2.75cqh 0 0 -2.75cqh; background:var(--mz-red); }
        .val { position:absolute; transform:translate(-50%,-135%); color:var(--mz-gray); font-size:var(--mz-size-sub); white-space:nowrap; line-height:1; }
        .val.f { transform:translate(4cqh,-50%); color:var(--mz-red); font-size:var(--mz-size-body); }
        .tick { position:absolute; top:${B + 5}%; transform:translateX(-50%); color:var(--mz-gray); font-size:var(--mz-size-caption); line-height:1; white-space:nowrap; }
        .tick.f { color:var(--mz-red); font-weight:bold; }
        .base { position:absolute; left:0; top:${y(base)}%; transform:translateY(-50%); color:var(--mz-gray); font-size:var(--mz-size-caption); line-height:1; }
      </style>
      <div class="box">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="${L - 1}" x2="${R + 2}" y1="${y(base)}" y2="${y(base)}"/>
          <polyline points="${pts}"/>
        </svg>
        <span class="base">${base}%</span>
        ${html}
      </div>`;
    if (!this._bound) {
      this._bound = true;
      this._anims = [];
      this.addEventListener("mz-play", (e) => {
        const d = (e.detail && e.detail.duration) || 800;
        const delay = (e.detail && e.detail.delay) || 0;
        const r = this.shadowRoot;
        this._anims.forEach((a) => a.cancel());
        this._anims = [];
        r.querySelectorAll(".dot.f, .val.f").forEach((el) => {
          const keep = el.classList.contains("val") ? "translate(4cqh,-50%) " : "";
          this._anims.push(el.animate(
            [{ opacity: 0, transform: keep + "scale(0.3)" }, { opacity: 1, transform: keep + "scale(1)" }],
            { duration: d * 0.6, delay: delay + d * 0.4, easing: "ease-out", fill: "backwards" }
          ));
        });
      });
      this.addEventListener("mz-stop", () => { this._anims.forEach((a) => a.finish()); });
    }
  }
});
