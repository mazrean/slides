// mzslide:generated
customElements.define("ev-running-mean", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const evLabel = this.getAttribute("ev-label") || "期待値";
    const lineLabel = this.getAttribute("line-label") || "回収率";
    const xLabel = this.getAttribute("x-label") || "レース数 →";
    const earlyLabel = this.getAttribute("early-label") || "少ないうちは運";
    // 決まった種で、暴れながら幅が狭まる線を作る。数値は見せず、形だけ使う(模式図)
    let s = 20261212;
    const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const N = 130, W = 1000, H = 400, mid = H / 2;
    let z = 0; const pts = [];
    for (let i = 0; i < N; i++) {
      z = 0.35 * z + (rnd() * 2 - 1);
      const env = 1 / Math.pow(1 + i / 16, 1.15);
      const x = 6 + (i / (N - 1)) * (W - 6);
      const y = Math.max(12, Math.min(H - 12, mid - z * env * 190));
      pts.push((i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1));
    }
    this.shadowRoot.innerHTML = `
<style>
:host { display:block; width:100%; height:100%; container-type:size; font-family:var(--mz-sans); color:var(--mz-text); }
.wrap { position:absolute; inset:0; display:grid; grid-template-columns: 1fr auto; grid-template-rows: 1fr auto; column-gap:2cqw; }
.plot { position:relative; border-left:2px solid var(--mz-gray); border-bottom:2px solid var(--mz-gray); min-height:0; }
svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.run { position:absolute; inset:0; }
.early { position:absolute; left:20%; top:3%; font-size:var(--mz-size-caption); color:var(--mz-gray); }
.name { position:absolute; left:3%; bottom:4%; font-size:var(--mz-size-caption); color:var(--mz-teal); font-weight:700; }
.x { grid-column:1; text-align:right; font-size:var(--mz-size-caption); color:var(--mz-gray); padding-top:1cqh; }
.ev { grid-column:2; grid-row:1; align-self:center; display:flex; align-items:center; gap:1cqw; font-size:var(--mz-size-body); font-weight:700; color:var(--mz-red); white-space:nowrap; }
.sym { width:9cqh; height:9cqh; max-width:44px; max-height:44px; background:var(--mz-sym-expected-value) center/contain no-repeat; }
</style>
<div class="wrap">
  <div class="plot">
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" y1="${mid}" x2="${W}" y2="${mid}" stroke="var(--mz-red)" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>
    <div class="run"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${pts.join(" ")}" fill="none" stroke="var(--mz-teal)" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg></div>
    <div class="early">${earlyLabel}</div>
    <div class="name">${lineLabel}</div>
  </div>
  <div class="ev"><span class="sym"></span><span>${evLabel}</span></div>
  <div class="x">${xLabel}</div>
</div>`;
    if (!this._bound) {
      this._bound = true;
      this.addEventListener("mz-play", (e) => {
        const d = (e.detail && e.detail.duration) || 1600;
        const delay = (e.detail && e.detail.delay) || 0;
        const run = this.shadowRoot.querySelector(".run");
        if (!run) return;
        if (this._anim) this._anim.cancel();
        this._anim = run.animate(
          [{ clipPath: "inset(-10% 100% -10% 0)" }, { clipPath: "inset(-10% -1% -10% 0)" }],
          { duration: Math.max(d, 1800), delay, easing: "linear", fill: "backwards" }
        );
      });
      this.addEventListener("mz-stop", () => { if (this._anim) { this._anim.cancel(); this._anim = null; } });
    }
  }
});
