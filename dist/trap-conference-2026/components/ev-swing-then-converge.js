// mzslide:generated
customElements.define("ev-swing-then-converge", class extends HTMLElement {
  static get observedAttributes() { return ["data-step"]; }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._anims = [];
    this.render();
    if (!this._bound) {
      this._bound = true;
      this.addEventListener("mz-play", (e) => this.play(e.detail || {}));
      this.addEventListener("mz-stop", () => this.stop());
    }
  }
  attributeChangedCallback() { if (this.shadowRoot) { this.stop(); this.render(); } }
  stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
  step() {
    const s = this.getAttribute("data-step");
    return s === null ? 1 : Math.min(1, parseInt(s, 10) || 0);
  }
  series(seed, base) {
    let s = seed;
    const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    const N = 110, pts = [];
    for (let i = 0; i <= N; i++) {
      const amp = 46 / Math.sqrt(1 + i * 0.55) * (i < 30 ? 1 : 0.8);
      let y = base + (rnd() * 2 - 1) * amp;
      y = Math.max(3, Math.min(97, y));
      pts.push([(i / N) * 100, y]);
    }
    return pts;
  }
  render() {
    const step = this.step();
    const CUT = 30;
    const mk = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" ");
    const hi = this.series(7, 30), lo = this.series(91, 70);
    const cutX = (CUT / 110) * 100;
    const part = (cls, a, b, x, w) =>
      `<svg class="${cls}" style="left:${x}%;width:${w}%" viewBox="${x} 0 ${w} 100" preserveAspectRatio="none">` +
      `<path class="l" d="${mk(lo.slice(a, b))}"/><path class="h" d="${mk(hi.slice(a, b))}"/></svg>`;
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;font-family:var(--mz-sans);color:var(--mz-text)}
.w{position:relative;width:100cqw;height:100cqh}
.chart{position:absolute;left:1cqw;top:16cqh;width:68cqw;height:74cqh}
svg{position:absolute;top:0;height:100%;overflow:visible}
svg.bg{left:0;width:100%}
path,line{fill:none;vector-effect:non-scaling-stroke}
.axis{stroke:var(--mz-gray);stroke-width:1.5}
.ev{stroke-width:1.5;stroke-dasharray:5 5}
.ev.h{stroke:var(--mz-teal)} .ev.l{stroke:var(--mz-gray)}
path.h{stroke:var(--mz-teal);stroke-width:3;stroke-linejoin:round}
path.l{stroke:var(--mz-gray);stroke-width:3;stroke-linejoin:round}
.zone{position:absolute;top:0;height:13cqh;display:flex;align-items:center;justify-content:center;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap}
.z1{left:1cqw;color:var(--mz-gray);justify-content:flex-start}
.z2{left:${(1 + cutX * 0.68).toFixed(2)}cqw;width:${((100 - cutX) * 0.68).toFixed(2)}cqw;color:var(--mz-red)}
.lab{position:absolute;left:71cqw;transform:translateY(-50%);font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap}
.lab.h{top:${(16 + 74 * 0.30).toFixed(2)}cqh;color:var(--mz-teal)}
.lab.l{top:${(16 + 74 * 0.70).toFixed(2)}cqh;color:var(--mz-gray)}
.x{position:absolute;right:31cqw;bottom:0;font-size:var(--mz-size-caption);color:var(--mz-gray)}
</style>
<div class="w">
  <div class="zone z1">最初はブレが大きい</div>
  ${step >= 1 ? `<div class="zone z2">期待値に収束</div>` : ""}
  <div class="chart">
    <svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <line class="ev h" x1="0" y1="30" x2="100" y2="30"/>
      <line class="ev l" x1="0" y1="70" x2="100" y2="70"/>
      <line class="axis" x1="0" y1="0" x2="0" y2="100"/>
      <line class="axis" x1="0" y1="100" x2="100" y2="100"/>
    </svg>
    ${part("p1", 0, CUT + 1, 0, cutX)}
    ${step >= 1 ? part("p2", CUT, 111, cutX, 100 - cutX) : ""}
  </div>
  <div class="lab h">期待値 高い馬</div>
  <div class="lab l">期待値 低い馬</div>
  <div class="x">賭けた回数 →</div>
</div>`;
  }
  play(d) {
    this.stop();
    const step = this.step();
    const duration = Math.max(300, d.duration || 1200), delay = d.delay || 0;
    const el = this.shadowRoot.querySelector(step >= 1 ? ".p2" : ".p1");
    if (el) this._anims.push(el.animate(
      [{ clipPath: "inset(-20% 100% -20% -2%)" }, { clipPath: "inset(-20% -2% -20% -2%)" }],
      { duration, delay, easing: "ease-out", fill: "backwards" }));
    if (step >= 1) {
      const z = this.shadowRoot.querySelector(".z2");
      if (z) this._anims.push(z.animate([{ opacity: 0 }, { opacity: 1 }],
        { duration: duration * 0.4, delay: delay + duration * 0.6, fill: "backwards" }));
    }
  }
});
