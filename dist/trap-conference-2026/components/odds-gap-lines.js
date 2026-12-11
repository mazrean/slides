// mzslide:generated
customElements.define("odds-gap-lines", class extends HTMLElement {
  connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: "open" });
    const win = [30, 20, 32, 11, 7];
    const vote = [44, 26, 14, 10, 6];
    const names = ["A", "B", "C", "D", "E"];
    const target = 2;
    const X = (i) => 27 + i * 16;
    const Y = (v) => 78 - v * 1.6;
    const path = (a) => a.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
    const dots = (a, c) => a.map((v, i) => `<i class="dot" style="left:${X(i)}%;top:${Y(v)}%;background:var(${c})"></i>`).join("");
    const key = (id, label, v, c) => `<div class="key" style="top:${Y(v)}%;color:var(${c})"><i class="sym" style="background-image:var(--mz-sym-${id})"></i>${label}</div>`;
    root.innerHTML = `<style>
      :host { display:block; width:100%; height:100%; container-type:size; position:relative; font-family:var(--mz-sans); color:var(--mz-text); }
      svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
      polyline, line { fill:none; vector-effect:non-scaling-stroke; stroke-linejoin:round; stroke-linecap:round; }
      .dot { position:absolute; width:2.2cqw; height:2.2cqw; border-radius:50%; transform:translate(-50%,-50%); }
      .sym { display:inline-block; width:1.5em; height:1.5em; background:center/contain no-repeat; flex:none; }
      .key { position:absolute; right:76%; transform:translateY(-50%); display:flex; align-items:center; gap:.3em; font-size:var(--mz-size-body); font-weight:bold; white-space:nowrap; line-height:1; }
      .horse { position:absolute; top:82%; height:18%; transform:translateX(-50%); display:flex; align-items:center; gap:.2em; font-size:var(--mz-size-body); line-height:1; }
      .gap { position:absolute; left:${X(target)}%; top:${Y(win[target])}%; height:${(win[target] - vote[target]) * 1.6}%; width:1.4cqw; margin-left:-.7cqw; background:var(--mz-red); transform-origin:50% 100%; }
      .label { position:absolute; left:${X(target) + 4}%; top:${Y(win[target]) - 5}%; transform:translateY(-50%); display:flex; align-items:center; gap:.3em; font-size:var(--mz-size-body); font-weight:bold; color:var(--mz-red); white-space:nowrap; line-height:1; }
    </style>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <line x1="20" y1="80" x2="98" y2="80" stroke="var(--mz-gray)" stroke-width="2"/>
      <polyline points="${path(vote)}" stroke="var(--mz-purple)" stroke-width="5"/>
      <polyline points="${path(win)}" stroke="var(--mz-teal)" stroke-width="5"/>
    </svg>
    <div class="gap"></div>
    ${dots(vote, "--mz-purple")}${dots(win, "--mz-teal")}
    ${key("shouritsu", "勝率", win[0], "--mz-teal")}${key("hyou", "票", vote[0], "--mz-purple")}
    ${names.map((n, i) => `<div class="horse" style="left:${X(i)}%"><i class="sym" style="background-image:var(--mz-sym-uma)"></i>${n}</div>`).join("")}
    <div class="label"><i class="sym" style="background-image:var(--mz-sym-kitaichi)"></i>期待値が高い</div>`;
    if (this._bound) return;
    this._bound = true;
    this._anims = [];
    const stop = () => { this._anims.forEach((a) => a.cancel()); this._anims = []; };
    this.addEventListener("mz-play", (e) => {
      stop();
      const { duration = 800, delay = 0 } = e.detail || {};
      const q = (s) => this.shadowRoot.querySelector(s);
      this._anims.push(q(".gap").animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration, delay, easing: "ease-out", fill: "backwards" }));
      this._anims.push(q(".label").animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration / 2, delay: delay + duration, fill: "backwards" }));
    });
    this.addEventListener("mz-stop", stop);
  }
});
