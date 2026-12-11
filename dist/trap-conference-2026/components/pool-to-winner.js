// mzslide:generated
customElements.define("pool-to-winner", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const cut = Number(this.getAttribute("cut") || 20);
    const pay = 100 - cut;
    const wari = (n) => (n % 10 === 0 ? (n / 10) + "割" : n + "%");
    const poolTop = 6, poolH = 68;
    const cutH = poolH * cut / 100;
    const mid = poolTop + cutH + (poolH - cutH) / 2;
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;position:relative;width:100%;height:100%;overflow:hidden;font-family:var(--mz-sans);color:var(--mz-text)}
.abs{position:absolute}
.cut{left:3cqw;width:22cqw;top:${poolTop}cqh;height:${cutH}cqh;background:var(--mz-gray);opacity:.75;border-radius:.6cqh .6cqh 0 0}
.pay{left:3cqw;width:22cqw;top:${poolTop + cutH}cqh;height:${poolH - cutH}cqh;background:var(--mz-teal);border-radius:0 0 .6cqh .6cqh}
.cap{left:0;width:28cqw;top:${poolTop + poolH + 3}cqh;text-align:center;font-size:var(--mz-size-sub);display:flex;gap:1cqw;justify-content:center;align-items:center;white-space:nowrap}
.ic{display:inline-block;flex:none}
.cutlabel{left:27cqw;top:${poolTop}cqh;height:${cutH}cqh;display:flex;align-items:center;gap:1cqw;font-size:var(--mz-size-sub);color:var(--mz-gray);white-space:nowrap}
.arrowwrap{left:25cqw;width:32cqw;top:${mid - 9}cqh;height:18cqh}
.arrow{width:100%;height:100%;background:var(--mz-teal);clip-path:polygon(0 30%,80% 30%,80% 0,100% 50%,80% 100%,80% 70%,0 70%)}
.num{left:25cqw;width:27cqw;top:${mid - 9}cqh;transform:translateY(-92%);text-align:center;font-size:var(--mz-size-title);font-weight:800;color:var(--mz-red);line-height:1;white-space:nowrap}
.win{left:59cqw;top:${mid}cqh;transform:translateY(-50%);display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-body);font-weight:700;white-space:nowrap}
.lose{left:61cqw;display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub);color:var(--mz-gray);white-space:nowrap}
</style>
<div class="abs cut"></div>
<div class="abs pay"></div>
<div class="abs cap"><span class="ic" style="width:11cqh;height:11cqh;background:var(--mz-sym-kakekin) center/contain no-repeat"></span>全員の掛け金</div>
<div class="abs cutlabel"><span class="ic" style="width:9cqh;height:9cqh;background:var(--mz-sym-koujo) center/contain no-repeat"></span>控除 ${wari(cut)}</div>
<div class="abs arrowwrap" id="aw"><div class="arrow"></div></div>
<div class="abs num" id="num">${wari(pay)}</div>
<div class="abs win" id="win"><span class="ic" style="width:18cqh;height:18cqh;background:var(--mz-sym-baken) center/contain no-repeat"></span>当たった人</div>
<div class="abs lose" style="top:${mid + 15}cqh"><span class="ic" style="width:11cqh;height:11cqh;background:var(--mz-sym-hazure-baken) center/contain no-repeat"></span>外れ 0</div>
<div class="abs lose" style="top:${mid + 28}cqh"><span class="ic" style="width:11cqh;height:11cqh;background:var(--mz-sym-hazure-baken) center/contain no-repeat"></span>外れ 0</div>`;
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
