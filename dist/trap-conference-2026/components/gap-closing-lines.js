// mzslide:generated
customElements.define("gap-closing-lines", class extends HTMLElement {
  static get observedAttributes() { return ["data-step"]; }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._anims = [];
    this._draw();
    if (!this._bound) {
      this._bound = true;
      this.addEventListener("mz-play", (e) => this._play(e.detail || {}));
      this.addEventListener("mz-stop", () => this._stop());
    }
  }
  attributeChangedCallback() { if (this.shadowRoot) { this._stop(); this._draw(); } }
  _step() {
    const s = this.getAttribute("data-step");
    return s === null ? 1 : Number(s);
  }
  _geo() {
    const xs = [22, 39.5, 57, 74.5, 92];
    const y = (v) => 74 - v * (70 / 45);
    const win = [31, 21, 28, 12, 8];
    const v0 = [43, 26, 11, 12, 8];
    const v1 = [35, 23, 20, 13, 9];
    const d = (a) => "M" + a.map((v, i) => xs[i] + " " + y(v).toFixed(2)).join(" L");
    return { xs, y, win, v0, v1, d };
  }
  _draw() {
    const g = this._geo();
    const last = this._step() >= 1;
    const v = last ? g.v1 : g.v0;
    const top = g.y(g.win[2]), bot = g.y(v[2]);
    const dots = (a, cls) => a.map((val, i) =>
      `<i class="dot ${cls}" data-i="${i}" style="left:${g.xs[i]}%;top:${g.y(val)}%"></i>`).join("");
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;position:relative;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
path{fill:none;stroke-width:4px;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.win{stroke:var(--mz-teal)}
.vote{stroke:var(--mz-purple)}
.ghost{stroke:var(--mz-purple);opacity:.3;stroke-dasharray:7 7;stroke-width:3px}
.axis{stroke:var(--mz-gray);stroke-width:2px}
.dot{position:absolute;width:2cqw;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%)}
.dot.w{background:var(--mz-teal)}
.dot.v{background:var(--mz-purple)}
.bar{position:absolute;left:57%;width:1.6cqw;transform:translateX(-50%);background:var(--mz-red);border-radius:.4cqw}
.gap{position:absolute;left:57%;top:${top - 5}%;transform:translate(-50%,-100%);white-space:nowrap;
  color:var(--mz-red);font-weight:700;font-size:var(--mz-size-sub)}
.legend{position:absolute;right:0;top:0;display:flex;flex-direction:column;gap:1.5cqh;font-size:var(--mz-size-sub);font-weight:700}
.legend div{display:flex;align-items:center;gap:1.2cqw;white-space:nowrap}
.ic{width:5cqw;aspect-ratio:1;flex:none}
.lw{color:var(--mz-teal)} .lv{color:var(--mz-purple)}
.lg{color:var(--mz-gray);font-weight:400;font-size:var(--mz-size-caption)}
.dash{width:5cqw;border-top:3px dashed var(--mz-purple);opacity:.4}
.horse{position:absolute;top:80%;transform:translateX(-50%);display:flex;align-items:center;gap:.8cqw;
  font-size:var(--mz-size-sub);color:var(--mz-text)}
.horse i{width:4.6cqw;aspect-ratio:1;background:var(--mz-sym-uma) center/contain no-repeat}
</style>
<svg viewBox="0 0 100 100" preserveAspectRatio="none">
  <path class="axis" d="M14 77 L100 77"/>
  <path class="ghost" d="${g.d(g.v0)}" style="${last ? "" : "display:none"}"/>
  <path class="vote" d="${g.d(v)}"/>
  <path class="win" d="${g.d(g.win)}"/>
</svg>
<div class="bar" style="top:${top}%;height:${bot - top}%"></div>
${dots(v, "v")}${dots(g.win, "w")}
<div class="gap">${last ? "締切に残る乖離" : "3分前の乖離"}</div>
<div class="legend">
  <div class="lw"><span class="ic" style="background:var(--mz-sym-shouritsu) center/contain no-repeat"></span>勝率</div>
  <div class="lv"><span class="ic" style="background:var(--mz-sym-hyou) center/contain no-repeat"></span>票</div>
  <div class="lg" style="${last ? "" : "visibility:hidden"}"><span class="dash"></span>3分前の票</div>
</div>
${["A", "B", "C", "D", "E"].map((n, i) => `<div class="horse" style="left:${g.xs[i]}%"><i></i>${n}</div>`).join("")}`;
  }
  _play(detail) {
    this._stop();
    if (this._step() < 1) return;
    const g = this._geo();
    const opt = { duration: detail.duration || 900, delay: detail.delay || 0, easing: "ease-in-out", fill: "backwards" };
    const root = this.shadowRoot;
    const vote = root.querySelector("path.vote");
    try {
      this._anims.push(vote.animate({ d: [`path("${g.d(g.v0)}")`, `path("${g.d(g.v1)}")`] }, opt));
    } catch (_) {}
    root.querySelectorAll(".dot.v").forEach((el) => {
      const i = Number(el.dataset.i);
      this._anims.push(el.animate({ top: [g.y(g.v0[i]) + "%", g.y(g.v1[i]) + "%"] }, opt));
    });
    const top = g.y(g.win[2]);
    this._anims.push(root.querySelector(".bar").animate(
      { height: [(g.y(g.v0[2]) - top) + "%", (g.y(g.v1[2]) - top) + "%"] }, opt));
  }
  _stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
});
