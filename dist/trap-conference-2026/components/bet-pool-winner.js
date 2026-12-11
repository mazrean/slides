// mzslide:generated
customElements.define("bet-pool-winner", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const cut = Number(this.getAttribute("cut") || 20);
    const pay = 100 - cut;
    const wari = (n) => (n % 10 === 0 ? (n / 10) + "割" : n + "%");
    const poolTop = 6, poolH = 68;
    const cutH = poolH * cut / 100;
    const mid = poolTop + cutH + (poolH - cutH) / 2;
    const sym = (id, s) => `<span class="ic" style="width:${s}cqh;height:${s}cqh;background:var(--mz-sym-${id}) center/contain no-repeat"></span>`;
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;position:relative;width:100%;height:100%;overflow:hidden;font-family:var(--mz-sans);color:var(--mz-text)}
.abs{position:absolute}
.ic{display:inline-block;flex:none}
.guess{left:0;width:19cqw;top:${mid}cqh;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:1.5cqh;font-size:var(--mz-size-sub);white-space:nowrap}
.guess .row{display:flex;align-items:center;gap:.8cqw}
.buy{left:19cqw;width:10cqw;top:${mid}cqh;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:1cqh}
.thin{width:100%;height:5cqh;background:var(--mz-teal);clip-path:polygon(0 35%,78% 35%,78% 0,100% 50%,78% 100%,78% 65%,0 65%)}
.buy .sp{height:12cqh}
.cut{left:30cqw;width:14cqw;top:${poolTop}cqh;height:${cutH}cqh;background:var(--mz-gray);opacity:.75;border-radius:.6cqh .6cqh 0 0}
.pay{left:30cqw;width:14cqw;top:${poolTop + cutH}cqh;height:${poolH - cutH}cqh;background:var(--mz-teal);border-radius:0 0 .6cqh .6cqh}
.cap{left:22cqw;width:30cqw;top:${poolTop + poolH + 3}cqh;font-size:var(--mz-size-sub);display:flex;gap:1cqw;justify-content:center;align-items:center;white-space:nowrap}
.cutlabel{left:45cqw;top:${poolTop}cqh;height:${cutH}cqh;display:flex;align-items:center;gap:1cqw;font-size:var(--mz-size-sub);color:var(--mz-gray);white-space:nowrap}
.arrowwrap{left:44cqw;width:19cqw;top:${mid - 9}cqh;height:18cqh}
.arrow{width:100%;height:100%;background:var(--mz-teal);clip-path:polygon(0 30%,72% 30%,72% 0,100% 50%,72% 100%,72% 70%,0 70%)}
.num{left:44cqw;width:16cqw;top:${mid - 9}cqh;transform:translateY(-92%);text-align:center;font-size:var(--mz-size-title);font-weight:800;color:var(--mz-red);line-height:1;white-space:nowrap}
.win{left:64cqw;top:${mid}cqh;transform:translateY(-50%);display:flex;align-items:center;gap:1cqw;font-size:var(--mz-size-body);font-weight:700;white-space:nowrap}
.lose{left:66cqw;display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub);color:var(--mz-gray);white-space:nowrap}
</style>
<div class="abs guess"><div class="row">${sym("uma", 20)}${sym("yosou", 16)}</div>勝つ馬を予想</div>
<div class="abs buy">${sym("baken", 12)}<div class="thin"></div><div class="sp"></div></div>
<div class="abs cut"></div>
<div class="abs pay"></div>
<div class="abs cap">${sym("kakekin", 11)}全員の掛け金</div>
<div class="abs cutlabel">${sym("koujo", 9)}控除 ${wari(cut)}</div>
<div class="abs arrowwrap" id="aw"><div class="arrow"></div></div>
<div class="abs num" id="num">${wari(pay)}</div>
<div class="abs win" id="win">${sym("baken", 16)}当たった人</div>
<div class="abs lose" style="top:${mid + 15}cqh">${sym("hazure-baken", 11)}外れ 0</div>
<div class="abs lose" style="top:${mid + 28}cqh">${sym("hazure-baken", 11)}外れ 0</div>`;
    if (!this._bound) {
      this._bound = true;
      this._anims = [];
      this.addEventListener("mz-play", (e) => {
        const d = (e.detail && e.detail.duration) || 800;
        const delay = (e.detail && e.detail.delay) || 0;
        this._stop();
        const aw = this.shadowRoot.getElementById("aw");
        const num = this.shadowRoot.getElementById("num");
        if (!aw || !num) return;
        this._anims.push(aw.animate(
          [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
          { duration: d, delay, easing: "ease-out", fill: "backwards" }));
        this._anims.push(num.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: d * 0.4, delay: delay + d * 0.6, fill: "backwards" }));
      });
      this.addEventListener("mz-stop", () => this._stop());
    }
  }
  _stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
});
