// mzslide:generated
customElements.define("vote-surge", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const share = this.getAttribute("share") || "50.3";
    const drop = this.getAttribute("drop") || "15";
    const lineLabel = this.getAttribute("line-label") || "終了3分前";
    const endLabel = this.getAttribute("end-label") || "終了";
    const shareLabel = this.getAttribute("share-label") || "単勝の票";
    const oddsLabel = this.getAttribute("odds-label") || "期待値ありの馬";
    this.shadowRoot.innerHTML = `
<style>
:host { display:block; width:100%; height:100%; container-type:size; font-family:var(--mz-sans); color:var(--mz-text); }
.root { position:relative; width:100cqw; height:100cqh; }
.chart { position:absolute; left:0; top:0; width:58cqw; height:80cqh; border-bottom:0.6cqh solid var(--mz-gray); }
.chart svg { position:absolute; inset:0; width:100%; height:100%; }
.line { position:absolute; left:45%; top:-2cqh; bottom:-4cqh; border-left:0.5cqh dashed var(--mz-gray); }
.tick { position:absolute; top:84cqh; display:flex; align-items:center; gap:1cqw; font-size:var(--mz-size-caption); color:var(--mz-gray); white-space:nowrap; }
.t3 { left:26.1cqw; transform:translateX(-50%); }
.tend { left:58cqw; transform:translateX(-100%); }
.timer { width:11cqh; height:11cqh; background:var(--mz-sym-last-3min) center/contain no-repeat; }
.brace { position:absolute; left:59.5cqw; top:6.4cqh; height:37cqh; width:1.5cqw; border:0.6cqh solid var(--mz-red); border-left:none; }
.share { position:absolute; left:62.5cqw; top:6.4cqh; height:37cqh; display:flex; flex-direction:column; justify-content:center; }
.share b { font-size:var(--mz-size-title); color:var(--mz-red); line-height:1.1; }
.share span { font-size:var(--mz-size-caption); color:var(--mz-gray); }
.odds { position:absolute; right:3cqw; top:0; width:19cqw; height:80cqh; display:flex; flex-direction:column; align-items:center; }
.oicon { width:15cqh; height:15cqh; background:var(--mz-sym-odds) center/contain no-repeat; }
.gauge { position:relative; width:7cqw; height:34cqh; margin-top:2cqh; border:0.5cqh dashed var(--mz-gray); border-bottom:none; box-sizing:border-box; }
.bar { position:absolute; left:0; right:0; bottom:0; height:${100 - Number(drop)}%; background:var(--mz-teal); transform-origin:bottom; }
.dropv { font-size:var(--mz-size-body); font-weight:700; margin-top:1cqh; white-space:nowrap; line-height:1.2; }
.ocap { font-size:var(--mz-size-caption); color:var(--mz-gray); white-space:nowrap; }
</style>
<div class="root">
  <div class="chart">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,100 L0,96 Q30,84 45,54.3 L100,54.3 L100,100 Z" fill="var(--mz-teal)"/></svg>
    <svg class="rush" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M45,54.3 L54.2,51.6 L63.3,49.2 L72.5,43.8 L81.7,41 L90.2,32.5 L100,8 L100,54.3 Z" fill="var(--mz-red)"/></svg>
    <div class="line"></div>
  </div>
  <div class="tick t3"><div class="timer"></div>${lineLabel}</div>
  <div class="tick tend">${endLabel}</div>
  <div class="brace"></div>
  <div class="share"><b>${share}%</b><span>${shareLabel}</span></div>
  <div class="odds">
    <div class="oicon"></div>
    <div class="gauge"><div class="bar"></div></div>
    <div class="dropv">約${drop}%↓</div>
    <div class="ocap">${oddsLabel}</div>
  </div>
</div>`;
    if (!this._bound) {
      this._bound = true;
      this._anims = [];
      this.addEventListener("mz-play", (e) => {
        const d = (e.detail && e.detail.duration) || 1200;
        const delay = (e.detail && e.detail.delay) || 0;
        const rush = this.shadowRoot.querySelector(".rush");
        const bar = this.shadowRoot.querySelector(".bar");
        const drop = Number(this.getAttribute("drop") || "15");
        this._anims.forEach((a) => a.cancel());
        this._anims = [
          rush.animate([{ clipPath: "inset(0 55% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: d, delay, easing: "ease-in", fill: "backwards" }),
          bar.animate([{ transform: `scaleY(${100 / (100 - drop)})` }, { transform: "scaleY(1)" }], { duration: d, delay, easing: "ease-in", fill: "backwards" }),
        ];
      });
      this.addEventListener("mz-stop", () => { this._anims.forEach((a) => a.cancel()); this._anims = []; });
    }
  }
});
