// mzslide:generated
customElements.define("vote-converge-gap", class extends HTMLElement {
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
  // 模式の値（測った値ではない）。5 頭の合計は 100
  get before() { return [40, 24, 13, 12, 11]; }
  get ai() { return [28, 19, 30, 13, 10]; }
  get real() { return [24, 18, 27, 24, 7]; }
  get cur() { const s = this.getAttribute("data-step"); return s === "0" ? 0 : s === "1" ? 1 : 2; }
  x(i) { return 30 + i * 16; }
  y(v) { return 6 + (1 - v / 44) * 68; }
  path(vals) { return "M" + vals.map((v, i) => this.x(i) + " " + this.y(v)).join(" L"); }
  render() {
    const step = this.cur;
    const votes = step === 0 ? this.before : this.ai;
    const names = ["A", "B", "C", "D", "E"];
    const dots = (vals, cls) => vals.map((v, i) =>
      `<i class="dot ${cls}" data-i="${i}" style="left:${this.x(i)}%;top:${this.y(v)}%"></i>`).join("");
    const gap = step === 1
      ? `<path class="gap" d="M${this.x(2)} ${this.y(this.before[2]) - 2.5} L${this.x(2)} ${this.y(this.ai[2]) + 4}"/>`
      : step === 2
        ? `<path class="gap" d="M${this.x(3)} ${this.y(this.ai[3]) - 4} L${this.x(3)} ${this.y(this.real[3]) + 4}"/>` : "";
    const red = step === 1
      ? `<div class="lab red" style="left:${this.x(2) + 3}%;top:${this.y(21)}%">↑ 直前の票</div>`
      : step === 2
        ? `<div class="lab red" style="left:${this.x(3) + 1}%;top:${this.y(32)}%">当てる差</div>` : "";
    const top = step === 2 ? [17, 35, 53] : [this.y(40) - 2, this.y(28) + 4, 0];
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.box{position:absolute;inset:0}
svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
path{fill:none;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.ai{stroke:var(--mz-orange);stroke-width:11;opacity:.55}
.ghost{stroke:var(--mz-purple);stroke-width:3;stroke-dasharray:7 7;opacity:.45}
.vote{stroke:var(--mz-purple);stroke-width:4.5}
.real{stroke:var(--mz-teal);stroke-width:4.5}
.gap{stroke:var(--mz-red);stroke-width:6}
.axis{stroke:var(--mz-gray);stroke-width:2}
.dot{position:absolute;width:2.2cqw;height:2.2cqw;border-radius:50%;transform:translate(-50%,-50%)}
.dot.v{background:var(--mz-purple)}
.dot.r{background:var(--mz-teal)}
.dot.g{background:var(--mz-purple);opacity:.4;width:1.5cqw;height:1.5cqw}
.lab{position:absolute;display:flex;align-items:center;gap:1.2cqw;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap;transform:translateY(-50%)}
.lab .ic{width:5.5cqw;height:5.5cqw;flex:none;background:center/contain no-repeat}
.side{right:${100 - this.x(0) + 3}%}
.red{color:var(--mz-red);font-size:var(--mz-size-body)}
.h{position:absolute;top:83%;display:flex;align-items:center;gap:.8cqw;transform:translateX(-50%);font-size:var(--mz-size-sub)}
.h .ic{width:5cqw;height:5cqw;background:var(--mz-sym-uma) center/contain no-repeat}
</style>
<div class="box">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <path class="axis" d="M21 79 L98 79"/>
    <path class="ai" d="${this.path(this.ai)}"/>
    ${step === 1 ? `<path class="ghost" d="${this.path(this.before)}"/>` : ""}
    ${step === 1 ? gap : ""}
    <path class="vote" d="${this.path(votes)}"/>
    ${step === 2 ? `<path class="real" d="${this.path(this.real)}"/>${gap}` : ""}
  </svg>
  ${step === 1 ? dots(this.before, "g") : ""}
  ${dots(votes, "v")}
  ${step === 2 ? dots(this.real, "r") : ""}
  <div class="lab side" style="top:${top[0]}%;color:var(--mz-purple)"><span class="ic" style="background-image:var(--mz-sym-hyou)"></span>${step === 2 ? "最終の票" : "3分前の票"}</div>
  <div class="lab side" style="top:${top[1]}%;color:var(--mz-orange)"><span class="ic" style="background-image:var(--mz-sym-yosou-ai)"></span>AIの予想勝率</div>
  ${step === 2 ? `<div class="lab side" style="top:${top[2]}%;color:var(--mz-teal)"><span class="ic" style="background-image:var(--mz-sym-shouritsu)"></span>実勝率</div>` : ""}
  ${red}
  ${names.map((n, i) => `<div class="h" style="left:${this.x(i)}%"><span class="ic"></span>${n}</div>`).join("")}
</div>`;
  }
  play(d) {
    this.stop();
    const step = this.cur;
    if (step === 0) return;
    const o = { duration: Math.max(900, d.duration || 1200), delay: d.delay || 0, easing: "ease-in-out", fill: "backwards" };
    const r = this.shadowRoot;
    const from = step === 1 ? this.before : this.ai;
    const to = step === 1 ? this.ai : this.real;
    const line = r.querySelector(step === 1 ? ".vote" : ".real");
    this._anims.push(line.animate({ d: [`path("${this.path(from)}")`, `path("${this.path(to)}")`] }, o));
    r.querySelectorAll(step === 1 ? ".dot.v" : ".dot.r").forEach((el) => {
      const i = +el.dataset.i;
      this._anims.push(el.animate({ top: [this.y(from[i]) + "%", this.y(to[i]) + "%"] }, o));
    });
    this._anims.push(r.querySelector(".gap").animate({ opacity: [0, 0, 1] }, o));
    this._anims.push(r.querySelector(".red").animate({ opacity: [0, 0, 1] }, o));
  }
});
