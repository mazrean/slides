// mzslide:generated
customElements.define("gap-bars", class extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const top = this.getAttribute("top") || "勝率";
    const bottom = this.getAttribute("bottom") || "票";
    const gap = this.getAttribute("gap") || "乖離";
    const a = Number(this.getAttribute("top-size") || 78);
    const b = Number(this.getAttribute("bottom-size") || 46);
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; height: 100%; container-type: size; overflow: hidden; font-family: var(--mz-sans); color: var(--mz-text); }
        .wrap { display: grid; grid-template-columns: 30cqw minmax(0, 1fr); grid-template-rows: 30cqh 30cqh; row-gap: 10cqh; height: 100cqh; padding: 10cqh 2cqw; box-sizing: border-box; align-items: center; align-content: center; overflow: hidden; }
        .name { display: flex; align-items: center; gap: 2.5cqw; font-size: var(--mz-size-title); font-weight: 700; line-height: 1; min-height: 0; white-space: nowrap; }
        .sym { width: 24cqh; height: 24cqh; flex: none; }
        .s1 { background: var(--mz-sym-shouritsu) center/contain no-repeat; }
        .s2 { background: var(--mz-sym-hyou) center/contain no-repeat; }
        .track { position: relative; height: 22cqh; }
        .bar { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 1.2cqh; }
        .b1 { width: ${a}%; background: var(--mz-teal); }
        .b2 { width: ${b}%; background: var(--mz-purple); }
        .gap { position: absolute; left: ${b}%; width: ${a - b}%; top: 0; bottom: 0; box-sizing: border-box; overflow: hidden; white-space: nowrap;
               border: 0.9cqh dashed var(--mz-red); border-radius: 1.2cqh; display: flex; align-items: center; justify-content: center;
               color: var(--mz-red); font-size: var(--mz-size-title); line-height: 1; font-weight: 700; transform-origin: left center; }
      </style>
      <div class="wrap">
        <div class="name"><span class="sym s1"></span>${top}</div>
        <div class="track"><div class="bar b1"></div></div>
        <div class="name"><span class="sym s2"></span>${bottom}</div>
        <div class="track"><div class="bar b2"></div><div class="gap">${gap}</div></div>
      </div>`;
    const g = this.shadowRoot.querySelector(".gap");
    this._play = (e) => {
      const d = (e.detail && e.detail.duration) || 700;
      const delay = (e.detail && e.detail.delay) || 0;
      this._anim && this._anim.cancel();
      this._anim = g.animate(
        [{ opacity: 0, transform: "scaleX(0)" }, { opacity: 1, transform: "scaleX(1)" }],
        { duration: d, delay, easing: "ease-out", fill: "backwards" });
    };
    this._stop = () => { this._anim && this._anim.finish(); };
    this.addEventListener("mz-play", this._play);
    this.addEventListener("mz-stop", this._stop);
  }
});
