// mzslide:generated
customElements.define("vote-converge-ai", class extends HTMLElement {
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
  // 模式の値（測った値ではない）。前のスライドの折れ線と同じ形
  get before() { return [40, 24, 13, 12, 11]; }
  get ai() { return [28, 19, 30, 13, 10]; }
  x(i) { return 30 + i * 16; }
  y(v) { return 6 + (1 - v / 44) * 68; }
  path(vals) { return "M" + vals.map((v, i) => this.x(i) + " " + this.y(v)).join(" L"); }
  render() {
    const step = this.getAttribute("data-step");
    const done = step !== "0";
    const cur = done ? this.ai : this.before;
    const names = ["A", "B", "C", "D", "E"];
    const dots = (vals, cls) => vals.map((v, i) =>
      `<i class="dot ${cls}" data-i="${i}" style="left:${this.x(i)}%;top:${this.y(v)}%"></i>`).join("");
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.box{position:absolute;inset:0}
svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
path{fill:none;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.ai{stroke:var(--mz-orange);stroke-width:11;opacity:.55}
.ghost{stroke:var(--mz-purple);stroke-width:3;stroke-dasharray:7 7;opacity:.45}
.vote{stroke:var(--mz-purple);stroke-width:4.5}
.gap{stroke:var(--mz-red);stroke-width:6}
.axis{stroke:var(--mz-gray);stroke-width:2}
.dot{position:absolute;width:2.2cqw;height:2.2cqw;border-radius:50%;transform:translate(-50%,-50%)}
.dot.v{background:var(--mz-purple)}
.dot.g{background:var(--mz-purple);opacity:.4;width:1.5cqw;height:1.5cqw}
.lab{position:absolute;display:flex;align-items:center;gap:1.2cqw;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap;transform:translateY(-50%)}
.lab .ic{width:5.5cqw;height:5.5cqw;flex:none}
.l-ai{right:${100 - this.x(0) + 3}%;top:${this.y(this.ai[0]) + 4}%;color:var(--mz-orange)}
.l-ai .ic{background:var(--mz-sym-yosou-ai) center/contain no-repeat}
.l-g{right:${100 - this.x(0) + 3}%;top:${this.y(this.before[0]) - 2}%;color:var(--mz-purple)}
.l-g .ic{background:var(--mz-sym-hyou) center/contain no-repeat}
.l-red{left:${this.x(2) + 3}%;top:${this.y(21)}%;color:var(--mz-red);font-size:var(--mz-size-body)}
.h{position:absolute;top:83%;display:flex;align-items:center;gap:.8cqw;transform:translateX(-50%);font-size:var(--mz-size-sub)}
.h .ic{width:5cqw;height:5cqw;background:var(--mz-sym-uma) center/contain no-repeat}
.hide{visibility:hidden}
</style>
<div class="box">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <path class="axis" d="M21 79 L98 79"/>
    <path class="ai" d="${this.path(this.ai)}"/>
    <path class="ghost ${done ? "" : "hide"}" d="${this.path(this.before)}"/>
    <path class="gap ${done ? "" : "hide"}" d="M${this.x(2)} ${this.y(this.before[2]) - 2.5} L${this.x(2)} ${this.y(this.ai[2]) + 4}"/>
    <path class="vote" d="${this.path(cur)}"/>
  </svg>
  ${done ? dots(this.before, "g") : ""}
  ${dots(cur, "v")}
  <div class="lab l-g"><span class="ic"></span>3分前の票</div>
  <div class="lab l-ai"><span class="ic"></span>AIの予想勝率</div>
  <div class="lab l-red ${done ? "" : "hide"}">↑ 直前の票</div>
  ${names.map((n, i) => `<div class="h" style="left:${this.x(i)}%"><span class="ic"></span>${n}</div>`).join("")}
</div>`;
  }
  play(d) {
    this.stop();
    if (this.getAttribute("data-step") === "0") return;
    if (d.step === 0 && this.hasAttribute("data-step")) return;
    const o = { duration: Math.max(900, d.duration || 1200), delay: d.delay || 0, easing: "ease-in-out", fill: "backwards" };
    const r = this.shadowRoot;
    const vote = r.querySelector(".vote");
    this._anims.push(vote.animate({ d: [`path("${this.path(this.before)}")`, `path("${this.path(this.ai)}")`] }, o));
    r.querySelectorAll(".dot.v").forEach((el) => {
      const i = +el.dataset.i;
      this._anims.push(el.animate({ top: [this.y(this.before[i]) + "%", this.y(this.ai[i]) + "%"] }, o));
    });
    const gap = r.querySelector(".gap");
    this._anims.push(gap.animate({ opacity: [0, 0, 1] }, o));
    this._anims.push(r.querySelector(".l-red").animate({ opacity: [0, 0, 1] }, o));
  }
});
