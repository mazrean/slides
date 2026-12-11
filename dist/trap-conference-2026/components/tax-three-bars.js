// mzslide:generated
customElements.define("tax-three-bars", class extends HTMLElement {
  static get observedAttributes() { return ["data-step", "payout", "win", "lose", "note"]; }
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
  attributeChangedCallback() { if (this.shadowRoot) this.render(); }
  stop() { (this._anims || []).forEach((a) => { try { a.cancel(); } catch (_) {} }); this._anims = []; }
  man(v) { const m = v / 10000; return (m >= 100 ? Math.round(m) : Math.round(m * 10) / 10) + "万"; }
  render() {
    const payout = Number(this.getAttribute("payout")) || 0;
    const win = Number(this.getAttribute("win")) || 0;
    const lose = Number(this.getAttribute("lose")) || 0;
    const note = this.getAttribute("note") || "";
    const stepAttr = this.getAttribute("data-step");
    const step = stepAttr === null ? 3 : Number(stepAttr);
    const profit = payout - win - lose;
    const ichiji = payout - win;
    const p = (v) => (payout ? (v / payout) * 100 : 0) + "%";
    const show = (n) => (step >= n ? "" : "visibility:hidden;");
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.wrap{width:100cqw;height:100cqh;display:flex;flex-direction:column;justify-content:center;gap:4cqh;box-sizing:border-box}
.row{display:flex;align-items:center;height:21cqh}
.name{width:21cqw;display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap}
.ico{width:11cqh;height:11cqh;flex:none}
.track{position:relative;width:61cqw;height:100%;display:flex}
.seg{height:100%;display:flex;align-items:center;justify-content:center;gap:1cqw;font-size:var(--mz-size-caption);font-weight:700;color:var(--mz-white);white-space:nowrap;box-sizing:border-box;transform-origin:left center;overflow:hidden}
.seg .ico{width:9cqh;height:9cqh;filter:brightness(0) invert(1)}
.pay{background:var(--mz-green);color:var(--mz-text)}
.win{background:var(--mz-teal)}
.lose{background:var(--mz-gray)}
.ghost{position:absolute;top:0;height:100%;border:0.5cqh dashed var(--mz-gray);color:var(--mz-gray);background:none;text-decoration:line-through}
.ghost .ico{filter:none;opacity:.6}
.ghost.quiet{opacity:.45}
.ghost.quiet>*{visibility:hidden}
.ghost.quiet{color:transparent;text-decoration:none}
.range{height:100%;display:flex;align-items:center;box-sizing:border-box;transform-origin:left center;color:var(--mz-text);border-left:0.4cqh solid currentColor;border-right:0.4cqh solid currentColor}
.range.abs{position:absolute;top:0}
.range.red{color:var(--mz-red)}
.hl,.hr{flex:none;width:0;height:0;border-top:2.6cqh solid transparent;border-bottom:2.6cqh solid transparent}
.hl{border-right:1.3cqw solid currentColor}
.hr{border-left:1.3cqw solid currentColor}
.ln{flex:1;height:0.9cqh;background:currentColor;min-width:0}
.lbl{flex:none;padding:0 1.2cqw;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap}
.side{width:18cqw;padding-left:1.5cqw;font-size:var(--mz-size-caption);font-weight:700;white-space:nowrap;box-sizing:border-box;line-height:1.3}
.side b{display:block;font-size:var(--mz-size-sub)}
.note{font-size:var(--mz-size-caption);color:var(--mz-gray);text-align:left;padding-left:21cqw;height:8cqh;line-height:8cqh;white-space:nowrap}
</style>
<div class="wrap">
  <div class="row">
    <div class="name"><span class="ico" style="background:var(--mz-sym-haraimodoshi) center/contain no-repeat"></span>払戻</div>
    <div class="track"><div class="seg pay" id="pay" style="width:100%">当たり馬券の払戻 ${this.man(payout)}</div></div>
    <div class="side"></div>
  </div>
  <div class="row" style="${show(1)}">
    <div class="name"><span class="ico" style="background:var(--mz-sym-keihi) center/contain no-repeat"></span>実経費</div>
    <div class="track" id="real">
      <div class="seg win" style="width:${p(win)}"><span class="ico" style="background:var(--mz-sym-baken) center/contain no-repeat"></span>当たり馬券</div>
      <div class="seg lose" style="width:${p(lose)}"><span class="ico" style="background:var(--mz-sym-hazure-baken) center/contain no-repeat"></span>外れ馬券</div>
      <div class="range" style="width:${p(profit)}"><span class="hl"></span><span class="ln"></span><span class="hr"></span></div>
    </div>
    <div class="side">実利益<b>${this.man(profit)}</b></div>
  </div>
  <div class="row" style="${show(2)}">
    <div class="name"><span class="ico" style="background:var(--mz-sym-ichiji-shotoku) center/contain no-repeat"></span>税の計算</div>
    <div class="track" id="tax">
      <div class="seg win" style="width:${p(win)}"><span class="ico" style="background:var(--mz-sym-baken) center/contain no-repeat"></span>当たり馬券</div>
      <div class="seg ghost${step >= 3 ? " quiet" : ""}" style="left:${p(win)};width:${p(lose)}"><span class="ico" style="background:var(--mz-sym-hazure-baken) center/contain no-repeat"></span>外れ馬券</div>
      <div class="range abs red" id="ichiji" style="left:${p(win)};width:${p(ichiji)};${show(3)}"><span class="hl"></span><span class="ln"></span><span class="lbl">一時所得 ${this.man(ichiji)}</span><span class="ln"></span><span class="hr"></span></div>
    </div>
    <div class="side"></div>
  </div>
  <div class="note">${note}</div>
</div>`;
  }
  play(d) {
    this.stop();
    const stepAttr = this.getAttribute("data-step");
    const step = d.step !== undefined && d.step !== null ? Number(d.step) : (stepAttr === null ? 3 : Number(stepAttr));
    const id = step <= 0 ? "pay" : step === 1 ? "real" : step === 2 ? "tax" : "ichiji";
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    const targets = el.classList.contains("track") ? Array.from(el.children).filter((c) => c.id !== "ichiji") : [el];
    const duration = d.duration || 700;
    const delay = d.delay || 0;
    targets.forEach((t, i) => {
      this._anims.push(t.animate(
        [{ transform: "scaleX(0)", opacity: 0 }, { transform: "scaleX(1)", opacity: 1 }],
        { duration: duration / Math.max(1, targets.length) + 200, delay: delay + i * (duration / Math.max(1, targets.length)), easing: "ease-out", fill: "backwards" }
      ));
    });
  }
});
