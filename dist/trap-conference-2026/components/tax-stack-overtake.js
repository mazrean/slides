// mzslide:generated
customElements.define("tax-stack-overtake", class extends HTMLElement {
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
  num(name, d) { const v = parseFloat(this.getAttribute(name)); return isFinite(v) ? v : d; }
  states() {
    // 万円。s0 = 規模 1 倍、s1 = 規模 10 倍
    const mk = (p, i, t, ded) => ({ p, i, t, ded,
      ph: p / i * 100, dh: Math.min(ded, i) / i * 100, th: t / i * 100 });
    const ded = this.num("deduction", 50);
    return [
      mk(this.num("profit1", 9.6), this.num("income1", 76), this.num("taxable1", 13), ded),
      mk(this.num("profit10", 96), this.num("income10", 760), this.num("taxable10", 355), ded),
    ];
  }
  step() {
    const s = parseInt(this.getAttribute("data-step"), 10);
    return isFinite(s) ? Math.max(0, Math.min(1, s)) : 1;
  }
  render() {
    const st = this.states()[this.step()];
    const scale = this.step() === 0 ? "×1" : "×10";
    const f = (v) => (v >= 100 ? Math.round(v) : v) + "万";
    const hazMid = st.ph + (100 - st.ph - st.dh) / 2;
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.wrap{position:absolute;inset:0;display:grid;grid-template-rows:auto 1fr auto;gap:1.5cqh}
.head{display:flex;justify-content:space-between;align-items:baseline;font-size:var(--mz-size-caption);color:var(--mz-gray)}
.scale{font-size:var(--mz-size-sub);font-weight:700;color:var(--mz-text)}
.plot{position:relative;display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:7cqw;align-items:end;padding:0 4cqw;border-bottom:2px solid var(--mz-gray);min-height:0}
.col{position:relative;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;min-width:0}
.bar{width:100%;position:relative;border-radius:4px 4px 0 0}
.val{font-size:var(--mz-size-sub);font-weight:700;line-height:1.2;white-space:nowrap}
.profit{background:var(--mz-green)}
.stack{width:100%;height:calc(100% - 1.6em);position:relative;display:flex;flex-direction:column;justify-content:flex-end}
.haz{background:var(--mz-gray);opacity:.45;border-radius:4px 4px 0 0;width:100%}
.ded{position:absolute;top:0;left:0;right:0;box-sizing:border-box;border:2px dashed var(--mz-text);border-radius:4px 4px 0 0;
  background:repeating-linear-gradient(135deg,transparent 0 6px,var(--mz-white) 6px 12px)}
.dedlab{position:absolute;right:calc(100% + .5em);top:0;font-size:var(--mz-size-caption);white-space:nowrap;line-height:1.2;transform:translateY(-20%)}
.hazlab{position:absolute;left:0;right:0;text-align:center;font-size:var(--mz-size-caption);white-space:nowrap;line-height:1;transform:translateY(50%)}
.tax{background:var(--mz-red)}
.tcol .val{color:var(--mz-red)}
.tcol .inner,.pcol .inner{width:100%;height:calc(100% - 1.6em);display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.ref{position:absolute;left:4cqw;right:4cqw;border-top:2px dashed var(--mz-text);opacity:.6;pointer-events:none}
.names{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:7cqw;padding:0 4cqw;font-size:var(--mz-size-caption);text-align:center}
.names div{display:flex;align-items:center;justify-content:center;gap:.3em;white-space:nowrap}
.ic{width:1.3em;height:1.3em;flex:none}
</style>
<div class="wrap">
  <div class="head"><span class="scale">規模 ${scale}</span><span>外れ馬券 5割の仮定</span></div>
  <div class="plot">
    <div class="col pcol"><div class="inner">
      <div class="val">${f(st.p)}</div>
      <div class="bar profit" style="height:${st.ph}%"></div>
    </div></div>
    <div class="col icol">
      <div class="val">${f(st.i)}</div>
      <div class="stack">
        <div class="haz" style="height:${100 - st.ph}%"></div>
        <div class="bar profit" style="height:${st.ph}%;border-radius:0"></div>
        <div class="ded" style="height:${st.dh}%"></div>
        <div class="dedlab">控除 ${st.ded}万</div>
        <div class="hazlab" style="bottom:${hazMid}%">外れ馬券</div>
      </div>
    </div>
    <div class="col tcol"><div class="inner">
      <div class="val">${f(st.t)}</div>
      <div class="bar tax" style="height:${st.th}%"></div>
    </div></div>
    <div class="ref" style="bottom:calc((100% - 1.6em) * ${st.ph / 100})"></div>
  </div>
  <div class="names">
    <div><span class="ic" style="background:var(--mz-sym-jitsu-rieki) center/contain no-repeat"></span>実利益</div>
    <div><span class="ic" style="background:var(--mz-sym-ichiji-shotoku) center/contain no-repeat"></span>一時所得</div>
    <div><span class="ic" style="background:var(--mz-sym-zeikin) center/contain no-repeat"></span>課税される所得</div>
  </div>
</div>`;
  }
  stop() { (this._anims || []).forEach((a) => { try { a.cancel(); } catch (_) {} }); this._anims = []; }
  play(d) {
    this.stop();
    const step = isFinite(d.step) ? Math.max(0, Math.min(1, d.step)) : this.step();
    let dur = d.duration || 1200; if (dur < 20) dur *= 1000;
    let delay = d.delay || 0; if (delay && delay < 20) delay *= 1000;
    const [s0, s1] = this.states();
    const r = this.shadowRoot;
    const haz = r.querySelector(".haz"), ded = r.querySelector(".ded"), tax = r.querySelector(".tax");
    const go = (el, kf, at, len) => {
      if (!el) return;
      this._anims.push(el.animate(kf, { duration: len, delay: delay + at, fill: "backwards", easing: "ease-out" }));
    };
    if (step === 0) {
      go(haz, [{ height: "0%" }, { height: (100 - s0.ph) + "%" }], 0, dur * 0.4);
      go(ded, [{ opacity: 0 }, { opacity: 1 }], dur * 0.4, dur * 0.2);
      go(tax, [{ height: "0%" }, { height: s0.th + "%" }], dur * 0.6, dur * 0.4);
    } else {
      go(ded, [{ height: s0.dh + "%" }, { height: s1.dh + "%" }], 0, dur * 0.45);
      go(tax, [{ height: s0.th + "%" }, { height: s1.th + "%" }], dur * 0.35, dur * 0.65);
    }
  }
});
