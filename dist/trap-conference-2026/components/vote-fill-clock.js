// mzslide:generated
customElements.define("vote-fill-clock", class extends HTMLElement {
  static get observedAttributes() { return ["data-step"]; }
  connectedCallback() { this.draw(); if (!this._bound) { this._bound = true;
    this.addEventListener("mz-play", (e) => this.play(e.detail || {}));
    this.addEventListener("mz-stop", () => this.stop()); } }
  attributeChangedCallback() { if (this.isConnected) this.draw(); }
  num(name, d) { const v = parseFloat(this.getAttribute(name)); return Number.isFinite(v) ? v : d; }
  step() { const s = this.getAttribute("data-step"); return s === null ? null : parseInt(s, 10) || 0; }
  stop() { (this._anims || []).forEach((a) => { try { a.finish(); } catch (_) {} }); this._anims = []; }
  draw() {
    this.stop();
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const p10 = this.num("at10", 27), p3 = this.num("at3", 52), p1 = this.num("at1", 66);
    const st = this.step();
    const early = st === 0;
    const ticks = [[p10, "10分前"], [p3, "3分前"], [p1, "1分前"], [100, "確定"]];
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.w{position:relative;width:100cqw;height:100cqh}
.top{position:absolute;left:0;top:0;height:24cqh;display:flex;align-items:center;gap:1.5cqw;font-size:var(--mz-size-sub);color:var(--mz-gray)}
.hy{width:9cqh;height:9cqh;background:var(--mz-sym-hyou) center/contain no-repeat}
.clock{position:relative;display:inline-block;width:16cqw;height:1.3em;font-family:var(--mz-mono);font-weight:700;color:var(--mz-text);font-size:var(--mz-size-body)}
.clock span{position:absolute;left:0;top:0;white-space:nowrap;opacity:0}
.clock span.on{opacity:1}
.bar{position:absolute;left:0;right:0;top:38cqh;height:30cqh;box-shadow:inset 0 0 0 1px var(--mz-gray)}
.a,.b{position:absolute;top:0;bottom:0;transform-origin:left center}
.a{left:0;width:${p3}%;background:var(--mz-purple)}
.b{left:${p3}%;width:${100 - p3}%;background:var(--mz-red)}
.half{position:absolute;top:0;bottom:0;left:${p3}%;width:${100 - p3}%;display:flex;align-items:center;justify-content:center;color:var(--mz-white);font-weight:800;font-size:var(--mz-size-title);white-space:nowrap}
.mark{position:absolute;left:${p3}%;top:26cqh;height:44cqh;width:0;border-left:2px dashed var(--mz-text)}
.ai{position:absolute;left:calc(${p3}% + 1.5cqw);top:8cqh;height:26cqh;display:flex;align-items:center;gap:1cqw;font-size:var(--mz-size-sub);font-weight:700;white-space:nowrap}
.ai i{width:20cqh;height:20cqh;background:var(--mz-sym-yosou-ai) center/contain no-repeat}
.t{position:absolute;top:71cqh;transform:translateX(-50%);text-align:center;font-size:var(--mz-size-caption);color:var(--mz-gray);line-height:1.25;white-space:nowrap}
.t b{display:block;font-size:var(--mz-size-sub);color:var(--mz-text);font-weight:600}
.t.k b{font-weight:800}
.t.e{transform:translateX(-100%)}
.hid{opacity:0}
</style>
<div class="w">
  <div class="top"><div class="hy"></div><span>単勝の票</span><span>発走</span>
    <span class="clock">${ticks.map((t, i) => `<span class="c${i}${(early ? i === 1 : i === 3) ? " on" : ""}">${t[1]}</span>`).join("")}</span></div>
  <div class="ai"><i></i><span>AIが判断</span></div>
  <div class="bar"><div class="a"></div><div class="b${early ? " hid" : ""}"></div></div>
  <div class="half${early ? " hid" : ""}">約半分</div>
  <div class="mark"></div>
  ${ticks.map((t, i) => `<div class="t${i === 1 ? " k" : ""}${i === 3 ? " e" : ""}" style="left:${t[0]}%"><b>${t[1]}</b>${t[0]}%</div>`).join("")}
</div>`;
  }
  play(d) {
    this.stop();
    const r = this.shadowRoot; if (!r) return;
    const p10 = this.num("at10", 27), p3 = this.num("at3", 52), p1 = this.num("at1", 66);
    const st = this.step();
    const total = Math.max(d.duration || 0, st === null ? 3200 : 1800), delay = d.delay || 0;
    const o = { duration: total, delay, fill: "backwards", easing: "linear" };
    const q = (s) => r.querySelector(s);
    const A = [];
    const sx = (v) => ({ transform: `scaleX(${v})` });
    const show = (el, from, to) => { // visible only within [from,to) of the timeline, ends per static style
      const k = [];
      k.push({ opacity: from <= 0 ? 1 : 0, offset: 0 });
      if (from > 0) { k.push({ opacity: 0, offset: from }); k.push({ opacity: 1, offset: Math.min(from + 0.02, 1) }); }
      if (to < 1) { k.push({ opacity: 1, offset: to }); k.push({ opacity: 0, offset: Math.min(to + 0.02, 1) }); }
      else k.push({ opacity: 1, offset: 1 });
      A.push(el.animate(k, o));
    };
    const r1 = (p1 - p3) / (100 - p3), r0 = p10 / p3;
    if (st === null) {
      A.push(q(".a").animate([sx(0), { ...sx(r0), offset: 0.2 }, { ...sx(1), offset: 0.4 }, sx(1)], o));
      A.push(q(".b").animate([sx(0), { ...sx(0), offset: 0.62 }, { ...sx(r1), offset: 0.76, easing: "ease-in" }, sx(1)], o));
      A.push(q(".half").animate([{ opacity: 0 }, { opacity: 0, offset: 0.9 }, { opacity: 1 }], o));
      show(q(".c0"), 0, 0.38); show(q(".c1"), 0.4, 0.74); show(q(".c2"), 0.76, 0.96);
      A.push(q(".c3").animate([{ opacity: 0 }, { opacity: 0, offset: 0.98 }, { opacity: 1 }], o));
    } else if (st === 0) {
      A.push(q(".a").animate([sx(0), { ...sx(r0), offset: 0.45 }, sx(1)], o));
      show(q(".c0"), 0, 0.94);
      A.push(q(".c1").animate([{ opacity: 0 }, { opacity: 0, offset: 0.96 }, { opacity: 1 }], o));
    } else {
      A.push(q(".b").animate([sx(0), { ...sx(r1), offset: 0.4, easing: "ease-in" }, sx(1)], o));
      A.push(q(".half").animate([{ opacity: 0 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], o));
      show(q(".c1"), 0, 0.36); show(q(".c2"), 0.4, 0.94);
      A.push(q(".c3").animate([{ opacity: 0 }, { opacity: 0, offset: 0.96 }, { opacity: 1 }], o));
    }
    this._anims = A;
  }
});
