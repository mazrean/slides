// mzslide:generated
customElements.define("vote-rush", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const late = parseFloat(this.getAttribute("late") || "50");
    const early = 100 - late;
    const lateLabel = this.getAttribute("late-label") || "";
    const earlyLabel = this.getAttribute("early-label") || "";
    const lineLabel = this.getAttribute("line-label") || "";
    const endLabel = this.getAttribute("end-label") || "";
    const oddsLabel = this.getAttribute("odds-label") || "";
    this.shadowRoot.innerHTML = `
<style>
:host{display:block;container-type:size;width:100%;height:100%;font-family:var(--mz-sans);color:var(--mz-text)}
.w{display:grid;grid-template-columns:27cqw 31cqw 10cqw 30cqw;column-gap:0;width:100cqw;height:100cqh;align-items:stretch}
.axis{position:relative}
.axis div{position:absolute;right:2cqw;display:flex;align-items:center;gap:1cqw;font-size:var(--mz-size-caption);white-space:nowrap;transform:translateY(50%)}
.axis .ic{width:4.5cqw;height:4.5cqw;background:var(--mz-sym-last-3min) center/contain no-repeat}
.pile{position:relative;display:flex;flex-direction:column-reverse;height:92cqh;margin-top:6cqh}
.b{display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--mz-white);line-height:1.15}
.early{background:var(--mz-teal);flex:${early};font-size:var(--mz-size-sub)}
.late{background:var(--mz-red);flex:${late}}
.late b{font-size:var(--mz-size-title);font-family:var(--mz-mono)}
.late span{font-size:var(--mz-size-caption)}
.line{position:absolute;left:-2cqw;right:-1cqw;bottom:${early}%;border-top:0.5cqh dashed var(--mz-text)}
.arrow{display:flex;align-items:center;justify-content:center;font-size:var(--mz-size-title);color:var(--mz-gray)}
.odds{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqh}
.scale{width:20cqw;height:20cqw;max-height:60cqh;background:var(--mz-sym-odds) center/contain no-repeat;transform:rotate(-14deg)}
.odds span{font-size:var(--mz-size-sub);font-weight:bold}
</style>
<div class="w">
  <div class="axis">
    <div style="bottom:92cqh">${endLabel}</div>
    <div style="bottom:${(early * 0.92).toFixed(2)}cqh"><i class="ic"></i>${lineLabel}</div>
  </div>
  <div class="pile">
    <div class="b early">${earlyLabel}</div>
    <div class="b late"><b>${late}%</b><span>${lateLabel}</span></div>
    <div class="line"></div>
  </div>
  <div class="arrow">▶</div>
  <div class="odds"><div class="scale"></div><span>${oddsLabel}</span></div>
</div>`;
    if (this._bound) return;
    this._bound = true;
    this._anims = [];
    this.addEventListener("mz-play", (e) => {
      this._stop();
      const d = e.detail || {};
      let dur = d.duration || 900, delay = d.delay || 0;
      if (dur < 20) { dur *= 1000; delay *= 1000; }
      const lateEl = this.shadowRoot.querySelector(".late");
      const scale = this.shadowRoot.querySelector(".scale");
      this._anims.push(lateEl.animate(
        [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        { duration: dur, delay, easing: "ease-in", fill: "backwards" }));
      this._anims.push(scale.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(-14deg)" }],
        { duration: dur * 0.6, delay: delay + dur * 0.7, easing: "ease-out", fill: "backwards" }));
    });
    this.addEventListener("mz-stop", () => this._stop());
  }
  _stop() { (this._anims || []).forEach((a) => a.cancel()); this._anims = []; }
});
