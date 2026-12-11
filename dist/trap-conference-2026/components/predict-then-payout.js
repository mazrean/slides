// mzslide:generated
customElements.define("predict-then-payout", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const tickets = (n) => Array.from({ length: n }, () => '<i class="sym baken tk"></i>').join("");
    this.shadowRoot.innerHTML = `
<style>
:host { display:block; width:100%; height:100%; font-family:var(--mz-sans); color:var(--mz-text); }
.wrap { display:grid; grid-template-columns: 34cqw 17cqw 46cqw; column-gap:1.3cqw; width:100%; height:100%; align-items:stretch; }
.col { display:flex; flex-direction:column; min-width:0; }
.cap { font-size:var(--mz-size-caption); color:var(--mz-gray); display:flex; align-items:center; gap:1cqw; height:14cqh; white-space:nowrap; }
.sym { display:inline-block; flex:none; width:11cqh; height:11cqh; background:center/contain no-repeat; }
.uma { background-image:var(--mz-sym-uma); width:17cqh; height:17cqh; }
.baken { background-image:var(--mz-sym-baken); }
.hazure { background-image:var(--mz-sym-hazure-baken); }
.yosou { background-image:var(--mz-sym-yosou); }
.kakekin { background-image:var(--mz-sym-kakekin); }
.koujo { background-image:var(--mz-sym-koujo); }
.rows { flex:1; display:flex; flex-direction:column; justify-content:space-around; }
.row { display:flex; align-items:center; gap:0.8cqw; height:22cqh; white-space:nowrap; }
.tk { width:9cqh; height:9cqh; }
.first { font-size:var(--mz-size-caption); font-weight:700; border:0.5cqh solid var(--mz-text); border-radius:1.5cqh; padding:0 1cqw; margin-left:0.6cqw; }
:host(:not([data-step="0"])) .lose { opacity:.35; }
:host([data-step="0"]) .s2 { visibility:hidden; }
.bar { flex:1; display:flex; flex-direction:column; margin:0 1cqw; }
.cut { flex:2; background:var(--mz-gray); }
.pay { flex:8; background:var(--mz-teal); }
.flow { display:grid; grid-template-columns:19cqw auto; grid-template-rows:auto auto 14cqh auto; column-gap:1.5cqw; align-content:center; justify-content:start; align-items:center; }
.kj { grid-column:1; grid-row:1; font-size:var(--mz-size-caption); color:var(--mz-gray); display:flex; align-items:center; justify-content:center; gap:0.6cqw; white-space:nowrap; }
.kj .sym { width:8cqh; height:8cqh; }
.eight { grid-column:1; grid-row:2; font-size:var(--mz-size-title); font-weight:800; color:var(--mz-red); line-height:1.15; text-align:center; }
.arrow { grid-column:1; grid-row:3; height:13cqh; background:var(--mz-teal); clip-path:polygon(0 30%, 72% 30%, 72% 0, 100% 50%, 72% 100%, 72% 70%, 0 70%); transform-origin:left center; margin-left:-2.3cqw; }
.hit { grid-column:2; grid-row:3; font-size:var(--mz-size-sub); font-weight:700; display:flex; align-items:center; gap:1cqw; white-space:nowrap; }
.hit .sym { width:14cqh; height:14cqh; }
.miss { grid-column:2; grid-row:4; font-size:var(--mz-size-caption); color:var(--mz-gray); display:flex; align-items:center; gap:1cqw; white-space:nowrap; padding-top:2cqh; }
.miss .sym { width:9cqh; height:9cqh; }
</style>
<div class="wrap">
  <div class="col">
    <div class="cap"><i class="sym yosou"></i>勝つ馬を予想</div>
    <div class="rows">
      <div class="row win"><i class="sym uma"></i>${tickets(2)}<b class="first s2">1着</b></div>
      <div class="row lose"><i class="sym uma"></i>${tickets(4)}</div>
      <div class="row lose"><i class="sym uma"></i>${tickets(3)}</div>
    </div>
  </div>
  <div class="col s2">
    <div class="cap"><i class="sym kakekin"></i>掛け金</div>
    <div class="bar"><div class="cut"></div><div class="pay"></div></div>
  </div>
  <div class="flow s2">
    <div class="kj"><i class="sym koujo"></i>控除 2割</div>
    <div class="eight">8割</div>
    <div class="arrow"></div>
    <div class="hit"><i class="sym baken"></i>当てた人</div>
    <div class="miss"><i class="sym hazure"></i>外れ 0</div>
  </div>
</div>`;
    if (this._bound) return;
    this._bound = true;
    this._anims = [];
    this.addEventListener("mz-play", (e) => {
      const d = e.detail || {};
      const dur = d.duration || 600, delay = d.delay || 0, step = d.step || 0;
      const r = this.shadowRoot;
      this._stop();
      if (step === 0) {
        r.querySelectorAll(".tk").forEach((el, i) => {
          this._anims.push(el.animate(
            [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
            { duration: dur * 0.4, delay: delay + i * dur * 0.07, fill: "backwards", easing: "ease-out" }));
        });
      } else {
        const arrow = r.querySelector(".arrow");
        const hit = r.querySelector(".hit");
        this._anims.push(arrow.animate(
          [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          { duration: dur * 0.7, delay, fill: "backwards", easing: "ease-out" }));
        this._anims.push(hit.animate(
          [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }],
          { duration: dur * 0.3, delay: delay + dur * 0.7, fill: "backwards", easing: "ease-out" }));
      }
    });
    this.addEventListener("mz-stop", () => this._stop());
  }
  _stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
});
