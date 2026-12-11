// mzslide:generated
customElements.define("ev-converge", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const hi = this.getAttribute("high") || "期待値 高い馬";
    const lo = this.getAttribute("low") || "期待値 低い馬";
    const base = this.getAttribute("base") || "損得なし";
    const xl = this.getAttribute("xlabel") || "賭けた回数";
    const N = 150;
    const mk = (seed, target) => {
      let s = seed;
      const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 2147483648 - 1; };
      let d = "";
      for (let i = 0; i <= N; i++) {
        const env = 46 / (1 + i / 13);
        let y = target + rnd() * env;
        if (i === N) y = target;
        y = Math.max(4, Math.min(96, y));
        d += (i ? "L" : "M") + (i / N * 100).toFixed(2) + " " + y.toFixed(2);
      }
      return d;
    };
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;width:100%;height:100%;container-type:size;font-family:var(--mz-sans);color:var(--mz-text)}
.wrap{position:relative;width:100cqw;height:100cqh}
.plot{position:absolute;left:2cqw;top:4cqh;width:66cqw;height:80cqh}
svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
path,line{fill:none;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.axis{stroke:var(--mz-gray);stroke-width:1.5}
.base{stroke:var(--mz-gray);stroke-width:1.5;stroke-dasharray:6 6}
.hi{stroke:var(--mz-teal);stroke-width:3}
.lo{stroke:var(--mz-gray);stroke-width:3}
.lines{position:absolute;inset:0}
.cap{position:absolute;font-size:var(--mz-size-caption);color:var(--mz-gray);white-space:nowrap}
.x{right:0;top:100%;margin-top:1cqh}
.b{right:1cqw;top:50%;transform:translateY(-115%)}
.gap{position:absolute;left:69.5cqw;top:calc(4cqh + 80cqh * .28);height:calc(80cqh * .44);width:1.6cqw;border:3px solid var(--mz-red);border-left:none;box-sizing:border-box}
.lab{position:absolute;left:73cqw;display:flex;align-items:center;gap:1cqw;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap;transform:translateY(-50%)}
.lab i{display:block;width:9cqh;height:9cqh;flex:none;background:var(--mz-sym-expected-value) center/contain no-repeat}
.lh{top:calc(4cqh + 80cqh * .28);color:var(--mz-teal)}
.ll{top:calc(4cqh + 80cqh * .72);color:var(--mz-gray)}
.ll i{opacity:.45}
</style>
<div class="wrap">
  <div class="plot">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <line class="axis" x1="0" y1="0" x2="0" y2="100"/>
      <line class="axis" x1="0" y1="100" x2="100" y2="100"/>
      <line class="base" x1="0" y1="50" x2="100" y2="50"/>
    </svg>
    <div class="lines">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path class="lo" d="${mk(7, 72)}"/>
        <path class="hi" d="${mk(42, 28)}"/>
      </svg>
    </div>
    <div class="cap b"></div>
    <div class="cap x"></div>
  </div>
  <div class="gap"></div>
  <div class="lab lh"><i></i><span></span></div>
  <div class="lab ll"><i></i><span></span></div>
</div>`;
    const r = this.shadowRoot;
    r.querySelector(".b").textContent = base;
    r.querySelector(".x").textContent = xl + " →";
    r.querySelector(".lh span").textContent = hi;
    r.querySelector(".ll span").textContent = lo;
    if (!this._bound) {
      this._bound = true;
      this._anims = [];
      this.addEventListener("mz-play", (e) => {
        const dt = (e && e.detail) || {};
        const d = dt.duration || 1500, delay = dt.delay || 0;
        this._stop();
        const root = this.shadowRoot;
        const lines = root.querySelector(".lines");
        const gap = root.querySelector(".gap");
        this._anims.push(lines.animate(
          [{ clipPath: "inset(-10% 100% -10% 0)" }, { clipPath: "inset(-10% 0 -10% 0)" }],
          { duration: d * 0.8, delay, fill: "backwards", easing: "ease-out" }));
        this._anims.push(gap.animate(
          [{ opacity: 0, transform: "scaleY(0)" }, { opacity: 1, transform: "scaleY(1)" }],
          { duration: d * 0.2, delay: delay + d * 0.8, fill: "backwards", easing: "ease-out" }));
      });
      this.addEventListener("mz-stop", () => this._stop());
    }
  }
  _stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
});
