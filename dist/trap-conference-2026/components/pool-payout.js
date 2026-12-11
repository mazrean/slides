// mzslide:generated
customElements.define("pool-payout", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const cut = Number(this.getAttribute("cut") || 20);
    const pay = 100 - cut;
    const wari = (n) => (n % 10 === 0 ? (n / 10) + "割" : n + "%");
    this.shadowRoot.innerHTML = `
<style>
  :host { display:block; width:100%; height:100%; container-type:size; font-family:var(--mz-sans); color:var(--mz-text); }
  .wrap { width:100cqw; height:100cqh; display:grid; grid-template-columns: 20cqw 7cqw 37cqw 6cqw 30cqw; box-sizing:border-box; }
  .col, .arrow, .who { display:grid; grid-template-rows: 26cqh 54cqh 20cqh; justify-items:center; }
  .cap { grid-row:3; font-size:var(--mz-size-sub); align-self:center; white-space:nowrap; line-height:1.1; }
  .icon { grid-row:1; width:16cqh; height:16cqh; align-self:end; margin-bottom:2cqh; background:var(--mz-sym-kakekin) center/contain no-repeat; }
  .bar { grid-row:2; width:16cqw; height:54cqh; background:var(--mz-teal); border-radius:1.2cqh; }
  .arrow i { grid-row:2; align-self:center; font-style:normal; font-size:var(--mz-size-body); color:var(--mz-gray); line-height:1; }
  .arrow.win i { color:var(--mz-teal); align-self:start; margin-top:3cqh; }
  .mid { justify-items:start; }
  .stack { grid-row:2; position:relative; width:16cqw; height:54cqh; }
  .ghost { position:absolute; left:0; top:0; width:100%; height:${cut}%; box-sizing:border-box; border:0.5cqh dashed var(--mz-gray); border-radius:1.2cqh; }
  .slice { position:absolute; left:0; top:0; width:100%; height:${cut}%; background:var(--mz-gray); border-radius:1.2cqh; transform:translate(0,-15cqh); }
  .cutlab { position:absolute; left:17.5cqw; top:-15cqh; height:${cut}%; display:flex; align-items:center; gap:1cqw; white-space:nowrap; font-size:var(--mz-size-sub); color:var(--mz-gray); }
  .cutlab b { width:9cqh; height:9cqh; background:var(--mz-sym-koujo) center/contain no-repeat; }
  .pay { position:absolute; left:0; bottom:0; width:100%; height:${pay}%; background:var(--mz-teal); border-radius:1.2cqh; }
  .num { position:absolute; left:17.5cqw; bottom:10cqh; font-size:min(var(--mz-size-display), 22cqh); font-weight:700; color:var(--mz-red); line-height:1; white-space:nowrap; transform-origin:left bottom; }
  .mid .cap { width:16cqw; text-align:center; }
  .who { justify-items:start; }
  .rows { grid-row:2; display:grid; grid-template-rows: 1fr 1fr 1fr; align-items:center; }
  .row { display:flex; align-items:center; gap:1.5cqw; white-space:nowrap; font-size:var(--mz-size-sub); }
  .row b { width:13cqh; height:13cqh; flex:none; }
  .hit b { background:var(--mz-sym-baken) center/contain no-repeat; }
  .miss b { background:var(--mz-sym-hazure-baken) center/contain no-repeat; }
  .hit span { font-weight:700; }
  .miss { color:var(--mz-gray); }
</style>
<div class="wrap">
  <div class="col"><div class="icon"></div><div class="bar"></div><div class="cap">全員の掛け金</div></div>
  <div class="arrow"><i>▶</i></div>
  <div class="col mid">
    <div class="stack">
      <div class="ghost"></div>
      <div class="slice"></div>
      <div class="cutlab"><b></b>控除 ${wari(cut)}</div>
      <div class="pay"></div>
      <div class="num">${wari(pay)}</div>
    </div>
    <div class="cap">分配</div>
  </div>
  <div class="arrow win"><i>▶</i></div>
  <div class="who">
    <div class="rows">
      <div class="row hit"><b></b><span>当たり 総どり</span></div>
      <div class="row miss"><b></b><span>外れ 0</span></div>
      <div class="row miss"><b></b><span>外れ 0</span></div>
    </div>
  </div>
</div>`;
    this._anims = [];
    if (!this._bound) {
      this._bound = true;
      this.addEventListener("mz-play", (e) => {
        this._stop();
        const d = (e.detail && e.detail.duration) || 900;
        const delay = (e.detail && e.detail.delay) || 0;
        const r = this.shadowRoot;
        const slice = r.querySelector(".slice"), lab = r.querySelector(".cutlab"), num = r.querySelector(".num");
        if (!slice) return;
        const cs = getComputedStyle(this);
        const teal = cs.getPropertyValue("--mz-teal").trim() || "teal";
        const gray = cs.getPropertyValue("--mz-gray").trim() || "gray";
        this._anims.push(slice.animate(
          [{ transform: "translate(0,0)", background: teal, offset: 0 },
           { transform: "translate(0,0)", background: teal, offset: 0.25 },
           { transform: "translate(0,-15cqh)", background: gray, offset: 1 }],
          { duration: d, delay, easing: "ease-in-out", fill: "backwards" }));
        this._anims.push(lab.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: d * 0.3, delay: delay + d * 0.8, fill: "backwards" }));
        this._anims.push(num.animate(
          [{ opacity: 0, transform: "scale(0.6)" }, { opacity: 1, transform: "scale(1.15)", offset: 0.7 }, { opacity: 1, transform: "scale(1)" }],
          { duration: d * 0.5, delay: delay + d, easing: "ease-out", fill: "backwards" }));
      });
      this.addEventListener("mz-stop", () => this._stop());
    }
  }
  _stop() { (this._anims || []).forEach((a) => { try { a.cancel(); } catch (_) {} }); this._anims = []; }
});
