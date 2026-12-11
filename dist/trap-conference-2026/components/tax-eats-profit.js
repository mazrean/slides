// mzslide:generated
customElements.define("tax-eats-profit", class extends HTMLElement {
  static get observedAttributes() { return ["data-step"]; }
  connectedCallback() { this.draw(); if (!this._bound) { this._bound = true;
    this.addEventListener("mz-play", (e) => this.play(e));
    this.addEventListener("mz-stop", () => { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; });
  } }
  attributeChangedCallback() { if (this.shadowRoot) this.draw(); }
  num(name, def) { const v = parseFloat(this.getAttribute(name)); return isNaN(v) ? def : v; }
  step() { return this.hasAttribute("data-step") ? parseInt(this.getAttribute("data-step"), 10) || 0 : 2; }
  draw() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p1 = this.num("profit1", 15.6), b1 = this.num("taxable1", 34.0), t1 = this.num("tax1", 10.2);
    const p2 = this.num("profit2", 4.5), t2 = this.num("tax2", 5.1);
    const pct2 = this.getAttribute("pct2") || String(Math.round(t2 / p2 * 100));
    const y1 = this.getAttribute("year1") || "2024年", y2 = this.getAttribute("year2") || "2025年";
    const note = this.getAttribute("note") || "";
    const max = Math.max(p1, b1, p2, t2), w = (v) => (v / max * 58).toFixed(2) + "%";
    const f = (v) => v.toFixed(1) + "万円";
    const s = this.step();
    const eat = (t, p) => {
      const r = t / p;
      return `<div class="eat" style="width:${Math.min(r, 1) * 100}%"></div>` +
        (r > 1 ? `<div class="over" style="width:${(r - 1) * 100}%"></div>` : "");
    };
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;container-type:size;width:100%;height:100%;overflow:hidden;font-family:var(--mz-sans);color:var(--mz-text)}
      .wrap{display:flex;flex-direction:column;justify-content:center;height:100%;gap:2.2cqh;overflow:hidden}
      .yr{font-size:var(--mz-size-sub);font-weight:700;margin-top:1cqh}
      .row{display:grid;grid-template-columns:29cqw minmax(0,1fr);align-items:center;height:15cqh}
      .lab{display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub);white-space:nowrap}
      .sym{display:inline-block;width:11cqh;height:11cqh;flex:none}
      .sym.profit{background:var(--mz-sym-profit) center/contain no-repeat}
      .sym.tax{background:var(--mz-sym-tax) center/contain no-repeat}
      .track{display:flex;align-items:center;gap:1.5cqw;height:100%;white-space:nowrap;font-size:var(--mz-size-sub);min-width:0}
      .bar{position:relative;height:72%;flex:none;border-radius:.6cqh}
      .bar.profit{background:var(--mz-green)}
      .bar.taxable{background:var(--mz-gray);opacity:.45}
      .eat{position:absolute;left:0;top:0;height:100%;background:var(--mz-gray);border-radius:.6cqh}
      .over{position:absolute;left:100%;top:0;height:100%;background:var(--mz-red);border-radius:0 .6cqh .6cqh 0}
      .val{font-weight:700}
      .taxv{display:inline-flex;align-items:center;gap:.6cqw}
      .taxv .sym{width:9cqh;height:9cqh}
      .red{color:var(--mz-red);font-weight:700}
      .note{font-size:var(--mz-size-caption);opacity:.7}
      .off{visibility:hidden}
    </style>
    <div class="wrap">
      <div class="yr">${y1}</div>
      <div class="row"><div class="lab"><i class="sym profit"></i>実利益</div>
        <div class="track"><div class="bar profit" style="width:${w(p1)}"><span id="e1" class="${s < 1 ? "off" : ""}">${eat(t1, p1)}</span></div>
          <span class="val">${f(p1)}</span>
          <span class="taxv ${s < 1 ? "off" : ""}"><i class="sym tax"></i>${f(t1)}</span></div></div>
      <div class="row"><div class="lab"><i class="sym tax"></i>課税対象</div>
        <div class="track"><div id="tb" class="bar taxable" style="width:${w(b1)}"></div><span class="val">${f(b1)}</span></div></div>
      <div class="yr ${s < 2 ? "off" : ""}">${y2}</div>
      <div class="row ${s < 2 ? "off" : ""}"><div class="lab"><i class="sym profit"></i>実利益</div>
        <div class="track"><div class="bar profit" style="width:${w(p2)}"><span id="e2">${eat(t2, p2)}</span></div>
          <span class="val">${f(p2)}</span>
          <span class="taxv"><i class="sym tax"></i>${f(t2)}<span class="red">${pct2}%</span></span></div></div>
      ${note ? `<div class="note">${note}</div>` : ""}
    </div>`;
    this._w = { p1: w(p1), b1: w(b1) };
  }
  play(e) {
    const d = (e && e.detail) || {};
    let dur = d.duration || 900; if (dur < 20) dur *= 1000;
    let delay = d.delay || 0; if (delay && delay < 20) delay *= 1000;
    const opt = { duration: dur, delay, easing: "ease-out", fill: "backwards" };
    const s = this.step(), r = this.shadowRoot;
    (this._anims || []).forEach((a) => a.cancel());
    this._anims = [];
    const grow = (el, o) => { if (el) { el.style.transformOrigin = "left center";
      this._anims.push(el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], o)); } };
    if (s === 0) {
      const tb = r.getElementById("tb");
      if (tb) this._anims.push(tb.animate([{ width: this._w.p1 }, { width: this._w.b1 }], opt));
    } else if (s === 1) {
      r.querySelectorAll("#e1 > div").forEach((el) => grow(el, opt));
    } else {
      const parts = r.querySelectorAll("#e2 > div");
      grow(parts[0], { ...opt, duration: dur * 0.7 });
      grow(parts[1], { ...opt, duration: dur * 0.3, delay: delay + dur * 0.7 });
    }
  }
});
