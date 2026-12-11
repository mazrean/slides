// mzslide:generated
customElements.define("tax-overtake", class extends HTMLElement {
  static get observedAttributes() { return ["data-step", "profit", "taxable", "ratio", "note"]; }
  connectedCallback() { this.draw(); if (!this._bound) { this._bound = true;
    this.addEventListener("mz-play", (e) => this.play(e.detail || {}));
    this.addEventListener("mz-stop", () => this.stop());
  } }
  attributeChangedCallback() { if (this.isConnected) this.draw(); }
  stop() { (this._anims || []).forEach((a) => { try { a.finish(); } catch (_) {} }); this._anims = []; }
  draw() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const profit = parseFloat(this.getAttribute("profit") || "0");
    const taxable = parseFloat(this.getAttribute("taxable") || "0");
    const ratio = this.getAttribute("ratio") || "";
    const note = this.getAttribute("note") || "";
    const unit = this.getAttribute("unit") || "万円";
    const stepAttr = this.getAttribute("data-step");
    const step = stepAttr === null ? 99 : parseInt(stepAttr, 10);
    const max = Math.max(profit, taxable, 1);
    const H = 40;
    const hp = (profit / max) * H, ht = (taxable / max) * H;
    const hide = step < 1 ? "visibility:hidden" : "";
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.wrap{width:100cqw;height:100cqh;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;box-sizing:border-box;overflow:hidden}
.chart{display:flex;align-items:flex-end;justify-content:center;gap:5cqw}
.col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.val{font-size:var(--mz-size-body);font-weight:700;line-height:1.3;white-space:nowrap}
.val small{font-size:var(--mz-size-caption);font-weight:400}
.bar{width:17cqw;border-radius:1.2cqh 1.2cqh 0 0;transform-origin:bottom}
.p .bar{background:var(--mz-green);height:${hp}cqh}
.t .bar{background:var(--mz-gray);height:${ht}cqh}
.name{display:flex;align-items:center;gap:1.2cqw;height:15cqh;font-size:var(--mz-size-body);white-space:nowrap}
.ic{width:12cqh;height:12cqh;flex:none}
.ic.p{background:var(--mz-sym-profit) center/contain no-repeat}
.ic.t{background:var(--mz-sym-tax) center/contain no-repeat}
.ratio{display:flex;flex-direction:column;justify-content:center;margin-bottom:15cqh;height:${ht}cqh;color:var(--mz-red);font-weight:800;font-size:var(--mz-size-display);line-height:1;white-space:nowrap}
.ratio small{font-size:var(--mz-size-sub);font-weight:600;margin-top:1cqh}
.note{font-size:var(--mz-size-caption);color:var(--mz-gray);margin-top:1cqh;white-space:nowrap}
</style>
<div class="wrap">
  <div class="chart">
    <div class="col p"><div class="val">${profit.toFixed(1)}<small>${unit}</small></div><div class="bar"></div>
      <div class="name"><span class="ic p"></span>実利益</div></div>
    <div class="col t" style="${hide}"><div class="val">${taxable.toFixed(1)}<small>${unit}</small></div><div class="bar"></div>
      <div class="name"><span class="ic t"></span>課税対象</div></div>
    <div class="ratio" style="${hide}">${ratio}倍<small>儲けより大きい</small></div>
  </div>
  <div class="note">${note}</div>
</div>`;
  }
  play(d) {
    this.stop();
    const dur = d.duration || 900, delay = d.delay || 0;
    const stepAttr = this.getAttribute("data-step");
    const step = d.step != null ? d.step : (stepAttr === null ? 99 : parseInt(stepAttr, 10));
    const q = (s) => this.shadowRoot.querySelector(s);
    const grow = (el, dl, du) => el.animate(
      [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
      { duration: du, delay: dl, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    const fade = (el, dl, du) => el.animate(
      [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }],
      { duration: du, delay: dl, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "backwards" });
    this._anims = [];
    if (step < 1) {
      this._anims.push(grow(q(".p .bar"), delay, dur));
    } else {
      this._anims.push(grow(q(".t .bar"), delay, dur * 0.7));
      this._anims.push(fade(q(".t .val"), delay + dur * 0.5, dur * 0.3));
      this._anims.push(fade(q(".ratio"), delay + dur * 0.7, dur * 0.3));
    }
  }
});
