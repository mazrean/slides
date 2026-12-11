// mzslide:generated
customElements.define("vote-last3min", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const after = parseFloat(this.getAttribute("after") || "50.3");
    const before = 100 - after;
    this._after = after;
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;width:100%;height:100%;container-type:size;font-family:var(--mz-sans);color:var(--mz-text)}
.w{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:3cqh}
.top,.bot{display:flex;width:100%}
.top{align-items:flex-end;height:20cqh}
.l{width:${before}%;display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub)}
.r{width:${after}%;display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub)}
.ic{width:16cqh;height:16cqh;flex:none}
.vote{background:var(--mz-sym-vote) center/contain no-repeat}
.timer{background:var(--mz-sym-last-3min) center/contain no-repeat}
.cd{font-family:var(--mz-mono);font-weight:700;font-size:var(--mz-size-body)}
.bar{display:flex;width:100%;height:36cqh}
.a{width:${before}%;background:var(--mz-teal);transform-origin:left center}
.b{width:${after}%;position:relative}
.bf{position:absolute;inset:0;background:var(--mz-red);transform-origin:left center}
.num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--mz-white);font-weight:800;font-size:var(--mz-size-display);line-height:1}
.bot{height:14cqh;position:relative;font-size:var(--mz-size-caption);color:var(--mz-gray)}
.tick{position:absolute;left:${before}%;top:0;transform:translateX(-50%);white-space:nowrap;display:flex;flex-direction:column;align-items:center}
.tick i{display:block;width:2px;height:4cqh;background:var(--mz-gray)}
.end{position:absolute;right:0;top:0;display:flex;flex-direction:column;align-items:flex-end}
.end i{display:block;width:2px;height:4cqh;background:var(--mz-gray)}
</style>
<div class="w">
  <div class="top">
    <div class="l"><span class="ic vote"></span><span>単勝の票</span></div>
    <div class="r"><span class="ic timer"></span><span>発走まで</span><span class="cd">0:00</span></div>
  </div>
  <div class="bar">
    <div class="a"></div>
    <div class="b"><div class="bf"></div><div class="num">${after}%</div></div>
  </div>
  <div class="bot">
    <div class="tick"><i></i><span>発走3分前</span></div>
    <div class="end"><i></i><span>発走</span></div>
  </div>
</div>`;
    if (!this._bound) {
      this._bound = true;
      this.addEventListener("mz-play", (e) => this._play(e.detail || {}));
      this.addEventListener("mz-stop", () => this._stop());
    }
  }
  _stop() {
    (this._anims || []).forEach((a) => a.cancel());
    this._anims = [];
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    const cd = this.shadowRoot && this.shadowRoot.querySelector(".cd");
    if (cd) cd.textContent = "0:00";
  }
  _play(d) {
    this._stop();
    const root = this.shadowRoot;
    const total = Math.max(Number(d.duration) || 0, 3200);
    const delay = Number(d.delay) || 0;
    const p1 = 0.3;
    const after = this._after;
    // 発走までの秒 → その時刻より後に入った票の割合（台帳 L365）
    const pts = [[180, 50.3], [150, 47.4], [120, 44.8], [90, 38.9], [60, 35.9], [32, 26.6], [0, 0]];
    const frac = (v) => Math.max(0, Math.min(1, (after - v) / after));
    const kf = [{ transform: "scaleX(0)", offset: 0 }, { transform: "scaleX(0)", offset: p1 }];
    pts.slice(1).forEach(([s, v]) => kf.push({ transform: `scaleX(${frac(v)})`, offset: p1 + (1 - p1) * (180 - s) / 180 }));
    const opt = { duration: total, delay, fill: "backwards", easing: "linear" };
    this._anims = [
      root.querySelector(".a").animate([{ transform: "scaleX(0)", offset: 0 }, { transform: "scaleX(1)", offset: p1 }, { transform: "scaleX(1)", offset: 1 }], opt),
      root.querySelector(".bf").animate(kf, opt),
      root.querySelector(".num").animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.9 }, { opacity: 1, offset: 1 }], opt),
    ];
    const cd = root.querySelector(".cd");
    const t0 = performance.now() + delay;
    const tick = (now) => {
      const p = (now - t0) / total;
      const q = Math.max(0, Math.min(1, (p - p1) / (1 - p1)));
      const s = Math.round(180 * (1 - q));
      cd.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      this._raf = p < 1 ? requestAnimationFrame(tick) : 0;
    };
    cd.textContent = "3:00";
    this._raf = requestAnimationFrame(tick);
  }
});
