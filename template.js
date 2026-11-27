// @forxiucn/secops-reporter — full-fidelity template (v3)
//
// Renders a self-contained HTML security-incident report that reproduces the
// structure, styling and in-page interactions of the reference report page:
// expandable evidence boxes, keyboard shortcuts, theme toggle, copy buttons,
// indicator search/filter, KPI "how we counted" accordions, sticky stage panel,
// SVG infrastructure map, calendar strip and print CSS. The data model is a
// single JSON "ledger" object; every section of the page is derived from it.
// No external dependencies: the CSS, the icon sprite and the interaction layer
// are all inlined in the generated document.
//
// Usage (ESM):
//   import { renderSecurityReport, DEFAULT_DATA } from '@forxiucn/secops-reporter/template';
//   const html = renderSecurityReport(DEFAULT_DATA);

const CSS = ":root{\n--sans:ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif;\n--mono:ui-monospace,\"SF Mono\",\"Cascadia Mono\",\"JetBrains Mono\",Menlo,Consolas,monospace;\n--serif:\"Iowan Old Style\",\"Palatino Linotype\",Palatino,Georgia,\"Noto Serif\",\"Liberation Serif\",\"Times New Roman\",serif;\n--paper:#fdf9f1; --paper-2:#f8f2e5; --paper-3:#f1e9d7;\n--ink:#121212; --ink-2:#36322d; --ink-3:#5c564e;\n--rule:#e3dac7; --rule-2:#c9bda3;\n--purple:#6a3c98; --purple-ink:#5b2f88; --purple-tint:#f6eaff; --purple-tint-2:#ead4f2;\n--hot:#d45202; --hot-ink:#a23d00; --hot-tint:#fcebdd;\n--cool:#5a6676; --cool-ink:#434e5d; --cool-tint:#e9ebee;\n--ok:#2a9d4c; --ok-ink:#1a6f33; --ok-tint:#e2f2e5;\n--amber:#b27e00; --amber-ink:#775300; --amber-tint:#f7edcd;\n--nope:#9a4330; --nope-ink:#86341f; --nope-tint:#f6e3dc;\n--info:#2582d0; --info-ink:#17609f; --info-tint:#e0edf8;\n--code-bg:#f4eddd; --on-ic:#fdf9f1;\n--focus:#6a3c98;\n--tip-bg:#1b1a2e; --tip-ink:#fdf9f1;\n--shadow:0 1px 2px rgba(18,18,18,.06),0 10px 28px rgba(18,18,18,.10);\n--logo:#6a3c98;\n--st-bg:#010431; --st-panel:#0b1150; --st-line:rgba(255,255,255,.14); --st-line-2:rgba(255,255,255,.26);\n--st-ink:#f4f1fc; --st-ink-2:#dcd9ee; --st-dim:#a3a8d0; --st-dim-2:#6f76a8;\n--st-hot:#ff7d3b; --st-cool:#b4c2d9; --st-purple:#c8a2f2;\n--bar-h:52px; --ribbon-h:0px; --strip-h:0px;\n--header-h:calc(var(--bar-h) + var(--ribbon-h));\n--wrap:1180px; --gutter:clamp(18px,4vw,48px);\n}\n.has-ribbon{--ribbon-h:24px}\n@media (max-width:1023.98px){:root{--bar-h:48px;--strip-h:84px}}\n:root[data-theme=\"dark\"]{--paper:#010431; --paper-2:#090d44; --paper-3:#121856;\n--ink:#f4f1fc; --ink-2:#d9d6ec; --ink-3:#a9acd0;\n--rule:#222968; --rule-2:#3a4287;\n--purple:#b88ae6; --purple-ink:#d2b4f3; --purple-tint:#1f1560; --purple-tint-2:#2d1f78;\n--hot:#ff8442; --hot-ink:#ffa06b; --hot-tint:#3a1a2e;\n--cool:#9aa8bf; --cool-ink:#bac5d8; --cool-tint:#1a2152;\n--ok:#49c06e; --ok-ink:#78d895; --ok-tint:#0c2b40;\n--amber:#e0ad2e; --amber-ink:#eec761; --amber-tint:#2c2733;\n--nope:#e08e78; --nope-ink:#efab9a; --nope-tint:#351a38;\n--info:#5aa9ec; --info-ink:#90c6f5; --info-tint:#0d2760;\n--code-bg:#0b1150; --on-ic:#010431;\n--focus:#d2b4f3;\n--tip-bg:#f4f1fc; --tip-ink:#121212;\n--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 28px rgba(0,0,0,.5);\n--logo:#f4f1fc;\n--st-bg:#00021f; --st-panel:#090e47;\n}\n@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--paper:#010431; --paper-2:#090d44; --paper-3:#121856;\n--ink:#f4f1fc; --ink-2:#d9d6ec; --ink-3:#a9acd0;\n--rule:#222968; --rule-2:#3a4287;\n--purple:#b88ae6; --purple-ink:#d2b4f3; --purple-tint:#1f1560; --purple-tint-2:#2d1f78;\n--hot:#ff8442; --hot-ink:#ffa06b; --hot-tint:#3a1a2e;\n--cool:#9aa8bf; --cool-ink:#bac5d8; --cool-tint:#1a2152;\n--ok:#49c06e; --ok-ink:#78d895; --ok-tint:#0c2b40;\n--amber:#e0ad2e; --amber-ink:#eec761; --amber-tint:#2c2733;\n--nope:#e08e78; --nope-ink:#efab9a; --nope-tint:#351a38;\n--info:#5aa9ec; --info-ink:#90c6f5; --info-tint:#0d2760;\n--code-bg:#0b1150; --on-ic:#010431;\n--focus:#d2b4f3;\n--tip-bg:#f4f1fc; --tip-ink:#121212;\n--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 28px rgba(0,0,0,.5);\n--logo:#f4f1fc;\n--st-bg:#00021f; --st-panel:#090e47;\n}}\n*,*::before,*::after{box-sizing:border-box}\nhtml{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-padding-top:calc(var(--header-h) + var(--strip-h) + 14px)}\nbody{margin:0;background:var(--paper);color:var(--ink);font:400 1.0625rem/1.6 var(--sans);\nfont-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:clip}\nh1,h2,h3,h4{margin:0;font-weight:600;line-height:1.15;text-wrap:balance}\np{margin:0 0 1em;text-wrap:pretty}\nul,ol{margin:0;padding:0;list-style:none}\ndl,dd,figure,blockquote{margin:0}\na{color:inherit;text-decoration-color:var(--rule-2);text-decoration-thickness:1px;text-underline-offset:.18em}\na:hover{text-decoration-color:currentColor}\nbutton{font:inherit;color:inherit}\nstrong{font-weight:650}\ntime{white-space:nowrap}\nsvg{overflow:visible}\n.sprite{position:absolute}\n.ic{width:1em;height:1em;flex:none;vertical-align:-.14em}\ncode,kbd,pre{font-family:var(--mono)}\ncode{font-size:.875em;background:var(--code-bg);padding:.1em .34em;border-radius:3px;overflow-wrap:anywhere}\npre code{background:none;padding:0;font-size:inherit;overflow-wrap:normal}\nkbd{font-size:.8125rem;display:inline-block;min-width:1.7em;text-align:center;padding:.05em .4em;border:1px solid var(--rule-2);\nborder-bottom-width:2px;border-radius:4px;background:var(--paper)}\n:focus{outline:none}\n:focus-visible{outline:2px solid var(--focus);outline-offset:2px;border-radius:3px}\n::selection{background:var(--purple-tint-2);color:var(--ink)}\n.vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}\n.no-js .js-only{display:none!important}\n[hidden]{display:none!important}\n.skip{position:absolute;left:12px;top:-60px;z-index:100;background:var(--ink);color:var(--paper);padding:.5em .9em;border-radius:6px}\n.skip:focus{top:8px}\n.wrap{max-width:calc(var(--wrap) + 2*var(--gutter));margin:0 auto;padding:0 var(--gutter)}\n.quiet{color:var(--ink-3)}\n.kicker,.label,.eyebrow{font:600 .75rem/1.3 var(--sans);letter-spacing:.09em;text-transform:uppercase}\n.kicker{color:var(--purple-ink);margin:0 0 1.1em}\n.label{display:block;color:var(--ink-3);margin:0 0 .5em}\n.eyebrow{color:var(--ink-3);margin:0}\n.sub{font:600 .8125rem/1.3 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3);\nmargin:3.2rem 0 1.1rem;padding-top:.9rem;border-top:1px solid var(--ink)}\n.prose p{max-width:68ch}\n.prose p:last-child{margin-bottom:0}\n.sec{padding:clamp(56px,8vw,112px) 0;border-top:1px solid var(--rule)}\n.sec-head{margin-bottom:clamp(28px,4vw,48px)}\n.sec-head h2,.story-intro h2{font:500 clamp(2rem,4.4vw,3.4rem)/1.04 var(--serif);letter-spacing:-.018em;max-width:20ch}\n.sec-intro{margin:1.1rem 0 0;max-width:68ch;color:var(--ink-2);font-size:1.0625rem}\n.jump{display:inline-flex;align-items:center;gap:.45em;font-weight:600;font-size:.9375rem;color:var(--purple-ink);text-decoration:none;\nborder-bottom:1px solid var(--purple-tint-2);padding-bottom:1px}\n.jump:hover{border-bottom-color:currentColor}\n.jump .ic{transition:transform .15s}\n.jump:hover .ic{transform:translateX(3px)}\n.chip{display:inline-flex;align-items:center;gap:.42em;padding:.2em .7em .2em .5em;border-radius:999px;font:600 .8125rem/1.35 var(--sans);\nborder:1px solid transparent;white-space:nowrap}\n.out-succeeded{background:var(--hot-tint);color:var(--hot-ink);border-color:color-mix(in srgb,var(--hot) 35%,transparent)}\n.out-partial{color:var(--hot-ink);border-color:var(--hot)}\n.out-denied{background:var(--cool-tint);color:var(--cool-ink);border-color:color-mix(in srgb,var(--cool) 35%,transparent)}\n.out-observed{color:var(--ink-2);border-color:var(--rule-2)}\n.out-unknown{color:var(--ink-2);border:1px dashed var(--ink-3)}\n.out-action{background:var(--purple-tint);color:var(--purple-ink);border-color:var(--purple-tint-2)}\n.tech{font-family:var(--mono);font-weight:500;color:var(--ink-3);border-color:var(--rule);padding-left:.7em}\n.grade{display:inline-flex;align-items:center;gap:.38em;font:600 .8125rem/1.35 var(--sans);white-space:nowrap}\n.grade-verified{color:var(--ok-ink)} .grade-correlated{color:var(--amber-ink)}\n.grade-not_established{color:var(--nope-ink)} .grade-reported{color:var(--info-ink)}\n.has-tip{cursor:help}\n.has-tip .grade-w{border-bottom:1px dotted currentColor}\n.tip{position:absolute;left:0;top:calc(100% + 8px);z-index:30;width:max-content;max-width:min(320px,100%);padding:.6em .8em;\nbackground:var(--tip-bg);color:var(--tip-ink);font:400 .8125rem/1.45 var(--sans);white-space:normal;border-radius:6px;\nbox-shadow:var(--shadow);visibility:hidden;opacity:0;transition:opacity .15s,visibility .15s;pointer-events:none}\n.has-tip:hover .tip,.has-tip:focus .tip{visibility:visible;opacity:1}\n.btn,.tbtn,.copy,.fchip{cursor:pointer;-webkit-tap-highlight-color:transparent}\n.btn{display:inline-flex;align-items:center;gap:.5em;padding:.5em .95em;border:1px solid var(--ink);border-radius:999px;background:transparent;\nfont:600 .875rem/1.2 var(--sans);white-space:nowrap}\n.btn:hover{background:var(--ink);color:var(--paper)}\n.linkbtn{background:none;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;gap:.45em;font:600 .875rem/1.3 var(--sans);\ncolor:var(--purple-ink);text-decoration:underline;text-decoration-color:var(--purple-tint-2);text-underline-offset:.2em}\n.linkbtn:hover{text-decoration-color:currentColor}\n.copy{display:inline-flex;align-items:center;gap:.35em;padding:.22em .55em;border:1px solid var(--rule-2);border-radius:5px;background:transparent;\nfont:600 .75rem/1.2 var(--sans);color:var(--ink-3);vertical-align:.08em}\n.copy:hover{color:var(--ink);border-color:var(--ink)}\n.copy.is-done{color:var(--ok-ink);border-color:var(--ok)}\n.tbl{width:100%;border-collapse:collapse;font-size:.9375rem;line-height:1.5}\n.tbl th,.tbl td{text-align:left;vertical-align:top;padding:.75em 1.1em .75em 0;border-bottom:1px solid var(--rule)}\n.tbl th:last-child,.tbl td:last-child{padding-right:0}\n.tbl thead th{font:600 .75rem/1.3 var(--sans);letter-spacing:.07em;text-transform:uppercase;color:var(--ink-3);border-bottom:1px solid var(--ink);\npadding-bottom:.6em;vertical-align:bottom}\n.tbl tbody th{font-weight:600}\n.table-scroll{position:relative;overflow-x:auto;-webkit-overflow-scrolling:touch}\n.t-time,.t-num{font-family:var(--mono);font-size:.8125rem;white-space:nowrap}\n.conf{display:inline-flex;align-items:center;gap:3px;font-size:.8125rem;white-space:nowrap}\n.conf i,.meter i{display:inline-block;width:5px;height:11px;border-radius:1px;border:1px solid var(--ink-3)}\n.conf i:nth-of-type(3){margin-right:5px}\n.conf-high i,.conf-medium i:nth-of-type(-n+2),.conf-low i:nth-of-type(1){background:var(--ink-3)}\n.meter{display:inline-flex;align-items:flex-end;gap:3px;margin-right:.6em;vertical-align:-.08em}\n.meter i{width:7px;height:13px;border-color:var(--ink-3)}\n.meter i:nth-of-type(1){height:6px}.meter i:nth-of-type(2){height:9.5px}\n.meter-3 i,.meter-2 i:nth-of-type(-n+2),.meter-1 i:nth-of-type(1){background:var(--ink);border-color:var(--ink)}\n.toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);z-index:90;background:var(--tip-bg);color:var(--tip-ink);\npadding:.55em 1em;border-radius:999px;font:600 .875rem/1.3 var(--sans);box-shadow:var(--shadow);opacity:0;pointer-events:none;\ntransition:opacity .18s,transform .18s}\n.toast.is-on{opacity:1;transform:translate(-50%,0)}\n.figure{margin:0}\n.fig-title{font:600 1.0625rem/1.3 var(--sans);letter-spacing:0}\n.fig-sub,.fig-note{font-size:.8125rem;color:var(--ink-3);margin:.35em 0 0;max-width:72ch}\n.fig-scroll{position:relative;overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:14px}\n.fig-scroll svg{display:block;width:100%;min-width:760px;height:auto}\n.fig-hint{display:none;font-size:.75rem;color:var(--ink-3);margin:.5em 0 0}\n@media (max-width:820px){.fig-hint{display:block}}\n@media print{.fig-hint{display:none}}\n@media (prefers-reduced-motion:reduce){\n*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;transition-duration:.001s!important;scroll-behavior:auto!important}\n}\n@media print{.screen-only{display:none!important}}\n.site-header{position:sticky;top:0;z-index:60;background:var(--paper);border-bottom:1px solid var(--rule)}\n.ribbon{height:var(--ribbon-h);display:flex;align-items:center;justify-content:center;background:#f4b83a;color:#121212;\nfont:700 .6875rem/1 var(--mono);letter-spacing:.16em;white-space:nowrap;overflow:hidden}\n.bar{height:var(--bar-h);display:flex;align-items:center;gap:clamp(10px,1.4vw,20px);padding:0 clamp(12px,2vw,28px)}\n.brand{display:flex;align-items:center;color:var(--logo);flex:none;border-radius:4px}\n.logo{height:22px;width:auto;display:block}\n.bar-title{font:600 .8125rem/1 var(--sans);letter-spacing:.01em;white-space:nowrap;padding-left:clamp(10px,1.4vw,20px);border-left:1px solid var(--rule-2);\nalign-self:center;line-height:22px}\n.rail{flex:1 1 0;min-width:0;display:flex;gap:4px;align-items:center;align-self:stretch}\n.seg{flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px;align-self:stretch;text-decoration:none;color:var(--ink-3)}\n.seg-bar{display:block;height:4px;border-radius:2px;background:var(--rule);overflow:hidden}\n.seg-fill{display:block;height:100%;background:var(--purple);transform:scaleX(var(--p,0));transform-origin:0 50%;transition:transform .2s ease-out}\n.seg-label{display:none;font:600 .6563rem/1 var(--sans);letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.seg:hover .seg-bar{background:var(--rule-2)}\n.seg:hover .seg-label,.seg.is-current .seg-label{color:var(--ink)}\n.seg.is-current .seg-bar{box-shadow:0 0 0 1px var(--purple)}\n@media (min-width:1400px){.seg{flex-basis:auto}.seg-label{display:block}}\n.bar-links{display:flex;gap:clamp(10px,1.2vw,18px);flex:none}\n.bar-links a{font:600 .8125rem/1 var(--sans);text-decoration:none;padding:.5em 0;border-bottom:2px solid transparent}\n.bar-links a:hover{border-bottom-color:var(--rule-2)}\n.bar-links a.is-current{border-bottom-color:var(--purple);color:var(--purple-ink)}\n.tbtn{display:inline-flex;align-items:center;gap:.4em;height:32px;padding:0 .8em;border:1px solid var(--rule-2);border-radius:999px;background:transparent;\nfont:600 .8125rem/1 var(--sans);white-space:nowrap;flex:none}\n.tbtn:hover{border-color:var(--ink)}\n.tbtn-k{color:var(--ink-3);font-weight:500}\n.tbtn[aria-pressed=\"true\"]{background:var(--ink);color:var(--paper);border-color:var(--ink)}\n.tbtn[aria-pressed=\"true\"] .tbtn-k{color:inherit}\n.tbtn-icon{width:32px;padding:0;justify-content:center}\n.ic-moon{display:none}\n:root[data-theme=\"dark\"] .ic-sun{display:none}\n:root[data-theme=\"dark\"] .ic-moon{display:block}\n@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]) .ic-sun{display:none}:root:not([data-theme=\"light\"]) .ic-moon{display:block}}\n.menu{position:relative;flex:none}\n.menu>summary{list-style:none;display:inline-flex;align-items:center;gap:.45em;height:32px;padding:0 .8em;border:1px solid var(--rule-2);border-radius:999px;\nfont:600 .8125rem/1 var(--sans);cursor:pointer;user-select:none}\n.menu>summary::-webkit-details-marker{display:none}\n.menu>summary:hover,.menu[open]>summary{border-color:var(--ink)}\n.menu-panel{position:absolute;right:0;top:calc(100% + 10px);width:min(380px,calc(100vw - 24px));max-height:calc(100vh - var(--header-h) - 28px);\noverflow:auto;overscroll-behavior:contain;background:var(--paper);border:1px solid var(--rule-2);border-radius:12px;box-shadow:var(--shadow);padding:8px}\n.menu-list a{display:block;padding:.5em .75em;border-radius:7px;text-decoration:none;font-size:.9375rem;line-height:1.3}\n.menu-list a:hover{background:var(--paper-3)}\n.menu-list a.is-current{background:var(--purple-tint);color:var(--purple-ink);font-weight:600}\n.menu-ch a{padding-left:1.6em;color:var(--ink-2);font-size:.875rem}\n.menu-tools{display:flex;flex-wrap:wrap;gap:8px;padding:10px 8px 6px;margin-top:6px;border-top:1px solid var(--rule)}\n@media (max-width:1023.98px){\n.bar-title,.bar-links,.bar>.ev-toggle,.menu-word{display:none}\n.logo{height:20px}\n.menu>summary{width:32px;padding:0;justify-content:center}\n}\n@media (min-width:1024px){.menu-tools .js-ev-toggle{display:none}}\n.opening{padding:clamp(36px,6.5vw,92px) 0 clamp(8px,2vw,24px)}\n.hero{display:grid;grid-template-columns:minmax(0,1fr);row-gap:clamp(24px,3vw,40px)}\n.hero-kicker{margin:0 0 calc(1.1em - clamp(24px,3vw,40px))}\n.opening h1{font:500 clamp(2.1rem,5vw,3.9rem)/1.02 var(--serif);letter-spacing:-.02em;max-width:17ch}\n.title-sub{display:block;font:400 .5em/1.2 var(--serif);letter-spacing:-.005em;color:var(--purple-ink);margin-top:.5em}\n.standfirst{font:400 clamp(1.3rem,2.2vw,1.8rem)/1.28 var(--serif);max-width:24em;margin:1.05em 0 0;text-wrap:balance}\n.subtitle{color:var(--ink-2);max-width:50ch;margin:1.15em 0 0;font-size:1.0625rem;line-height:1.55}\n.status{display:flex;gap:.85em;align-items:flex-start;margin:0 0 1.6em;padding:1em 1.1em;border:1px solid var(--ok);border-radius:10px;\nbackground:var(--ok-tint);max-width:54ch;text-wrap:wrap}\n.status .ic{width:1.6rem;height:1.6rem;color:var(--ok-ink);margin-top:.1em}\n.status-l{display:block;font:600 .6875rem/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ok-ink);margin-bottom:.3em}\n.status-t{display:block;font-weight:500;line-height:1.45}\n.docline{display:grid;grid-template-columns:auto 1fr;gap:.3em 1.2em;font-size:.8125rem;line-height:1.45;max-width:54ch}\n.docline>div{display:contents}\n.docline dt{font:600 .6875rem/1.9 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3)}\n.docline dd{font-family:var(--mono);font-size:.8125rem;color:var(--ink-2)}\n.byline{display:flex;flex-wrap:wrap;align-items:center;gap:.55em .9em;margin:1.15em 0 0;font:500 .9375rem/1.5 var(--sans);color:var(--ink-2)}\n.byline b{font-weight:650;color:var(--ink)}\n.ai-tag{display:inline-flex;align-items:center;gap:.45em;padding:.3em .8em .3em .6em;border:1px solid var(--purple);border-radius:999px;background:var(--purple-tint);\ncolor:var(--purple-ink);font-weight:600;font-size:.8125rem;line-height:1.4;text-decoration:none}\n.ai-tag .ic{width:.95rem;height:.95rem;flex:none}\n.ai-tag:hover{background:var(--purple-tint-2)}\n.ai-note{margin:0 0 1.6em;padding:1em 1.1em;border:1px solid var(--purple);border-radius:10px;background:var(--purple-tint);max-width:54ch}\n.ai-note p{margin:0}\n.ai-note-l{font:600 .6875rem/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--purple-ink);margin-bottom:.45em!important}\n.ai-note-h{font-weight:600;line-height:1.4;color:var(--ink);margin-bottom:.35em!important}\n.ai-note-t{font-size:.875rem;line-height:1.5;color:var(--ink-2)}\n.ai-note .ai-note-e{font-size:.875rem;line-height:1.5;color:var(--ink-2);margin-top:.65em}\n@media (min-width:1024px){\n.hero{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);column-gap:clamp(40px,6vw,96px);align-items:start}\n.hero-kicker{grid-column:1/-1}\n.hero-side{padding-top:clamp(.5rem,1vw,.95rem)}        \n.status,.ai-note{max-width:none}\n}\n.kpis{display:grid;grid-template-columns:minmax(0,1fr);margin-top:clamp(36px,5vw,72px);border-bottom:1px solid var(--ink)}\n.kpi{position:relative;border-top:1px solid var(--ink)}\n.kpi-btn{display:grid;grid-template-columns:minmax(7.4em,auto) 1fr;column-gap:1.1em;align-items:baseline;width:100%;padding:.9em 0 1em;margin:0;border:0;background:none;\ntext-align:left;cursor:help;border-radius:4px}\n.kpi-value{font:600 1.375rem/1.1 var(--mono);letter-spacing:-.03em;white-space:nowrap}\n.kpi-label{font-size:.9375rem;line-height:1.35;color:var(--ink-2)}\n.kpi-hint{grid-column:2;display:inline-flex;align-items:center;gap:.3em;margin-top:.45em;font:600 .6875rem/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}\n.kpi-hint .ic{width:.85em;height:.85em;transition:transform .15s}\n.kpi-how{position:absolute;left:0;right:0;top:calc(100% - 4px);z-index:25;margin:0;padding:.8em 1em .9em;background:var(--tip-bg);color:var(--tip-ink);\nborder-radius:8px;box-shadow:var(--shadow);font-size:.875rem;line-height:1.5;visibility:hidden;opacity:0;transition:opacity .15s,visibility .15s;pointer-events:none}\n.kpi-how-l{display:block;font:600 .6563rem/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;opacity:.72;margin-bottom:.55em}\n.kpi:hover .kpi-how,.kpi:focus-within .kpi-how,.kpi.is-open .kpi-how{visibility:visible;opacity:1}\n.kpi:hover .kpi-hint,.kpi:focus-within .kpi-hint,.kpi.is-open .kpi-hint{color:var(--ink)}\n.kpi:hover .kpi-hint .ic,.kpi:focus-within .kpi-hint .ic,.kpi.is-open .kpi-hint .ic{transform:rotate(90deg)}\n@media (min-width:700px){\n.kpis{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(24px,3.4vw,48px)}\n.kpi-btn{display:block;padding:1em 0 1.15em}\n.kpi-value{display:block;font-size:clamp(1.7rem,2.5vw,2.2rem)}\n.kpi-label{display:block;margin-top:.5em;max-width:30ch}\n}\n@media (min-width:1024px){.kpis{grid-template-columns:repeat(3,minmax(0,1fr))}}\n.summary{border-top:0;padding-top:clamp(40px,6vw,80px)}\n.sum-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}\n.lede{max-width:66ch;margin:0}\n.lede p{font:400 clamp(1.0625rem,1.4vw,1.25rem)/1.6 var(--serif);margin:0 0 1.05em}\n.lede p:last-child{margin-bottom:0}\n@media (min-width:1024px){.sum-grid{grid-template-columns:200px minmax(0,1fr);column-gap:40px}.sum-grid .eyebrow{padding-top:.55em}}\n.aud{margin-top:clamp(36px,5vw,64px)}\n.aud-panels{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(24px,3vw,44px)}\n.aud-panel{border-top:1px solid var(--ink);padding-top:1.1em;display:flex;flex-direction:column}\n.aud-panel h3{font:500 1.375rem/1.2 var(--serif);margin-bottom:.8em}\n.aud-panel ul{flex:1;margin-bottom:1.2em}\n.aud-panel li{position:relative;padding-left:1.15em;margin-bottom:.75em;font-size:.9688rem;line-height:1.52;color:var(--ink-2)}\n.aud-panel li::before{content:\"\";position:absolute;left:0;top:.62em;width:6px;height:6px;background:var(--purple)}\n.aud-panel .jump{align-self:flex-start}\n.aud-tabs{display:none}\n@media (min-width:900px){.aud-panels{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:899.98px){\n.js .aud-tabs{display:flex;gap:0;border-bottom:1px solid var(--ink);margin-bottom:0;overflow-x:auto}\n.js .aud-tab{flex:1 1 0;min-width:0;padding:.7em .5em .65em;border:0;border-bottom:3px solid transparent;background:none;font:600 .8125rem/1.25 var(--sans);\ncolor:var(--ink-3);cursor:pointer;text-align:left}\n.js .aud-tab[aria-selected=\"true\"]{color:var(--ink);border-bottom-color:var(--purple)}\n.js .aud-panel{display:none;border-top:0}\n.js .aud-panel.is-on{display:flex}\n.js .aud-panel h3{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n}\n.toc{padding:clamp(36px,5vw,64px) 0}\n.toc-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:36px;margin-top:1.4rem}\n.toc-h{font:600 .9375rem/1.3 var(--sans);margin:0 0 .6em}\n.toc-ch a{display:grid;grid-template-columns:5.6em minmax(0,1fr);column-gap:1em;align-items:baseline;padding:.62em 0;border-top:1px solid var(--rule);text-decoration:none}\n.toc-ch li:last-child a{border-bottom:1px solid var(--rule)}\n.toc-k{font:600 .6875rem/1.3 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--purple-ink)}\n.toc-t{font:500 1.1875rem/1.25 var(--serif)}\n.toc-d{grid-column:2;font:400 .75rem/1.4 var(--mono);color:var(--ink-3);margin-top:.2em}\n.toc-ch a:hover .toc-t,.toc-sec a:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em}\n.toc-sec a{display:block;padding:.62em 0;border-top:1px solid var(--rule);text-decoration:none;font-size:.9688rem;line-height:1.3}\n.toc-sec li:last-child a{border-bottom:1px solid var(--rule)}\n@media (min-width:900px){\n.toc-grid{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);column-gap:clamp(40px,6vw,96px)}\n.toc-ch a{grid-template-columns:5.6em minmax(0,1fr) auto}\n.toc-d{grid-column:3;margin:0;text-align:right}\n}\n.story{border-top:1px solid var(--ink)}\n.story-intro{padding:clamp(40px,6vw,80px) 0 clamp(32px,4vw,56px)}\n.story-intro .wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:32px}\n.story-how{margin:1em 0 0;max-width:46ch;color:var(--ink-2)}\n.story-keys{display:flex;flex-wrap:wrap;gap:.5em 1.2em;align-items:center;margin:1.2em 0 0;font-size:.8125rem;color:var(--ink-3)}\n@media (hover:none){.story-keys{display:none}}\n.key{display:grid;grid-template-columns:minmax(0,1fr);gap:22px 40px;align-content:start}\n.key .label{margin-bottom:.8em}\n.key-row{display:grid;grid-template-columns:9.2em minmax(0,1fr);gap:.2em 1em;padding:.42em 0;border-top:1px solid var(--rule);font-size:.875rem;line-height:1.45}\n.key-row dd{color:var(--ink-2)}\n.key-outs{display:flex;flex-wrap:wrap;gap:8px}\n@media (min-width:1024px){\n.story-intro .wrap{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);column-gap:clamp(40px,6vw,96px);align-items:start}\n.key{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}\n.key-stack{grid-template-columns:1fr}\n}\n.story-grid{position:relative}\n.cards{min-width:0}\n@media (min-width:1024px){\n.js .story-grid{display:grid;grid-template-columns:minmax(0,54fr) minmax(0,46fr)}\n.js .cards{grid-column:2;grid-row:1}\n.js .opener{width:calc(100% * 100 / 46);margin-left:calc(-100% * 54 / 46)}\n}\n.opener{position:relative;z-index:5;background:var(--paper);border-top:1px solid var(--ink);border-bottom:1px solid var(--ink)}\n.chapter:first-child .opener{border-top:0}\n.opener-in{max-width:calc(var(--wrap) + 2*var(--gutter));margin:0 auto;padding:clamp(48px,8vw,112px) var(--gutter) clamp(40px,6vw,80px);\ndisplay:grid;grid-template-columns:minmax(0,1fr);gap:clamp(28px,4vw,48px)}\n.opener .kicker{display:flex;flex-wrap:wrap;gap:.3em 1.2em;align-items:baseline;margin-bottom:1.4em}\n.op-d{font:500 .8125rem/1.3 var(--mono);letter-spacing:0;text-transform:none;color:var(--ink-3)}\n.opener-title{font:500 clamp(2.3rem,6vw,4.75rem)/1 var(--serif);letter-spacing:-.022em;max-width:16ch}\n.opener-sum{font-size:clamp(1.0625rem,1.3vw,1.1875rem);line-height:1.55;max-width:58ch;margin:1.3em 0 0;color:var(--ink-2)}\n.takeaway{margin:0;padding:1.2em 0 0;border-top:3px solid var(--purple);align-self:end}\n.takeaway .label{color:var(--purple-ink)}\n.takeaway-t{display:block;font:400 clamp(1.2rem,1.7vw,1.45rem)/1.32 var(--serif);text-wrap:balance}\n.opener .figure{border-top:1px solid var(--rule);padding-top:1.6em;min-width:0}\n@media (min-width:1024px){\n.opener-in{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);column-gap:clamp(40px,6vw,96px)}\n.opener .figure{grid-column:1/-1}\n}\n.steps{padding:clamp(36px,5vw,64px) var(--gutter) clamp(48px,7vw,96px)}\n.steps>li{margin:0 auto clamp(48px,7vw,84px);max-width:640px}\n.steps>li:last-child{margin-bottom:0}\n@media (min-width:1024px){\n.js .steps{padding-left:clamp(28px,3.4vw,56px);padding-right:clamp(20px,2.6vw,40px);padding-top:clamp(64px,30vh,300px)}\n.js .steps>li{margin-left:0;max-width:620px}\n}\n.step{position:relative;border-top:1px solid var(--ink);padding-top:.8em}\n.step-attacker{margin-right:clamp(0px,7%,44px)}\n.step-bitrise{margin-left:clamp(0px,7%,44px);border-top:3px solid var(--purple);background:var(--purple-tint);padding:.9em clamp(14px,3.5%,24px) 1.2em;border-radius:0 0 12px 12px}\n.step-head{display:flex;flex-wrap:wrap;align-items:center;gap:.35em .9em;font-size:.8125rem;line-height:1.3}\n.step-n{font:700 .9375rem/1 var(--mono);text-decoration:none;color:var(--ink);padding:.15em 0}\n.step-n:hover{text-decoration:underline}\n.actor{display:inline-flex;align-items:center;gap:.4em;font:700 .6875rem/1 var(--sans);letter-spacing:.1em;text-transform:uppercase}\n.actor-attacker{color:var(--hot-ink)} .actor-bitrise{color:var(--purple-ink)}\n.actor .ic{width:.95em;height:.95em}\n.step-time{font:400 .8125rem/1.35 var(--mono);color:var(--ink-3);white-space:normal;flex:1 1 100%}\n.tplus{margin-left:auto;font:700 .8125rem/1 var(--mono);color:var(--hot-ink);order:-0;white-space:nowrap}\n.step-head .tplus{order:2}.step-head .step-time{order:3}\n.step-bitrise .tplus{color:var(--purple-ink)}\n.step-title{font:500 clamp(1.45rem,2.1vw,1.75rem)/1.16 var(--serif);letter-spacing:-.008em;margin:.55em 0 .5em}\n.step-body p{font-size:1.0313rem;line-height:1.62;max-width:66ch}\n.step-body p:last-child{margin-bottom:0}\n.step-stats{display:flex;flex-wrap:wrap;gap:.9em 2em;margin:1.2em 0 0;padding:.85em 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}\n.step-bitrise .step-stats,.step-bitrise .evidence{border-color:var(--purple-tint-2)}\n.step-stats li{display:flex;flex-direction:column;gap:.2em;max-width:16em}\n.stat-v{font:600 1.25rem/1.1 var(--mono);letter-spacing:-.02em}\n.stat-l{font-size:.8125rem;line-height:1.3;color:var(--ink-3)}\n.step-marks{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:.5em 1em;margin:1.15em 0 0}\n.detect{margin:1.15em 0 0;padding:.85em 1em .95em;background:var(--paper-2);border:1px solid var(--rule);border-radius:8px;font-size:.9375rem;line-height:1.5}\n.step-bitrise .detect{background:var(--paper)}\n.detect-l{display:flex;align-items:center;gap:.5em;font:700 .6875rem/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--info-ink);margin-bottom:.45em}\n.detect-l::before{content:\"\";width:9px;height:9px;border:2px solid currentColor;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--paper-2),inset 0 0 0 9px currentColor}\n.evidence{margin:1.15em 0 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}\n.evidence>summary{list-style:none;display:flex;flex-wrap:wrap;align-items:baseline;gap:.2em .9em;padding:.7em 0;cursor:pointer;font-size:.8125rem;line-height:1.3;border-radius:3px}\n.evidence>summary::-webkit-details-marker{display:none}\n.ev-k{display:inline-flex;align-items:center;gap:.4em;font:700 .6875rem/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase}\n.ev-k .ic,.swim-table-d summary .ic,.pts-d summary .ic{width:.9em;height:.9em;transition:transform .15s}\ndetails[open]>summary .ev-k .ic,.swim-table-d[open]>summary>.ic,.pts-d[open]>summary>.ic{transform:rotate(90deg)}\n.ev-src{color:var(--ink-2);font-weight:500}\n.ev-n{margin-left:auto;font-family:var(--mono);font-size:.75rem;color:var(--ink-3)}\n.evidence>summary:hover .ev-k{text-decoration:underline;text-underline-offset:.2em}\n.ev-body{padding:0 0 1em}\n.ev-pre{margin:0;padding:.85em 1em;background:var(--code-bg);border:1px solid var(--rule);border-radius:6px;overflow-x:auto;font-size:.75rem;line-height:1.62;\ncounter-reset:ln;tab-size:4;white-space:pre;color:var(--ink)}\n.ev-pre .ln::before{counter-increment:ln;content:counter(ln);display:inline-block;width:1.5em;margin-right:1.1em;text-align:right;color:var(--ink-3);opacity:.75;\nuser-select:none;-webkit-user-select:none}\n.ev-note{margin:.75em 0 0;font-size:.8125rem;line-height:1.5;color:var(--ink-3);max-width:68ch}\n.step-tools{margin:.8em 0 0;display:flex;justify-content:flex-end}\n.step:target .step-title,.step.is-current .step-n{color:var(--purple-ink)}\n.step-attacker.is-current .step-n{color:var(--hot-ink)}\n.no-js .stage{display:none}\n.stage{background:var(--st-bg);color:var(--st-ink);z-index:1}\n.stage :focus-visible{outline-color:#fff}\n.stage-in{position:relative}\n.st-date,.st-time,.st-utc,.st-until,.st-tplus-v,.st-n{font-family:var(--mono)}\n.st-actor{display:inline-flex;align-items:center;gap:.45em;font:700 .6875rem/1 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:var(--st-dim)}\n.st-actor::before{content:\"\";width:0;height:0;border-left:9px solid currentColor;border-top:5.5px solid transparent;border-bottom:5.5px solid transparent}\n.st-actor.is-attacker{color:var(--st-hot)}\n.st-actor.is-bitrise{color:var(--st-purple)}\n.st-actor.is-bitrise::before{width:10px;height:12px;border:0;background:currentColor;clip-path:polygon(50% 0,100% 16%,100% 56%,50% 100%,0 56%,0 16%)}\n.st-actor:empty{display:none}\n.st-tplus-v{color:var(--st-hot);font-weight:600;letter-spacing:-.02em}\n.stage.is-bitrise .st-tplus-v{color:var(--st-purple)}\n.st-title{font-family:var(--serif);font-weight:500;margin:0;text-wrap:balance}\n.st-title code{background:rgba(255,255,255,.12);color:inherit}\n.st-meta{margin:0;display:flex;gap:1em;align-items:baseline;font-size:.75rem;color:var(--st-dim)}\n.st-n{font-weight:700;color:var(--st-ink)}\n.st-ch{font:600 .6875rem/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase}\n.st-out{margin:0;display:flex}\n.st-out .chip{background:transparent;border-color:var(--st-line-2);color:var(--st-ink)}\n.st-out .out-succeeded{border-color:var(--st-hot);color:var(--st-hot);background:rgba(255,125,59,.12)}\n.st-out .out-partial{border-color:var(--st-hot);color:var(--st-hot)}\n.st-out .out-denied{border-color:var(--st-cool);color:var(--st-cool);background:rgba(180,194,217,.1)}\n.st-out .out-action{border-color:var(--st-purple);color:var(--st-purple);background:rgba(200,162,242,.12)}\n.st-out .out-unknown{border-style:dashed}\n@media (min-width:1024px){\n.js .stage{grid-column:1;grid-row:1;position:sticky;top:var(--header-h);height:calc(100vh - var(--header-h));height:calc(100dvh - var(--header-h));align-self:start;overflow:hidden}\n.stage-in{height:100%;max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:clamp(8px,1.5vh,16px);\npadding:clamp(14px,2.6vh,30px) clamp(18px,2.6vw,40px) clamp(12px,2.2vh,26px)}\n.st-mini,.st-expand{display:none}\n}\n.st-clock{flex:none;display:flex;justify-content:space-between;align-items:flex-end;gap:16px}\n.st-when{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .7em}\n.st-date{flex:1 1 100%;font-size:.9375rem;font-weight:600;color:var(--st-dim);margin-bottom:.15em}\n.st-time{font-size:clamp(2.3rem,6.2vh,3.9rem);font-weight:500;line-height:1;letter-spacing:-.035em}\n.st-utc{font-size:.75rem;font-weight:700;letter-spacing:.08em;color:var(--st-dim)}\n.st-until{font-size:.8125rem;color:var(--st-dim);white-space:nowrap}\n.st-side{display:flex;flex-direction:column;align-items:flex-end;gap:.55em;text-align:right;min-height:4.2em;justify-content:flex-end}\n.st-tplus{display:flex;flex-direction:column;align-items:flex-end;gap:.3em}\n.st-tplus-v{font-size:clamp(1.35rem,3.4vh,2rem);line-height:1}\n.st-tplus-l{font:500 .6875rem/1.2 var(--mono);color:var(--st-dim)}\n.st-map{flex:1 1 0;min-height:0;display:flex;border-top:1px solid var(--st-line);padding-top:clamp(8px,1.4vh,14px)}\n.st-map svg{display:block;width:100%;height:100%}\n.st-legend{flex:none;display:flex;flex-wrap:wrap;gap:.3em 1.4em;font:500 .6875rem/1.2 var(--sans);color:var(--st-dim)}\n.stl{display:inline-flex;align-items:center;gap:.5em}\n.stl i{width:10px;height:10px;border-radius:50%;display:block}\n.stl-reached i{background:var(--st-hot)}\n.stl-partial i{border:1.5px solid var(--st-hot);background:linear-gradient(90deg,transparent 50%,var(--st-hot) 50%)}\n.stl-denied i{border:1.5px solid var(--st-cool);background:linear-gradient(var(--st-cool),var(--st-cool)) center/5px 1.6px no-repeat}\n.stl-acted i{border-radius:0;height:12px;background:var(--st-purple);clip-path:polygon(50% 0,100% 16%,100% 56%,50% 100%,0 56%,0 16%)}\n.stl-weak i{width:15px;height:10px;border-radius:3px;border:1.4px dashed var(--st-ink-2)}\n.st-cal{flex:none}\n.st-cal svg{display:block;width:100%;height:auto}\n.st-cap{flex:none;border-top:1px solid var(--st-line);padding-top:clamp(8px,1.4vh,14px);min-height:7.6em;display:flex;flex-direction:column;gap:.45em;align-items:flex-start}\n.st-title{font-size:clamp(1.1rem,2.6vh,1.4rem);line-height:1.22;max-width:34ch}\n.st-stand{font:600 .6875rem/1.3 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--st-dim)}\n.stage.is-opener .st-time{font-size:clamp(1.3rem,3.4vh,2rem);letter-spacing:-.02em;line-height:1.2}\n.stage.is-opener .st-utc,.stage.is-opener .st-until{display:none}\n.stage.is-opener .st-ch{font-family:var(--mono);letter-spacing:0;text-transform:none;font-weight:500;font-size:.75rem}\n.stage.is-opener .hx.is-old{opacity:.42}\n.stage.is-opener .hx-bar.is-old{opacity:.55}\n.map text,.cal text{font-family:var(--sans)}\n.map-head{font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;fill:var(--st-dim)}\n.map-headrule{stroke:var(--st-line-2);stroke-width:1;fill:none}\n.map a{cursor:pointer}\n.mn-box{fill:var(--st-panel);stroke:var(--st-line-2);stroke-width:1;transition:stroke .2s,fill .2s}\n.mn-label{font-size:12px;font-weight:500;fill:var(--st-ink-2)}\n.mn-sub{font-family:var(--mono)!important;font-size:10px;fill:var(--st-dim)}\n.mn{transition:opacity .25s}\n.mn-glyph>*{display:none}\n.mn .g-ring{display:block;fill:none;stroke:var(--st-dim-2);stroke-width:1.4}\n.mn-attacker .g-ring{display:none}\n.mn-attacker .g-tri{display:block;fill:var(--st-dim-2)}\n.mn.is-dim{opacity:.5}\n.mn.is-seen .g-tri{fill:var(--st-hot)}\n.mn.is-seen .mn-sub{fill:var(--st-ink-2)}\n.mn-weak.is-seen .mn-box{stroke:var(--st-dim);stroke-dasharray:3.5 3}\n.mn-weak.is-seen .g-tri{fill:var(--st-bg);stroke:var(--st-hot);stroke-width:1.3;stroke-linejoin:round}\n.mn-weak.is-seen .mn-label{fill:var(--st-dim)}\n.mn-weak.is-seen .mn-sub{fill:var(--st-dim)}\n.mn.is-partial .g-ring{stroke:var(--st-hot)}\n.mn.is-partial .g-half{display:block;fill:var(--st-hot)}\n.mn.is-partial .mn-box{stroke:var(--st-hot);stroke-dasharray:4 3}\n.mn.is-reached .g-ring{display:none}\n.mn.is-reached .g-full{display:block;fill:var(--st-hot)}\n.mn.is-reached .mn-box{stroke:var(--st-hot);fill:#2a1548}\n.mn.is-refused .g-ring{stroke:var(--st-cool)}\n.mn.is-refused .g-bar{display:block;stroke:var(--st-cool);stroke-width:1.8;stroke-linecap:round}\n.mn.is-refused .mn-box{stroke:var(--st-cool)}\n.mn-shield{display:none}\n.mn.is-acted .mn-shield{display:block}\n.mn-shield path{fill:var(--st-purple)}\n.sh-bg{fill:var(--st-bg)}\n.mn.is-on .mn-label{fill:#fff}\n.mn.is-on .mn-box{stroke-width:2}\n.mn.is-end-ok .mn-box,.mn.is-end-partial .mn-box{stroke:var(--st-hot);stroke-width:2.6}\n.mn.is-end-denied .mn-box{stroke:#fff;stroke-width:2.6;stroke-dasharray:none}\n.mn.is-end-defense .mn-box{stroke:var(--st-purple);stroke-width:2.6;stroke-dasharray:none}\n.mn.is-end-defense .mn-shield{animation:pop .28s ease-out}\n@keyframes pop{from{opacity:0;transform-box:fill-box;transform-origin:center}to{opacity:1}}\n.hx{fill:none;stroke-width:1;opacity:0;transition:opacity .25s}\n.hx.is-old{opacity:.2}\n.hx.is-trail{opacity:.62;stroke-width:1.5}\n.hx.r-ok{stroke:var(--st-hot)}\n.hx.r-partial{stroke:var(--st-hot);stroke-dasharray:3 3}\n.hx.r-denied{stroke:var(--st-cool);stroke-dasharray:1.5 3.5}\n.hx.r-defense{stroke:var(--st-purple)}\n.hx-bar{stroke:var(--st-cool);stroke-width:2;stroke-linecap:round;opacity:0;transition:opacity .25s}\n.hx-bar.is-old{opacity:.3}.hx-bar.is-trail{opacity:.85}\n.rt{fill:none;stroke-width:2.6;stroke-linecap:round;stroke:var(--st-hot)}\n.rt.r-defense{stroke:var(--st-purple)}\n.rt.is-draw{stroke-dasharray:1 1;stroke-dashoffset:1;animation:draw .1s linear forwards;animation-delay:calc(var(--i,0) * 75ms)}\n.rt.r-partial{stroke-dasharray:6 5}\n.rt.is-fade,.end.is-fade{opacity:0;animation:fadein .12s linear forwards;animation-delay:calc(var(--i,0) * 75ms)}\n@keyframes draw{to{stroke-dashoffset:0}}\n@keyframes fadein{to{opacity:1}}\n.end-arrow{fill:var(--st-hot)}\n.end-open{fill:var(--st-bg);stroke:var(--st-hot);stroke-width:1.8;stroke-linejoin:round}\n.end-bar{stroke:#fff;stroke-width:3.4;stroke-linecap:round;fill:none}\n.end-x{stroke:#fff;stroke-width:1.6;stroke-linecap:round;fill:none}\n.mini .mn{fill:var(--st-dim-2);opacity:1;transition:fill .2s}\n.mini .mn.is-dim{opacity:.4}\n.mini .mn.is-seen,.mini .mn.is-reached{fill:var(--st-hot)}\n.mini .mn-weak.is-seen{fill:var(--st-bg);stroke:var(--st-hot);stroke-width:1;stroke-dasharray:1.5 1.1}\n.mini .mn.is-partial{fill:var(--st-bg);stroke:var(--st-hot);stroke-width:1.2}\n.mini .mn.is-refused{fill:var(--st-bg);stroke:var(--st-cool);stroke-width:1.2}\n.mini .mn.is-acted{stroke:var(--st-purple);stroke-width:1.6}\n.mini .mn.is-end-denied{stroke:#fff;stroke-width:1.6}\n.mini .rt{stroke-width:1.5}\n.mini .end-bar{stroke-width:2}\n.mini .hx,.mini .hx-bar{display:none}\n.cal-base{stroke:var(--st-line-2);stroke-width:1;fill:none}\n.cal-days{stroke:var(--st-dim-2);stroke-width:1;fill:none}\n.cal-label{font-family:var(--mono)!important;font-size:9.5px;fill:var(--st-dim)}\n.cal-step{fill:none;stroke-width:1.1}\npath.cal-att{stroke:var(--st-hot)} path.cal-bit{stroke:var(--st-purple)}\nrect.cal-att{fill:var(--st-hot);opacity:.5} rect.cal-bit{fill:var(--st-purple);opacity:.7}\n.cal-band{fill:var(--st-dim-2)}\n.cal-band.is-current{fill:#fff}\n.cal-marker{transition:transform .25s ease-out}\n.cal-needle{stroke:#fff;stroke-width:1.2;fill:none}\n.cal-head{fill:#fff}\n.cal-span{fill:rgba(255,255,255,.16)}\n.cal-ch{font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;fill:var(--st-ink)}\n@media (max-width:1023.98px){\n.js .stage{position:sticky;top:var(--header-h);z-index:40;border-bottom:1px solid var(--st-line-2)}\n.stage-in{display:grid;grid-template-columns:minmax(0,1fr) 112px 32px;grid-template-rows:auto auto auto;gap:1px 10px;align-content:center;height:var(--strip-h);padding:6px 6px 7px 14px}\n.st-map,.st-legend,.st-cal,.st-until,.st-tplus-l,.st-out,.st-ch{display:none}\n.st-clock{display:contents}\n.st-when{grid-column:1;grid-row:1;flex-wrap:nowrap;gap:0 .5em;min-width:0}\n.st-date{flex:none;font-size:.75rem;margin:0}\n.st-time{font-size:1.25rem;letter-spacing:-.03em;font-weight:600}\n.st-utc{font-size:.625rem}\n.st-side{grid-column:1;grid-row:2;flex-direction:row;justify-content:flex-start;align-items:baseline;gap:.9em;min-height:0;min-width:0;white-space:nowrap}\n.st-tplus{flex-direction:row}\n.st-tplus-v{font-size:.8125rem}\n.st-actor{font-size:.625rem}\n.st-cap{grid-column:1;grid-row:3;border:0;padding:0;min-height:0;min-width:0;flex-direction:row;align-items:baseline;gap:.6em;width:100%}\n.st-meta{flex:none}\n.st-title{font-size:.875rem;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;max-width:none;flex:1}\n.st-mini{grid-column:2;grid-row:1/4;align-self:stretch;display:flex;min-height:0;cursor:pointer}\n.st-mini svg{width:100%;height:100%}\n.st-expand{grid-column:3;grid-row:1/4;align-self:stretch;display:flex;align-items:center;justify-content:center;background:none;border:0;border-left:1px solid var(--st-line);\ncolor:var(--st-dim);cursor:pointer;padding:0}\n.st-expand .ic{width:16px;height:16px}\n.stage.is-open{position:fixed;left:0;right:0;top:var(--header-h);bottom:0;z-index:55;overflow:auto;overscroll-behavior:contain}\n.stage.is-open .stage-in{display:flex;flex-direction:column;height:auto;min-height:100%;gap:14px;padding:16px 16px 24px}\n.stage.is-open .st-clock{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding-right:48px}\n.stage.is-open .st-when{flex-wrap:wrap;gap:0 .6em}\n.stage.is-open .st-date{flex:1 1 100%;font-size:.875rem;margin-bottom:.2em}\n.stage.is-open .st-time{font-size:2.5rem;font-weight:500}\n.stage.is-open .st-utc{font-size:.75rem}\n.stage.is-open .st-until{display:inline}\n.stage.is-open .st-side{flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:.4em 1.1em;white-space:normal}\n.stage.is-open .st-tplus{align-items:baseline;gap:.7em}\n.stage.is-open .st-tplus-v{font-size:1.25rem}\n.stage.is-open .st-tplus-l{display:inline}\n.stage.is-open .st-actor{font-size:.6875rem}\n.stage.is-open .st-map{display:block;flex:none;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:12px 16px 4px}\n.stage.is-open .st-map svg{height:auto;min-width:560px}\n.stage.is-open .st-legend{display:flex}\n.stage.is-open .st-cal{display:block}\n.stage.is-open .st-mini{display:none}\n.stage.is-open .st-cap{flex-direction:column;border-top:1px solid var(--st-line);padding-top:12px;gap:.5em}\n.stage.is-open .st-ch{display:inline}\n.stage.is-open .st-out{display:flex}\n.stage.is-open .st-title{white-space:normal;font-size:1.1875rem}\n.stage.is-open .st-expand{position:absolute;right:10px;top:12px;width:40px;height:40px;border:1px solid var(--st-line-2);border-radius:50%;color:var(--st-ink)}\n.stage.is-opener:not(.is-open) .st-date{display:none}\n.stage.is-opener:not(.is-open) .st-time{font-size:.8125rem;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.9}\n.stage.is-opener.is-open .st-time{font-size:1.375rem}\n}\n.fig text{font-family:var(--sans);font-size:11.5px;fill:var(--ink-2)}\n.fig a{text-decoration:none;cursor:pointer}\n.fg-grid{stroke:var(--rule);stroke-width:1;fill:none}\n.fg-grid-major{stroke:var(--rule-2)}\n.fg-axis{stroke:var(--ink);stroke-width:1.2;fill:none}\n.fig .fg-tick{font-family:var(--mono);font-size:10.5px;fill:var(--ink-3)}\n.fig .fg-lane{font-size:10.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;fill:var(--ink-3)}\n.fig .fg-lane-att{fill:var(--hot-ink)} .fig .fg-lane-bit{fill:var(--purple-ink)}\n.fg-stem{stroke:var(--rule-2);stroke-width:1;stroke-dasharray:2 2;fill:none}\n.fg-hit{fill:transparent;stroke:none}\n.fig .fg-text{paint-order:stroke;stroke:var(--paper);stroke-width:3.5px;stroke-linejoin:round;fill:var(--ink)}\n.fig .fg-num{font-family:var(--mono);font-weight:700}\n.fg-mark:hover .fg-text,.fg-mark:focus-visible .fg-text{text-decoration:underline}\n.fig a:focus-visible{outline:2px solid var(--focus);outline-offset:1px}\n.fg-att .fg-bar{fill:var(--hot);opacity:.9}\n.fg-att .fg-dot{fill:var(--hot);stroke:var(--paper);stroke-width:1.5}\n.fg-att .fg-num{fill:var(--hot-ink)}\n.fg-att.fg-out-partial .fg-bar{fill:var(--paper);stroke:var(--hot);stroke-width:1.5;opacity:1}\n.fg-att.fg-out-partial .fg-dot{fill:var(--paper);stroke:var(--hot);stroke-width:2}\n.fg-att.fg-out-denied .fg-bar,.fg-att.fg-out-observed .fg-bar,.fg-att.fg-out-unknown .fg-bar{fill:var(--cool);opacity:.55}\n.fg-att.fg-out-denied .fg-dot{fill:var(--cool)}\n.fg-att.fg-out-observed .fg-dot,.fg-att.fg-out-unknown .fg-dot{fill:var(--paper);stroke:var(--cool);stroke-width:2}\n.fg-att.fg-out-unknown .fg-bar{fill:none;stroke:var(--cool);stroke-dasharray:3 2;opacity:1}\n.fg-bit .fg-bar{fill:var(--purple);opacity:.85}\n.fg-bit .fg-shield{fill:var(--purple);stroke:var(--paper);stroke-width:1.2}\n.fg-bit .fg-num{fill:var(--purple-ink)}\n.fg-phase{fill:var(--paper-3);opacity:.75}\n.fg-phase-top{stroke:var(--ink);stroke-width:2;fill:none}\n.fig .fg-phase-label{font-size:11px;font-weight:600;fill:var(--ink)}\n.fg-lane-rule{stroke:var(--rule-2);stroke-width:1;fill:none}\n.fig .fg-keytime{font-family:var(--mono);font-size:9.5px;fill:var(--ink-2);paint-order:stroke;stroke:var(--paper);stroke-width:3px;stroke-linejoin:round}\n.fg-k-denied .fg-bar,.fg-k-denied .fg-pt{fill:var(--cool-ink)}\n.fg-k-rejected .fg-bar,.fg-k-rejected .fg-pt{fill:var(--paper);stroke:var(--cool-ink);stroke-width:1.6}\n.fg-k-neutral .fg-bar{fill:var(--ink-3)}\n.fg-phase-lead{stroke:var(--ink);stroke-width:1;fill:none}\n.fig .fg-phase-label{paint-order:stroke;stroke:var(--paper);stroke-width:3px;stroke-linejoin:round}\n.fg-k-neutral .fg-pt{fill:var(--ink-3)}\n.fg-k-success .fg-bar,.fg-k-success .fg-pt{fill:var(--hot)}\n.fg-ev.is-hot .fg-bar,.fg-ev.is-hot .fg-pt,.fg-ev:hover .fg-bar,.fg-ev:hover .fg-pt,.fg-ev:focus-visible .fg-bar,.fg-ev:focus-visible .fg-pt{stroke:var(--purple);stroke-width:2.6}\n.fg-daytick{stroke:var(--ink);stroke-width:1;fill:none}\n.fig .fg-panel-title{font-size:12px;font-weight:700;fill:var(--ink)}\n.fig .fg-axis-title{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;fill:var(--ink-3)}\n.fg-run{fill:none;stroke:var(--hot);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}\n.fg-run-gap{fill:none;stroke:var(--hot);stroke-width:1.4;stroke-dasharray:2 5;stroke-linecap:round}\n.fg-lead{stroke:var(--rule-2);stroke-width:1;fill:none}\n.fg-pt-g .fg-pt{fill:var(--hot);stroke:var(--paper);stroke-width:1.6}\n.fg-range-bar{stroke:var(--hot);stroke-width:2.4;fill:none}\n.fg-range-cap{stroke:var(--hot);stroke-width:2;fill:none;stroke-linecap:round}\n.fig .fg-range-note{font-size:11px;font-style:italic;fill:var(--ink-2);paint-order:stroke;stroke:var(--paper);stroke-width:3px;stroke-linejoin:round}\n.fig .fg-gap-note{font-size:11px;font-weight:600;fill:var(--hot-ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}\n.fg-pt-g.is-hot .fg-range-bar,.fg-pt-g.is-hot .fg-range-cap{stroke:var(--purple)}\n.fig .fg-pt-label{font-family:var(--mono);font-size:11px;font-weight:600;fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:3px;stroke-linejoin:round}\n.fig .fg-note{font-size:12.5px;font-weight:700;fill:var(--hot-ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}\n.fg-note-tick{stroke:var(--hot-ink);stroke-width:1.2;fill:none}\n.fg-break path{stroke:var(--ink-3);stroke-width:1.4;fill:none}\n.fg-break-rule{stroke:var(--rule-2);stroke-width:1;stroke-dasharray:3 4;fill:none}\n.fg-pt-g.is-hot .fg-pt{stroke:var(--purple);stroke-width:2.6}\n.mini-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px;margin:1em 0 .4em}\n.mini-kpis li{border-top:1px solid var(--ink);padding:.6em 0 .8em}\n.mk-v{display:block;font:600 1.5rem/1.1 var(--mono);letter-spacing:-.03em}\n.mk-l{display:block;font-size:.8125rem;line-height:1.35;color:var(--ink-2);margin-top:.3em}\n@media (min-width:760px){.mini-kpis{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.swim-legend{display:flex;flex-wrap:wrap;gap:.4em 1.4em;margin:.9em 0 0;font-size:.8125rem;color:var(--ink-2)}\n.swk{display:inline-flex;align-items:center;gap:.4em;white-space:nowrap}\n.swk-denied{color:var(--cool-ink);font-weight:600}\n.swk-rejected{color:var(--cool-ink)}\n.swk-neutral{color:var(--ink-3)}\n.swk-success{color:var(--hot-ink);font-weight:600}\n.swk-keynote{color:var(--ink-3)}\n.swim-table-d,.pts-d{margin-top:1.2em;border-top:1px solid var(--rule)}\n.swim-table-d>summary,.pts-d>summary{list-style:none;display:inline-flex;align-items:center;gap:.5em;padding:.7em 0;cursor:pointer;font:700 .6875rem/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase}\n.swim-table-d>summary::-webkit-details-marker,.pts-d>summary::-webkit-details-marker{display:none}\n.swim-table{font-size:.875rem;min-width:560px}\n.swim-table td{padding-top:.5em;padding-bottom:.5em}\n.swim-table .t-lane{white-space:nowrap;color:var(--ink-2)}\n.swim-table .t-res{font-family:var(--mono);font-size:.8125rem;white-space:nowrap}\n.swr.is-key .t-what{font-weight:600}\n.swr.is-hot td,.swr:target td{background:var(--purple-tint)}\n.swr:target td:first-child,.swr.is-hot td:first-child{box-shadow:inset 3px 0 0 var(--purple)}\n.swr td:first-child{padding-left:.6em}\n.pts tr.is-hot td,.pts tr:target td{background:var(--purple-tint)}\n.t-ser{white-space:nowrap;color:var(--ink-3)}\n.t-range{font-family:var(--sans);white-space:normal}\n@media (max-width:759.98px){\n.swim-table{min-width:0}\n.swim-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n.swim-table,.swim-table tbody{display:block}\n.swim-table tr{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.15em .9em;padding:.6em 0 .7em .6em;border-bottom:1px solid var(--rule);align-items:baseline}\n.swim-table td{display:block;border:0;padding:0}\n.swr td:first-child{padding-left:0}\n.swim-table .t-what{grid-column:1/-1;grid-row:2}\n.swim-table .t-res{grid-column:3;grid-row:1;text-align:right}\n.swr.is-hot td,.swr:target td{background:none}\n.swr.is-hot,.swr:target{background:var(--purple-tint);box-shadow:inset 3px 0 0 var(--purple)}\n.swr:target td:first-child,.swr.is-hot td:first-child{box-shadow:none}\n}\n.fps{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(28px,4vw,44px)}\n.fp{border-top:1px solid var(--rule);padding-top:1.3em}\n.fp:first-child{border-top:0;padding-top:0}\n.fp-name{display:flex;align-items:baseline;gap:.7em;font:500 1.5rem/1.2 var(--serif);margin-bottom:.9em}\n.fp-n{font:700 .8125rem/1 var(--mono);color:var(--paper);background:var(--ink);border-radius:50%;width:1.9em;height:1.9em;display:inline-flex;align-items:center;justify-content:center;flex:none;transform:translateY(-.2em)}\n.fp-pair{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}\n.fp-saw,.fp-code{min-width:0}\n.fp-pair p{font-size:.9688rem;line-height:1.55;margin-bottom:.8em}\n.fp-pair .label{font-size:.75rem;line-height:1.3;margin-bottom:.6em}\n.fp-code{background:var(--paper-2);border:1px solid var(--rule);border-radius:10px;padding:1em 1.1em}\n.snippet{margin:0 0 .6em;padding:.8em 1em;background:var(--st-bg);color:#f4f1fc;border-radius:6px;overflow-x:auto;font-size:.8125rem;line-height:1.55;white-space:pre}\n.fp-pair .fp-file{font:400 .75rem/1.4 var(--mono);color:var(--ink-3);margin:0}\n.hunt{display:grid;gap:.2em 1.2em;margin:1.1em 0 0;padding-top:.9em;border-top:1px dashed var(--rule-2);font-weight:500;line-height:1.5}\n.hunt .label{color:var(--info-ink);margin:0;padding-top:.32em}\n@media (min-width:860px){\n.fp-pair{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);column-gap:clamp(28px,4vw,56px)}\n.fp-saw{padding-top:1em}\n.hunt{grid-template-columns:8.5em minmax(0,1fr)}\n}\n.beh td{width:50%}\n.beh{min-width:520px}\n.intent{margin-top:3.2rem;padding-top:.9rem;border-top:1px solid var(--ink)}\n.intent figcaption{position:relative;display:flex;flex-wrap:wrap;align-items:baseline;gap:.5em 1.2em;margin-bottom:1.2em}\n.intent .fig-title{font:500 1.5rem/1.2 var(--serif)}\n.intent-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;margin-top:1.8em}\n.intent-grid .prose p{font-size:.9688rem;line-height:1.58}\n.caveat{margin:0;padding:.85em 1em;background:var(--amber-tint);border:1px solid color-mix(in srgb,var(--amber) 40%,transparent);border-radius:8px;font-size:.9375rem;line-height:1.55;align-self:start}\n.caveat .label{color:var(--amber-ink)}\n.intent-fig{min-width:0}\n.intent-fig .fig-scroll{margin-top:0}\n@media (min-width:900px){.intent-grid{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);column-gap:clamp(32px,5vw,72px)}}\n.pts{min-width:520px}\n.est-list{display:grid;grid-template-columns:minmax(0,1fr);gap:0}\n.est{display:grid;grid-template-columns:minmax(0,1fr);gap:.25em 1.4em;padding:.85em 0;border-top:1px solid var(--rule)}\n.est:last-child{border-bottom:1px solid var(--rule)}\n.est-s{align-self:start;display:inline-flex;align-items:center;gap:.5em;font:700 .75rem/1.3 var(--sans);letter-spacing:.08em;text-transform:uppercase;padding-top:.25em;white-space:nowrap}\n.est-established .est-s{color:var(--ok-ink)} .est-observed .est-s{color:var(--info-ink)} .est-not_established .est-s{color:var(--nope-ink)}\n.est-t{max-width:72ch;line-height:1.55}\n@media (min-width:760px){.est{grid-template-columns:12.5em minmax(0,1fr)}}\n.cost{margin:1.6em 0 0;max-width:72ch;color:var(--ink-2)}\n.refs li{padding:.6em 0;border-top:1px solid var(--rule);font-size:.9688rem;line-height:1.4}\n.refs li:last-child{border-bottom:1px solid var(--rule)}\n.refs a{text-decoration:none;display:inline}\n.refs a:hover{text-decoration:underline}\n.refs .ic{margin-left:.45em;color:var(--ink-3);width:.85em;height:.85em}\n.ref-url{display:block;font:400 .75rem/1.4 var(--mono);color:var(--ink-3);overflow-wrap:anywhere;margin-top:.15em}\n.addrs{display:grid;gap:0 clamp(24px,3vw,40px);grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}\n.addr{border-top:1px solid var(--ink);padding:1em 0 1.6em;display:flex;flex-direction:column}\n.addr:target{box-shadow:inset 0 3px 0 var(--purple)}\n.addr-role{font:700 .6875rem/1.3 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--hot-ink);margin:0 0 .5em}\n.conf-low .addr-role{color:var(--ink-3)}\n.addr-ip{display:flex;flex-wrap:wrap;align-items:center;gap:.5em .7em;margin:0 0 .8em}\n.addr-ip code{font-size:1.375rem;font-weight:600;letter-spacing:-.03em;background:none;padding:0}\n.addr-dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.25em 1em;font-size:.875rem;line-height:1.45;margin-bottom:.8em}\n.addr-dl>div{display:contents}\n.addr-dl dt{color:var(--ink-3);font-size:.8125rem}\n.addr-dl time{font-family:var(--mono);font-size:.8125rem}\n.addr-detail{font-size:.9375rem;line-height:1.5;color:var(--ink-2);flex:1}\n.addr .jump{align-self:flex-start;font-size:.8125rem}\n.addrs-note{margin-top:0}\n.linkage-note{max-width:68ch;margin:0 0 1.3em;font-size:1.0625rem;line-height:1.55;color:var(--ink-2)}\n.linkage{min-width:620px}\n.lk-scale{display:flex;flex-wrap:wrap;align-items:center;gap:.4em 1.6em;margin-top:1em;font-size:.8125rem;color:var(--ink-3)}\n.lk-scale ul{display:flex;flex-wrap:wrap;gap:.3em 1.6em}\n.lk-scale li{display:inline-flex;align-items:center;white-space:nowrap;color:var(--ink-2)}\n.lk-scale .lk-word{font-weight:600}\n.lk-of{margin-left:.55em;font-family:var(--mono);font-size:.75rem;color:var(--ink-3)}\n.lk-link{font-family:var(--mono);font-size:.8125rem;font-weight:600;white-space:nowrap;width:1%}\n.lk-str{white-space:nowrap;width:1%}\n.lk-word{font-weight:600}\n.terms{margin:0 0 clamp(24px,3.4vw,40px);padding:1em clamp(16px,2.2vw,28px) 1.15em;background:var(--paper-2);border:1px solid var(--rule-2);\nborder-top:3px solid var(--ink);border-radius:0 0 12px 12px}\n.terms-h{font:700 .75rem/1.3 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--ink-2);margin-bottom:.9em}\n.terms-dl{display:grid;grid-template-columns:minmax(0,1fr)}\n.term{padding:.8em 0 .85em;border-top:1px solid var(--rule-2)}\n.term:last-child{padding-bottom:0}\n.term dt{font:650 1.0625rem/1.3 var(--sans);margin-bottom:.3em}\n.term dd{font-size:.9375rem;line-height:1.5;color:var(--ink-2);max-width:60ch}\n@media (min-width:860px){\n.terms-dl{grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}\n.term{padding:.1em clamp(16px,2vw,28px) .1em;border-top:0;border-left:1px solid var(--rule-2)}\n.term:first-child{padding-left:0;border-left:0}\n.term:last-child{padding-right:0}\n}\n.itally{display:flex;flex-wrap:wrap;gap:8px 10px;margin-bottom:clamp(20px,3vw,32px)}\n.itally a{display:inline-flex;align-items:center;gap:.5em;padding:.4em .85em;border:1px solid var(--rule-2);border-radius:999px;text-decoration:none;font-size:.875rem;font-weight:600}\n.itally a:hover{border-color:currentColor}\n.ist{display:inline-flex;align-items:center;gap:.5em}\n.ist-n{font-family:var(--mono)}\n.ist-obtained{color:var(--hot-ink)} .ist-read{color:var(--hot-ink)} .ist-partial{color:var(--amber-ink)} .ist-refused{color:var(--cool-ink)} .ist-untouched{color:var(--cool-ink)}\n.igroup{display:grid;grid-template-columns:minmax(0,1fr);gap:0 clamp(24px,4vw,56px);border-top:1px solid var(--ink);padding:1.1em 0 .6em}\n.igroup-h{display:flex;align-items:center;gap:.8em;align-self:start;font:700 .9375rem/1.2 var(--sans);letter-spacing:.06em;text-transform:uppercase;margin-bottom:.6em}\n.igroup-h .ic{width:1.15em;height:1.15em}\n.igroup-n{font:500 .8125rem/1 var(--mono);color:var(--ink-3)}\n.irow{padding:.9em 0 1em;border-top:1px solid var(--rule)}\n.irow:first-child{border-top:0;padding-top:0}\n.irow-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:.3em 1em;margin-bottom:.35em}\n.irow-t{font:600 1.0625rem/1.3 var(--sans)}\n.owner{font:600 .6875rem/1.3 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);border:1px solid var(--rule-2);border-radius:4px;padding:.15em .5em;white-space:nowrap}\n.owner-customers,.owner-mixed{color:var(--ink);border-color:var(--ink)}\n.irow-d{font-size:.9688rem;line-height:1.55;color:var(--ink-2);max-width:72ch;margin:0}\n@media (min-width:860px){.igroup{grid-template-columns:11em minmax(0,1fr)}.igroup-h{position:sticky;top:calc(var(--header-h) + 18px)}}\n.customers{margin-top:clamp(36px,5vw,64px);padding:clamp(22px,3.4vw,44px);background:var(--paper-2);border:1px solid var(--rule-2);border-radius:14px}\n.customers-h{font:500 clamp(1.6rem,2.6vw,2.1rem)/1.1 var(--serif);margin-bottom:.8em}\n.customers p{max-width:66ch;line-height:1.58}\n.cust-statement p:last-child{margin-bottom:0}\n.cust-items{margin:1.5em 0 1.4em}\n.cust-items li{display:grid;grid-template-columns:minmax(0,1fr);gap:.25em clamp(24px,3vw,48px);padding:.8em 0 .9em;border-top:1px solid var(--rule-2)}\n.cust-items li:last-child{border-bottom:1px solid var(--rule-2)}\n.cust-n{font:650 1.0625rem/1.3 var(--sans)}\n.customers .cust-w{font-size:.9688rem;line-height:1.5;color:var(--ink-2);max-width:68ch;margin:0}\n.cust-after p:last-child{margin-bottom:0}\n@media (min-width:860px){.cust-items li{grid-template-columns:minmax(0,17.5em) minmax(0,1fr)}}\n.selfcheck{margin-top:1.8em;padding:1.1em 1.2em 1.2em;background:var(--paper);border:1px solid var(--info);border-radius:10px}\n.selfcheck h4{font:700 .75rem/1.3 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--info-ink);margin-bottom:.5em}\n.selfcheck p{margin:0;max-width:78ch;font-size:.9688rem;line-height:1.55}\n.anchors{display:grid;grid-template-columns:minmax(0,1fr);border-top:1px solid var(--ink)}\n.anc{display:grid;grid-template-columns:8.3em minmax(0,1fr);gap:.1em 1em;padding:.8em 0;border-bottom:1px solid var(--rule)}\n.anc-when{grid-row:1/3;font:600 .8125rem/1.5 var(--mono)}\n.anc-when time{white-space:normal}\n.anc-label{font-weight:650;line-height:1.3}\n.anc-text{font-size:.875rem;line-height:1.45;color:var(--ink-2)}\n@media (min-width:1024px){\n.anchors{grid-template-columns:repeat(3,minmax(0,1fr));border-top:0;position:relative;row-gap:2em}\n.anc{display:block;border-bottom:0;border-top:1px solid var(--ink);padding:1.4em 1.4em 0 0;position:relative}\n.anc::before{content:\"\";position:absolute;left:0;top:-5px;width:9px;height:9px;border-radius:50%;background:var(--ink)}\n.anc-when{display:block;margin-bottom:.6em}\n.anc-label{display:block;margin-bottom:.35em}\n.anc-text{display:block}\n}\n@media (min-width:1280px){.anchors{grid-template-columns:repeat(6,minmax(0,1fr))}.anc{padding-right:1em}}\n.resp-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:0 clamp(32px,5vw,72px)}\n.rootcause p{max-width:60ch}\n.rc-status{padding:.9em 1.05em;border:1px solid var(--ok);background:var(--ok-tint);border-radius:8px}\n.rc-status .label{color:var(--ok-ink)}\n.actions li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.75em;padding:.6em 0;border-top:1px solid var(--rule);line-height:1.5;font-size:.9688rem}\n.actions li:first-child{border-top:0;padding-top:0}\n.actions .ic{color:var(--ok-ink);width:1.1em;height:1.1em;margin-top:.22em}\n@media (min-width:900px){.resp-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}}\n.changes{display:grid;gap:0 clamp(24px,3vw,40px);grid-template-columns:minmax(0,1fr)}\n@media (min-width:640px) and (max-width:1023.98px){.changes{grid-template-columns:repeat(2,minmax(0,1fr))}.chg:last-child:nth-child(odd){grid-column:1/-1}}\n@media (min-width:1024px){.changes{grid-template-columns:repeat(12,minmax(0,1fr))}.chg{grid-column:span var(--span,4)}}\n.chg{border-top:3px solid var(--purple);padding:1em 0 1.4em;counter-increment:chg}\n.chg h4{font:500 1.3125rem/1.2 var(--serif);margin-bottom:.5em}\n.chg p{font-size:.9375rem;line-height:1.55;color:var(--ink-2);margin:0;max-width:58ch}\n.quote{margin:clamp(48px,7vw,96px) 0 clamp(32px,5vw,56px);max-width:22em;font-size:clamp(1.9rem,4.6vw,3.6rem)}\n.quote blockquote p{font:500 1em/1.08 var(--serif);letter-spacing:-.02em;margin:0;text-wrap:balance}\n.quote blockquote p::before{content:\"\\201C\";position:absolute;margin-left:-.48em;color:var(--purple)}\n.quote blockquote p::after{content:\"\\201D\";color:var(--purple)}\n.quote figcaption{margin-top:1.4rem;font:500 .9375rem/1.4 var(--sans);color:var(--ink-2)}\n.quote figcaption::before{content:\"\";display:inline-block;width:28px;height:1px;background:var(--ink);vertical-align:.3em;margin-right:.7em}\n.proof{font:400 clamp(1.125rem,1.5vw,1.3rem)/1.55 var(--serif);max-width:60ch;margin:0;padding-top:1.4em;border-top:1px solid var(--ink)}\n.lesson-list{display:grid;gap:0 clamp(32px,5vw,72px);grid-template-columns:minmax(0,1fr)}\n.lesson{display:grid;grid-template-columns:2.6em minmax(0,1fr);gap:0 .6em;border-top:1px solid var(--ink);padding:1.1em 0 1.7em;break-inside:avoid}\n.lesson-n{font:600 .9375rem/1.9 var(--mono);color:var(--purple-ink)}\n.lesson h3{font:500 1.5rem/1.2 var(--serif);margin-bottom:.6em}\n.lesson p{font-size:.9688rem;line-height:1.55;margin:0 0 .9em;max-width:62ch}\n.lesson .label{margin-bottom:.25em}\n.lesson-do{font-weight:500}\n.lesson-do .label{color:var(--info-ink)}\n.lesson .jump{font-size:.8125rem}\n@media (min-width:900px){.lesson-list{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.lessons-foot{display:flex;flex-wrap:wrap;align-items:center;gap:.6em 1.2em;margin:1.6em 0 0;padding-top:1em;border-top:1px solid var(--ink);font:400 .75rem/1.4 var(--mono);color:var(--ink-3)}\n.logo-sm{height:18px;color:var(--logo)}\n.ioc-explain{display:grid;grid-template-columns:minmax(0,1fr);gap:18px 48px;margin-bottom:clamp(24px,3vw,36px)}\n.ioc-explain dl>div{display:grid;grid-template-columns:6.4em minmax(0,1fr);gap:0 1em;padding:.5em 0;border-top:1px solid var(--rule);font-size:.875rem;line-height:1.45}\n.ioc-explain .ex-h{border-top:1px solid var(--ink)}\n.ioc-explain .ex-h dt{font:700 .6875rem/1.9 var(--sans);letter-spacing:.1em;text-transform:uppercase}\n.ioc-explain .ex-h dd{color:var(--ink-3)}\n.ioc-explain dd{color:var(--ink-2)}\n@media (min-width:900px){.ioc-explain{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.use,.scope{display:inline-block;font:600 .75rem/1.3 var(--sans);white-space:nowrap}\n.use{padding:.12em .55em;border-radius:4px;border:1px solid var(--ink-3)}\n.use-match{background:var(--ink);color:var(--paper);border-color:var(--ink)}\n.use-correlate{border-style:solid}\n.use-context{border-style:dashed;color:var(--ink-3)}\n.scope{color:var(--ink-3)}\n.ioc-controls{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding:16px 0;border-top:1px solid var(--ink);border-bottom:1px solid var(--rule);position:relative}\n.ioc-search{display:flex;align-items:center;gap:.6em;border:1px solid var(--rule-2);border-radius:8px;padding:0 .8em;background:var(--paper);max-width:520px}\n.ioc-search:focus-within{border-color:var(--ink);box-shadow:0 0 0 2px var(--purple-tint-2)}\n.ioc-search .ic{color:var(--ink-3)}\n.ioc-search input{flex:1;min-width:0;border:0;background:none;color:inherit;font:400 1rem/1.2 var(--sans);padding:.7em 0;outline:none}\n.fgroup{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}\n.fgroup-l{font:700 .6875rem/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);width:4.6em}\n.fchip{display:inline-flex;align-items:center;gap:.5em;padding:.34em .75em;border:1px solid var(--rule-2);border-radius:999px;background:transparent;font:600 .8125rem/1.2 var(--sans)}\n.fchip:hover{border-color:var(--ink)}\n.fchip-n{font:500 .75rem/1 var(--mono);color:var(--ink-3)}\n.fchip[aria-pressed=\"true\"]{background:var(--ink);color:var(--paper);border-color:var(--ink)}\n.fchip[aria-pressed=\"true\"] .fchip-n{color:inherit;opacity:.8}\n.fchip[aria-pressed=\"true\"]::before{content:\"\";width:.45em;height:.8em;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(40deg) translateY(-1px);margin-right:.1em}\n.ioc-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;padding-top:4px}\n.ioc-count{margin:0;font:600 .9375rem/1.2 var(--mono)}\n.ioc-btns{display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}\n.ioc-table{font-size:.875rem}\n.ioc-table td{padding-top:.7em;padding-bottom:.7em}\n.ioc-v{display:inline;font-size:.8125rem;font-weight:600;background:none;padding:0;overflow-wrap:anywhere;word-break:break-word;margin-right:.6em}\n.c-val{min-width:13em;width:27%}\n.c-type{font-family:var(--mono);font-size:.75rem;color:var(--ink-3)}\n.c-seen{font-family:var(--mono);font-size:.75rem;white-space:nowrap}\n.c-seen time{display:block}\n.seen-sep{display:none}\n.c-role{width:22%;min-width:12em}\n.c-note{width:20%;min-width:11em;color:var(--ink-2)}\n.c-use .use{margin-bottom:.3em}\n.c-use .scope{display:block}\n.newtag{display:inline-block;font:700 .625rem/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--purple-ink);border:1px solid var(--purple);border-radius:3px;padding:.2em .4em;margin-right:.6em;vertical-align:.12em}\n.ioc-empty{padding:2em 0;color:var(--ink-3)}\n.ioc-table tr[hidden]{display:none}\n@media (max-width:899.98px){\n.ioc-scroll{overflow:visible}\n.ioc-table,.ioc-table tbody,.ioc-table tr,.ioc-table td{display:block;width:auto;min-width:0}\n.ioc-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n.ioc-table tr{border-top:1px solid var(--ink);padding:.9em 0 1em}\n.ioc-table td{border:0;padding:.2rem 0 .2rem 6.4rem;position:relative;min-height:1.6em}\n.ioc-table td::before{content:attr(data-l);position:absolute;left:0;top:.42rem;font:600 .6563rem/1.3 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);width:6rem}\n.ioc-table .c-val{padding-left:0;padding-bottom:.5em}\n.ioc-table .c-val::before{display:none}\n.ioc-v{font-size:.9375rem}\n.c-seen time{display:inline}\n.seen-sep{display:inline}\n.c-seen{white-space:normal}\n.c-use .scope{display:inline;margin-left:.7em}\n.ioc-btns{margin-left:0}\n}\n.limits{counter-reset:lim;display:grid;grid-template-columns:minmax(0,1fr);gap:0 clamp(32px,5vw,72px)}\n.limits li{counter-increment:lim;position:relative;padding:.9em 0 1em 2.6em;border-top:1px solid var(--rule);line-height:1.55;max-width:74ch}\n.limits li::before{content:counter(lim,decimal-leading-zero);position:absolute;left:0;top:1.05em;font:600 .8125rem/1.5 var(--mono);color:var(--nope-ink)}\n@media (min-width:900px){.limits{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.method-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:0 clamp(32px,5vw,72px)}\n.method-grid .prose p{font-size:.9688rem;line-height:1.58}\n@media (min-width:900px){.method-grid{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)}}\n.revlog{list-style:none;margin:0 0 2.6em;padding:0}\n.rev{padding:1em 0 1.15em;border-top:1px solid var(--rule)}\n.rev-h{margin:0;line-height:1.5}\n.rev-h b{font-weight:650}\n.rev-h span{margin-left:.6em;font:500 .8125rem/1.5 var(--mono);color:var(--ink-3)}\n.rev-s{margin:.25em 0 0;max-width:82ch;font-size:.9688rem;line-height:1.58;color:var(--ink-2)}\n.rev-items{display:grid;grid-template-columns:minmax(0,1fr);gap:1em clamp(32px,5vw,72px);margin:1em 0 0}\n.rev-item dt{font:600 .6875rem/1.5 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3)}\n.rev-item dd{display:grid;grid-template-columns:3.6em minmax(0,1fr);gap:0 .6em;margin:.3em 0 0;font-size:.9063rem;line-height:1.5}\n.rev-l{font:600 .75rem/1.9 var(--mono);color:var(--ink-3)}\n.rev-was{color:var(--ink-3)}\n.rev-now{color:var(--ink)}\n@media (min-width:900px){.rev-items{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.glossary{display:grid;grid-template-columns:minmax(0,1fr);gap:0 clamp(32px,5vw,72px)}\n.glossary>div{display:grid;grid-template-columns:minmax(0,1fr);gap:.15em 1.2em;padding:.75em 0;border-top:1px solid var(--rule);break-inside:avoid}\n.glossary dt{font-weight:650}\n.glossary dd{font-size:.9375rem;line-height:1.5;color:var(--ink-2)}\n@media (min-width:900px){.glossary{grid-template-columns:repeat(2,minmax(0,1fr))}.glossary>div{grid-template-columns:10.5em minmax(0,1fr)}}\n.site-footer{border-top:1px solid var(--ink);padding:clamp(36px,5vw,64px) 0 clamp(48px,6vw,80px);font-size:.875rem}\n.site-footer .wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}\n.foot-brand{display:flex;flex-wrap:wrap;align-items:center;gap:.8em 1.4em;color:var(--logo)}\n.foot-brand p{margin:0;font:500 1.1875rem/1.2 var(--serif);color:var(--ink)}\n.foot-dl{display:flex;flex-wrap:wrap;gap:1em 3em}\n.foot-dl dt{font:700 .6563rem/1.6 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3)}\n.foot-dl dd{font-family:var(--mono);font-size:.8125rem;display:flex;align-items:center;gap:.7em}\n.foot-dl code{background:none;padding:0;font-size:1em}\n.foot-note{margin:0;color:var(--ink-3);max-width:70ch}\n.help{border:1px solid var(--rule-2);border-radius:14px;padding:0;background:var(--paper);color:var(--ink);box-shadow:var(--shadow);max-width:min(520px,calc(100vw - 32px));width:100%}\n.help::backdrop{background:rgba(1,4,49,.55)}\n.help-in{padding:24px 26px 22px}\n.help h2{font:500 1.5rem/1.2 var(--serif);margin-bottom:.8em}\n.help-t{width:100%;border-collapse:collapse;font-size:.9375rem;margin-bottom:1em}\n.help-t th,.help-t td{text-align:left;padding:.42em 0;border-top:1px solid var(--rule);vertical-align:baseline}\n.help-t th{white-space:nowrap;padding-right:1.4em;font-weight:400;color:var(--ink-3);width:1%}\n.help-note{font-size:.8125rem;color:var(--ink-3)}\n@page{size:A4;margin:16mm 15mm 18mm;\n@bottom-left{content:\"Anatomy of an AI-driven attack · version 1.6 · TLP:CLEAR · public · share freely\";font:500 7.5pt/1.2 ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",Roboto,Arial,sans-serif;color:#555}\n@bottom-right{content:counter(page) \" / \" counter(pages);font:500 7.5pt/1.2 ui-monospace,Menlo,Consolas,monospace;color:#555}\n}\n@media print{\n:root,:root[data-theme=\"dark\"],:root:not([data-theme=\"light\"]){\n--paper:#fff;--paper-2:#f6f3ee;--paper-3:#efeae0;--ink:#000;--ink-2:#222;--ink-3:#4a4a4a;--rule:#cfc8b8;--rule-2:#a9a08c;\n--purple:#6a3c98;--purple-ink:#5b2f88;--purple-tint:#f4ecfb;--purple-tint-2:#dcc7ee;--hot:#d45202;--hot-ink:#a23d00;--hot-tint:#fcebdd;\n--cool:#5a6676;--cool-ink:#434e5d;--cool-tint:#e9ebee;--ok:#2a9d4c;--ok-ink:#1a6f33;--ok-tint:#e7f4ea;--amber:#b27e00;--amber-ink:#775300;--amber-tint:#f9f1d6;\n--nope:#9a4330;--nope-ink:#86341f;--nope-tint:#f6e3dc;--info:#2582d0;--info-ink:#17609f;--info-tint:#e6f0f9;--code-bg:#f5f2ec;--on-ic:#fff;\n--logo:#6a3c98;--st-bg:#010431;--header-h:0px;--strip-h:0px;--gutter:0px}\nhtml{font-size:10.2pt}\nbody{background:#fff;color:#000;overflow:visible;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n.site-header .bar,.skip,.stage,.js-only,.toast,.help,.kpi-hint,.story-keys,.tip,.aud-tabs,.copy,.ioc-controls,.itally,.fig-sub,\n.swim-table-d>summary,.pts-d>summary,.evidence>summary .ic,.refs .ic,.jump .ic{display:none!important}\n.site-header{position:static;border:0}\n.ribbon{height:13pt;font-size:6.5pt;margin-bottom:5mm}\n.wrap{max-width:none;padding:0}\n.sec{padding:9mm 0 0;border-top:0;break-before:page}\n.summary,.toc{break-before:auto}\nh1,h2,h3,h4,.kicker,.label,.sub,.step-head,.evidence>summary{break-after:avoid}\np,li,.step-stats,.detect,.ev-note{orphans:3;widows:3}\n.opening{padding:6mm 0 0}\n.opening h1{font-size:30pt;max-width:none}\n.hero{display:block}\n.standfirst{font-size:16pt;max-width:30em;margin-bottom:1.2em}\n.status,.ai-note{break-inside:avoid}\n.kpis{grid-template-columns:repeat(3,1fr);column-gap:8mm;margin-top:8mm;border-bottom:0}\n.kpi{break-inside:avoid;padding-bottom:3mm}\n.kpi-btn{display:block;padding:.7em 0 .3em;cursor:auto}\n.kpi-value{display:block;font-size:17pt}\n.kpi-label{display:block;margin-top:.4em}\n.kpi-how{position:static;visibility:visible;opacity:1;background:none;color:var(--ink-3);padding:0;box-shadow:none;font-size:7.6pt;line-height:1.4}\n.kpi-how-l{display:inline;font-size:6.6pt;margin-right:.6em;opacity:1}\n.summary{padding-top:8mm}\n.sum-grid{display:block}\n.lede{margin-top:.6em;max-width:none}\n.aud{margin-top:7mm}\n.aud-panels{grid-template-columns:repeat(3,1fr);gap:6mm}\n.js .aud-panel{display:flex!important;border-top:1px solid var(--ink)}\n.js .aud-panel h3{position:static;width:auto;height:auto;clip-path:none}\n.aud-panel li{font-size:8.8pt}\n.toc{padding:8mm 0 0;break-inside:avoid}\n.toc-grid{grid-template-columns:1.7fr 1fr;column-gap:10mm}\n.toc-ch a{grid-template-columns:5.6em 1fr auto}.toc-d{grid-column:3;margin:0}\n.story{border-top:0}\n.story-intro{padding:8mm 0 4mm;break-before:page}\n.story-intro .wrap{display:block}\n.key{grid-template-columns:1.5fr 1fr;margin-top:6mm}\n.js .story-grid,.story-grid{display:block}\n.js .opener,.opener{width:auto;margin:0;border:0;border-top:2pt solid #000;break-before:page;background:none}\n.chapter:first-child .opener{break-before:auto;border-top:2pt solid #000}\n.opener-in{display:block;padding:7mm 0 5mm;max-width:none}\n.opener-title{font-size:30pt;max-width:none}\n.opener-sum{max-width:44em}\n.takeaway{margin-top:6mm;max-width:36em;break-inside:avoid}\n.opener .figure{margin-top:7mm}\n.opener .race{break-inside:avoid}\n.figure figcaption,.mini-kpis,.fig-title{break-after:avoid}       \n.swim-legend{break-before:avoid}\n.js .steps,.steps{padding:4mm 0 0}\n.js .steps>li,.steps>li{max-width:none;margin:0 0 8mm}\n.step-attacker,.step-bitrise{margin-left:0;margin-right:0}\n.step-bitrise{border-radius:0;padding:.8em 4mm 1em}\n.step-head,.step-title{break-inside:avoid}\n.step-title{font-size:15pt}\n.step-body p{max-width:none;font-size:9.6pt}\n.step-time{flex:0 1 auto;order:1}\n.step-head .tplus{order:2}\n.detect,.step-stats,.step-marks{break-inside:avoid}\n.evidence{border-bottom:0}\n.evidence>summary{padding:.5em 0 .3em;cursor:auto}\n.evidence::details-content{content-visibility:visible!important;display:block!important;height:auto!important}\n.swim-table-d::details-content,.pts-d::details-content{content-visibility:visible!important;display:block!important;height:auto!important}\n.ev-pre{white-space:pre-wrap;overflow:visible;overflow-wrap:anywhere;word-break:break-word;font-size:6.9pt;line-height:1.5;padding:.6em .8em;border-color:var(--rule-2)}\n.snippet{white-space:pre-wrap;overflow:visible;overflow-wrap:anywhere;background:var(--code-bg);color:#000;border:1px solid var(--rule-2)}\n.fig-scroll{overflow:visible;break-inside:avoid}\n.fig-scroll svg{min-width:0}\n.table-scroll{overflow:visible}\n.tbl{font-size:8.2pt;min-width:0!important}\n.tbl tr{break-inside:avoid}\n.tbl thead{display:table-header-group}\n.swim-table{font-size:7.8pt}\n.swim-table,.swim-table tbody{display:table;width:100%}.swim-table tbody{display:table-row-group}.swim-table tr{display:table-row}.swim-table td{display:table-cell;border-bottom:1px solid var(--rule);padding:.45em .9em .45em 0}\n.swim-table thead{position:static;width:auto;height:auto;clip-path:none;display:table-header-group}\n.fp,.est,.addr,.irow,.lesson,.chg,.anc,.customers,.selfcheck,.rootcause,.limits li,.rev-item,.glossary>div,.figure.intent .intent-fig,.quote,.cust-items li{break-inside:avoid}\n.fp-pair{grid-template-columns:1fr 1.15fr;column-gap:8mm}\n.intent-grid{grid-template-columns:1.6fr 1fr;column-gap:8mm}\n.addrs{grid-template-columns:repeat(3,1fr);column-gap:6mm}\n.addr-ip code{font-size:12.5pt}\n.igroup{grid-template-columns:9em 1fr}\n.customers{background:var(--paper-2);padding:6mm}\n.cust-items li{grid-template-columns:15em 1fr;column-gap:8mm}\n.terms{break-inside:avoid;padding:4mm 5mm;margin-bottom:6mm}\n.terms-dl{grid-template-columns:repeat(var(--n,3),1fr)}\n.term{padding:0 5mm;border-top:0;border-left:1px solid var(--rule-2)}\n.term:first-child{padding-left:0;border-left:0}\n.term:last-child{padding-right:0}\n.linkage-sec{break-inside:avoid}\n.lede p{font-size:11.5pt}\n.anchors{grid-template-columns:repeat(3,1fr);border-top:0;row-gap:5mm}\n.anc{display:block;border-bottom:0;border-top:1px solid #000;padding:.8em .8em 0 0}\n.anc-when,.anc-label,.anc-text{display:block}\n.resp-grid{grid-template-columns:1fr 1.2fr;column-gap:8mm}\n.changes{grid-template-columns:repeat(12,1fr);column-gap:5mm}\n.chg,.chg:last-child:nth-child(odd){grid-column:span var(--span,4)}\n.quote{font-size:26pt;margin:10mm 0 6mm}\n.lesson-list{grid-template-columns:repeat(2,1fr);column-gap:8mm}\n.lesson h3{font-size:13pt}\n.lesson p{font-size:8.6pt}\n.ioc-explain{grid-template-columns:repeat(2,1fr);column-gap:8mm}\n.ioc-table,.ioc-table tbody{display:table;width:100%}\n.ioc-table tbody{display:table-row-group}\n.ioc-table tr{display:table-row!important}\n.ioc-table tr[hidden]{display:table-row!important}\n.ioc-table td,.ioc-table th{font-size:6.8pt;line-height:1.4;padding:.5em .8em .5em 0}\n.ioc-v{font-size:6.8pt}\n.c-val{width:26%}.c-role{width:20%}.c-note{width:20%}\n.c-seen,.c-type{font-size:6.3pt}\n.limits,.glossary,.method-grid{grid-template-columns:repeat(2,1fr);column-gap:8mm}\n.glossary>div{grid-template-columns:9em 1fr}\na{text-decoration:none}\n.ref-url{display:block;color:#000}\n.refs a[href^=\"http\"]::after{content:\"\"}\n.site-footer{break-inside:avoid;padding:8mm 0 0;margin-top:8mm}\n}\n/* language switch */.bar .lang{display:inline-flex;align-items:center;padding:0;overflow:hidden;border:1px solid var(--rule-2);border-radius:999px;background:none}.bar .lang button{appearance:none;border:0;background:none;color:var(--ink-3);font:600 .6875rem/1 var(--sans);letter-spacing:.04em;padding:.5em .7em;cursor:pointer;min-height:30px}.bar .lang button+button{border-left:1px solid var(--rule-2)}.bar .lang button:hover{color:var(--ink)}.bar .lang button[aria-pressed=\"true\"]{background:var(--ink);color:var(--paper)}.bar .lang button:focus-visible{outline:2px solid var(--focus);outline-offset:-2px}.i18n{display:inline}.brand .logo-img{width:auto;height:26px;max-width:132px;object-fit:contain;display:block}@media (max-width:1023.98px){.brand .logo-img{height:22px;max-width:104px}}@media (max-width:1023.98px){.bar>.lang{display:none}}";

const SPRITE = "<svg class=\"sprite\" width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\"><symbol id=\"i-arrow\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.8 8h10M9 4l4 4-4 4\"/></symbol><symbol id=\"i-attacker\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M3.2 2.4 13.6 8 3.2 13.6Z\"/></symbol><symbol id=\"i-check\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6.2\" fill=\"currentColor\"/><path fill=\"none\" stroke=\"var(--on-ic,#fff)\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.9 8.2l2.1 2.1 4-4.3\"/></symbol><symbol id=\"i-chev\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.8 3.4 10.4 8l-4.6 4.6\"/></symbol><symbol id=\"i-copy\" viewBox=\"0 0 16 16\"><rect x=\"5.4\" y=\"5.4\" width=\"8\" height=\"8.4\" rx=\"1.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" d=\"M10.4 2.6H4A1.4 1.4 0 0 0 2.6 4v6.6\"/></symbol><symbol id=\"i-diamond\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M8 1.6 14.4 8 8 14.4 1.6 8Z\"/></symbol><symbol id=\"i-dot\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"8\" cy=\"8\" r=\"2.2\" fill=\"currentColor\"/></symbol><symbol id=\"i-down\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8 2.4v8M4.6 7.2 8 10.6l3.4-3.4M3 13.4h10\"/></symbol><symbol id=\"i-expand\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.6 2.8h3.6v3.6M6.4 13.2H2.8V9.6M13 3 9.2 6.8M3 13l3.8-3.8\"/></symbol><symbol id=\"i-ext\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6.4 3.4H3.4v9.2h9.2V9.6M9.2 2.8h4v4M13 3 7.6 8.4\"/></symbol><symbol id=\"i-full\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6.2\" fill=\"currentColor\"/></symbol><symbol id=\"i-half\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path fill=\"currentColor\" d=\"M8 2.4a5.6 5.6 0 0 1 0 11.2Z\"/></symbol><symbol id=\"i-key\" viewBox=\"0 0 16 16\"><rect x=\"1.8\" y=\"3.6\" width=\"12.4\" height=\"8.8\" rx=\"1.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" d=\"M4.4 6.4h.2M7 6.4h.2M9.6 6.4h.2M11.6 6.4h.2M5 9.6h6\"/></symbol><symbol id=\"i-link\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" d=\"M6.9 9.1a2.9 2.9 0 0 0 4.1 0l2-2a2.9 2.9 0 0 0-4.1-4.1l-.7.7M9.1 6.9a2.9 2.9 0 0 0-4.1 0l-2 2a2.9 2.9 0 0 0 4.1 4.1l.7-.7\"/></symbol><symbol id=\"i-linked\" viewBox=\"0 0 16 16\"><circle cx=\"5.2\" cy=\"8\" r=\"3.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"10.8\" cy=\"8\" r=\"3.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/></symbol><symbol id=\"i-menu\" viewBox=\"0 0 16 16\"><path stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"M2.6 4.4h10.8M2.6 8h10.8M2.6 11.6h10.8\"/></symbol><symbol id=\"i-moon\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M13.6 9.9A5.9 5.9 0 0 1 6.1 2.4a5.9 5.9 0 1 0 7.5 7.5Z\"/></symbol><symbol id=\"i-note\" viewBox=\"0 0 16 16\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" d=\"M3.2 2.6h9.6v8.2H8.2L5.4 13.6v-2.8H3.2Z\"/><path stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" d=\"M5.6 5.6h4.8M5.6 8h3.2\"/></symbol><symbol id=\"i-pip\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"2.8\" fill=\"currentColor\"/></symbol><symbol id=\"i-query\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"2.2 2\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" d=\"M6.4 6.5c0-1 .7-1.6 1.6-1.6s1.6.6 1.6 1.5c0 1.2-1.6 1.2-1.6 2.6\"/><circle cx=\"8\" cy=\"11.1\" r=\".9\" fill=\"currentColor\"/></symbol><symbol id=\"i-ring\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/></symbol><symbol id=\"i-search\" viewBox=\"0 0 16 16\"><circle cx=\"7\" cy=\"7\" r=\"4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"m10.3 10.3 3.2 3.2\"/></symbol><symbol id=\"i-shield\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M8 1.3 13.4 3.3v4.5c0 3.3-2.3 5.6-5.4 6.9C4.9 13.4 2.6 11.1 2.6 7.8V3.3Z\"/></symbol><symbol id=\"i-shield-check\" viewBox=\"0 0 16 16\"><path fill=\"currentColor\" d=\"M8 1.3 13.4 3.3v4.5c0 3.3-2.3 5.6-5.4 6.9C4.9 13.4 2.6 11.1 2.6 7.8V3.3Z\"/><path fill=\"none\" stroke=\"var(--on-ic,#fff)\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.4 8.1l1.9 1.9 3.4-3.7\"/></symbol><symbol id=\"i-slash\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" d=\"M4.2 11.8l7.6-7.6\"/></symbol><symbol id=\"i-sq\" viewBox=\"0 0 16 16\"><rect x=\"3.2\" y=\"3.2\" width=\"9.6\" height=\"9.6\" fill=\"currentColor\"/></symbol><symbol id=\"i-sun\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"3\" fill=\"currentColor\"/><path stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" d=\"M8 1.4v1.8M8 12.8v1.8M1.4 8h1.8M12.8 8h1.8M3.3 3.3l1.3 1.3M11.4 11.4l1.3 1.3M3.3 12.7l1.3-1.3M11.4 4.6l1.3-1.3\"/></symbol><symbol id=\"i-x\" viewBox=\"0 0 16 16\"><path stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"M3.6 3.6l8.8 8.8M12.4 3.6l-8.8 8.8\"/></symbol></svg>";

const JS_INIT = "(function(){var d=document.documentElement;d.className=d.className.replace('no-js','js');try{var t=localStorage.getItem('ir-theme');if(t==='light'||t==='dark'){d.setAttribute('data-theme',t);}}catch(e){}})();";

const JS_MAIN = "(function(){\"use strict\";var IR={};\n/* 00-i18n.js */\ntry{(function(){\n// Language state, shared by every module. The label table lives here rather than in\n// 90-lang.js because 10-chrome and 50-iocs render labels during their own init.\nvar LABELS = {\n  en: {\n    evOpen: 'all open', evClosed: 'closed',\n    iocCount: function (n, m) { return n + ' of ' + m + ' indicators'; },\n    expandOpen: 'Close the attack-path map', expandClosed: 'Show the full attack-path map',\n    copied: 'values copied', copyBlocked: 'Copy is blocked here. Use the CSV download instead.'\n  },\n  zh: {\n    evOpen: '全部展开', evClosed: '已收起',\n    iocCount: function (n, m) { return m + ' 个指标中的 ' + n + ' 个'; },\n    expandOpen: '收起攻击路径图', expandClosed: '展开完整攻击路径图',\n    copied: '个值已复制', copyBlocked: '此处不允许复制，请使用 CSV 下载。'\n  }\n};\nvar lang = 'en';\ntry {\n  var q = /[?&]lang=([a-z]{2})/.exec(location.search);\n  if (q && LABELS[q[1]]) { lang = q[1]; }\n  else { var s = localStorage.getItem('ir-lang'); if (s && LABELS[s]) { lang = s; } }\n} catch (e) {}\nIR.lang = function () { return lang; };\nIR.setLang = function (next) { if (LABELS[next]) { lang = next; } };\nIR.T = function (key) {\n  var t = LABELS[lang];\n  return (t && Object.prototype.hasOwnProperty.call(t, key)) ? t[key] : LABELS.en[key];\n};\n})();}catch(e){console.error(\"00-i18n.js\",e);}\n/* 00-core.js */\ntry{(function(){\n// Shared helpers. Every string that comes from the ledger is written with textContent / createTextNode only.\nvar doc = document;\nIR.$ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };\nIR.$$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };\nIR.L = JSON.parse(doc.getElementById('ledger').textContent);\nIR.SVG = 'http://www.w3.org/2000/svg';\nIR.svg = function (name, attrs) {\n  var e = doc.createElementNS(IR.SVG, name);\n  for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) { e.setAttribute(k, attrs[k]); } }\n  return e;\n};\nIR.icon = function (name) {\n  var s = IR.svg('svg', { 'class': 'ic', width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' });\n  s.appendChild(IR.svg('use', { href: '#i-' + name }));\n  return s;\n};\n// The only inline markup: `code` and **bold** (same rules as rich() in build.py). Builds nodes; never parses HTML.\nIR.rich = function (node, text) {\n  while (node.firstChild) { node.removeChild(node.firstChild); }\n  String(text).split(/(`[^`\\n]+`)/).forEach(function (part) {\n    if (part.length > 2 && part.charAt(0) === '`' && part.charAt(part.length - 1) === '`') {\n      var c = doc.createElement('code');\n      c.textContent = part.slice(1, -1);\n      node.appendChild(c);\n      return;\n    }\n    part.split(/(\\*\\*.+?\\*\\*)/).forEach(function (p) {\n      if (p.length > 4 && p.slice(0, 2) === '**' && p.slice(-2) === '**') {\n        var b = doc.createElement('strong');\n        b.textContent = p.slice(2, -2);\n        node.appendChild(b);\n      } else if (p) {\n        node.appendChild(doc.createTextNode(p));\n      }\n    });\n  });\n};\nIR.reduced = function () {\n  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);\n};\nIR.pref = {\n  get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },\n  set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage blocked: the choice lasts for this visit */ } }\n};\nvar toastEl = doc.getElementById('toast'), toastTimer = 0;\nIR.toast = function (msg) {\n  if (!toastEl) { return; }\n  toastEl.textContent = msg;\n  toastEl.classList.add('is-on');\n  window.clearTimeout(toastTimer);\n  toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-on'); }, 1800);\n};\nIR.copy = function (text) {\n  function legacy() {\n    var ta = doc.createElement('textarea');\n    ta.value = text;\n    ta.setAttribute('readonly', '');\n    ta.style.position = 'fixed';\n    ta.style.top = '-1000px';\n    doc.body.appendChild(ta);\n    ta.select();\n    var ok = false;\n    try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }\n    doc.body.removeChild(ta);\n    return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'));\n  }\n  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {\n    return navigator.clipboard.writeText(text).catch(legacy);\n  }\n  return legacy();\n};\nIR.pad = function (n) { return (n < 10 ? '0' : '') + n; };\n// Offset of the sticky furniture at the top of the viewport (top bar + mobile stage strip). One layout read.\nIR.topOffset = function () {\n  var h = doc.getElementById('site-header'), st = doc.getElementById('stage'), off = h ? h.offsetHeight : 0;\n  if (st && window.matchMedia('(max-width: 1023.98px)').matches && !st.classList.contains('is-open')) { off += st.offsetHeight; }\n  return off;\n};\n})();}catch(e){console.error(\"00-core.js\",e);}\n/* 10-chrome.js */\ntry{(function(){\n// Top bar, theme, evidence toggle, menu, KPI derivations, audience tabs, copy buttons, help dialog.\nvar $ = IR.$, $$ = IR.$$, root = document.documentElement;\n\n// ---- theme -----------------------------------------------------------------------------------------------------\nfunction systemDark() { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }\nfunction currentTheme() {\n  var t = root.getAttribute('data-theme');\n  return t === 'dark' || t === 'light' ? t : (systemDark() ? 'dark' : 'light');\n}\nfunction labelTheme() {\n  $$('.js-theme-toggle').forEach(function (b) {\n    b.setAttribute('aria-label', currentTheme() === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme');\n  });\n}\n$$('.js-theme-toggle').forEach(function (b) {\n  b.addEventListener('click', function () {\n    var next = currentTheme() === 'dark' ? 'light' : 'dark';\n    root.setAttribute('data-theme', next);\n    IR.pref.set('ir-theme', next);\n    labelTheme();\n  });\n});\nlabelTheme();\n\n// ---- evidence: closed / open all -------------------------------------------------------------------------------\nvar evOpen = false;\nfunction setEvidence(open) {\n  var anchor = (IR.stage && IR.stage.currentEl && IR.stage.currentEl()) || null;\n  var y0 = anchor ? anchor.getBoundingClientRect().top : 0;\n  $$('details.evidence').forEach(function (d) { d.open = open; });\n  evOpen = open;\n  $$('.js-ev-toggle').forEach(function (b) {\n    b.setAttribute('aria-pressed', open ? 'true' : 'false');\n    $('.js-ev-state', b).textContent = open ? IR.T('evOpen') : IR.T('evClosed');\n  });\n  if (anchor) { window.scrollBy(0, anchor.getBoundingClientRect().top - y0); }\n}\n$$('.js-ev-toggle').forEach(function (b) { b.addEventListener('click', function () { setEvidence(!evOpen); }); });\nIR.setEvidence = setEvidence;\nIR.evidenceOpen = function () { return evOpen; };\n\n// ---- contents menu -----------------------------------------------------------------------------------------------\nvar menu = $('#menu');\nif (menu) {\n  menu.addEventListener('click', function (e) {\n    if (e.target.closest && e.target.closest('.menu-list a, .js-help')) { menu.open = false; }\n  });\n  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) { menu.open = false; } });\n  document.addEventListener('keydown', function (e) {\n    if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); }\n  });\n}\n\n// ---- which section is the reader in? (marks the quick links and the menu; IntersectionObserver, no scroll handler) ----\n// A section is current while it crosses a line 40% down the viewport. Percent margins follow the viewport on resize.\nvar navLinks = $$('.bar-links a, .menu-list a'), navSecs = [], navOn = {};\nnavLinks.forEach(function (a) {\n  var el = document.getElementById(a.getAttribute('href').slice(1));\n  if (el && el.parentNode && el.parentNode.id === 'main' && navSecs.indexOf(el) === -1) { navSecs.push(el); }\n});\nfunction markSection() {\n  navLinks.forEach(function (a) {\n    var on = !!navOn[a.getAttribute('href').slice(1)];\n    a.classList.toggle('is-current', on);\n    if (on) { a.setAttribute('aria-current', 'location'); } else { a.removeAttribute('aria-current'); }\n  });\n}\nif (navSecs.length && window.IntersectionObserver) {\n  var navIO = new IntersectionObserver(function (entries) {\n    entries.forEach(function (e) { navOn[e.target.id] = e.isIntersecting; });\n    markSection();\n  }, { rootMargin: '-40% 0px -60% 0px', threshold: 0 });\n  navSecs.forEach(function (el) { navIO.observe(el); });\n}\n\n// ---- KPI \"how we counted\" ---------------------------------------------------------------------------------------\nvar kpis = $$('.kpi');\nkpis.forEach(function (k) {\n  var btn = $('.kpi-btn', k);\n  btn.setAttribute('aria-expanded', 'false');\n  btn.addEventListener('click', function () {\n    var open = !k.classList.contains('is-open');\n    kpis.forEach(function (o) { o.classList.remove('is-open'); $('.kpi-btn', o).setAttribute('aria-expanded', 'false'); });\n    if (open) { k.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); } else { btn.blur(); }\n  });\n});\n\n// ---- audience tabs (narrow screens only; three columns otherwise) -----------------------------------------------\nvar tabs = $$('.aud-tab'), panels = $$('.aud-panel'), narrow = window.matchMedia('(max-width: 899.98px)');\nfunction selectTab(i, focus) {\n  tabs.forEach(function (t, j) {\n    t.setAttribute('aria-selected', j === i ? 'true' : 'false');\n    t.tabIndex = j === i ? 0 : -1;\n    panels[j].classList.toggle('is-on', j === i);\n  });\n  if (focus) { tabs[i].focus(); }\n}\nfunction tabRoles() {\n  panels.forEach(function (p) {\n    if (narrow.matches) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', p.id + '-tab'); }\n    else { p.removeAttribute('role'); p.setAttribute('aria-labelledby', p.id + '-h'); }\n  });\n}\ntabs.forEach(function (t, i) {\n  t.addEventListener('click', function () { selectTab(i, false); });\n  t.addEventListener('keydown', function (e) {\n    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {\n      e.preventDefault();\n      selectTab((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length, true);\n    }\n  });\n});\nif (tabs.length) {\n  tabRoles();\n  if (narrow.addEventListener) { narrow.addEventListener('change', tabRoles); }\n}\n\n// ---- copy buttons ------------------------------------------------------------------------------------------------\ndocument.addEventListener('click', function (e) {\n  var b = e.target.closest ? e.target.closest('.copy') : null;\n  if (!b) { return; }\n  var text = b.hasAttribute('data-hash')\n    ? String(window.location.href).split('#')[0] + b.getAttribute('data-hash')\n    : b.getAttribute('data-copy');\n  IR.copy(text).then(function () {\n    b.classList.add('is-done');\n    IR.toast(b.hasAttribute('data-hash') ? 'Link copied' : 'Copied');\n    window.setTimeout(function () { b.classList.remove('is-done'); }, 1400);\n  }, function () { IR.toast('Copy is blocked here. Select the text instead.'); });\n});\n\n// ---- keyboard-shortcut dialog -------------------------------------------------------------------------------------\nvar help = $('#help');\nIR.help = function (open) {\n  if (!help) { return; }\n  if (open === false || (open === undefined && help.open)) {\n    if (help.close) { help.close(); } else { help.removeAttribute('open'); }\n  } else if (!help.open) {\n    if (help.showModal) { help.showModal(); } else { help.setAttribute('open', ''); }\n  }\n};\n$$('.js-help').forEach(function (b) { b.addEventListener('click', function () { IR.help(true); }); });\n$$('.js-help-close').forEach(function (b) { b.addEventListener('click', function () { IR.help(false); }); });\nif (help) { help.addEventListener('click', function (e) { if (e.target === help) { IR.help(false); } }); }\n\n// ---- print: open every drawer, restore afterwards (CSS also forces them open where ::details-content exists) -----\nvar reopened = [];\nwindow.addEventListener('beforeprint', function () {\n  reopened = $$('details:not([open])').filter(function (d) { return !d.classList.contains('menu'); });\n  reopened.forEach(function (d) { d.open = true; });\n});\nwindow.addEventListener('afterprint', function () {\n  reopened.forEach(function (d) { d.open = false; });\n  reopened = [];\n});\n})();}catch(e){console.error(\"10-chrome.js\",e);}\n/* 20-stage.js */\ntry{(function(){\n// The scroll-driven stage: clock, attack-path map, calendar strip, caption.\n// Everything is derived from ledger.steps[].map; no step id is special-cased. State is a pure function of the\n// current position, so scrolling up rewinds exactly.\nvar $ = IR.$, $$ = IR.$$, L = IR.L;\nvar stage = $('#stage');\nif (!stage) { return; }\nvar steps = L.steps, chapters = L.chapters, N = steps.length;\nvar MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];\nvar anchorMs = Date.parse(L.meta.tplus_anchor), win0 = Date.parse(L.meta.window.start), win1 = Date.parse(L.meta.window.end);\nvar chIdx = {}, chById = {};\nchapters.forEach(function (c, i) { chIdx[c.id] = i; chById[c.id] = c; });\nvar groupOf = {};\nL.map_nodes.forEach(function (n) { groupOf[n.id] = n.group; });\nvar ATT = L.map_groups[0].id;                       // first column: attacker infrastructure\nvar SEEN = 1, REACHED = 2, PARTIAL = 4, DENIED = 8, ACTED = 16;\nvar RANK = { ok: 3, partial: 2, denied: 1 };\n\n// ---- cumulative node state after each step ------------------------------------------------------------------------\nvar cum = [];\n(function () {\n  var st = {};\n  steps.forEach(function (s) {\n    s.map.forEach(function (m) {\n      var p = m.path;\n      p.forEach(function (id, i) {\n        var f = st[id] || 0, last = i === p.length - 1;\n        if (m.result === 'defense') { f |= ACTED; }\n        else {\n          if (groupOf[id] === ATT) { f |= SEEN; }\n          if (m.result === 'ok') { f |= REACHED; }\n          else if (m.result === 'partial') { f |= last ? PARTIAL : REACHED; }\n          else if (m.result === 'denied' && last) { f |= DENIED; }\n        }\n        st[id] = f;\n      });\n    });\n    var snap = {};\n    for (var k in st) { snap[k] = st[k]; }\n    cum.push(snap);\n  });\n})();\nfunction nodeClass(id, f) {\n  if (groupOf[id] === ATT) { return (f & SEEN) ? ' is-seen' : ' is-dim'; }\n  var c = (f & REACHED) ? ' is-reached' : (f & PARTIAL) ? ' is-partial' : (f & DENIED) ? ' is-refused' : '';\n  return c + ((f & ACTED) ? ' is-acted' : '');\n}\n\n// ---- every hop ever used, with the steps that used it --------------------------------------------------------------\nvar edgeList = [], edgeBy = {};\nsteps.forEach(function (s, k) {\n  s.map.forEach(function (m) {\n    for (var i = 0; i < m.path.length - 1; i++) {\n      var key = m.path[i] + '>' + m.path[i + 1];\n      var cls = m.result === 'defense' ? 'defense' : (i === m.path.length - 2 ? m.result : 'ok');\n      if (!edgeBy[key]) { edgeBy[key] = { a: m.path[i], b: m.path[i + 1], uses: [] }; edgeList.push(edgeBy[key]); }\n      edgeBy[key].uses.push({ k: k, ch: s.chapter, cls: cls });\n    }\n  });\n});\nfunction edgeState(edge, k, chapter) {\n  var all = null, trail = null;\n  edge.uses.forEach(function (u) {\n    if (u.k > k) { return; }\n    if (u.cls === 'defense') { if (!all) { all = 'defense'; } if (u.ch === chapter && !trail) { trail = 'defense'; } return; }\n    if (!all || all === 'defense' || RANK[u.cls] > RANK[all]) { all = u.cls; }\n    if (u.ch === chapter && (!trail || trail === 'defense' || RANK[u.cls] > RANK[trail])) { trail = u.cls; }\n  });\n  return trail ? { cls: trail, trail: true } : (all ? { cls: all, trail: false } : null);\n}\n\n// ---- a map view (the full map and the mobile miniature share this) -------------------------------------------------\nfunction r1(n) { return Math.round(n * 10) / 10; }\nfunction MapView(svg, mini) {\n  var self = this;\n  this.mini = mini;\n  this.nodes = {};\n  $$('.mn', svg).forEach(function (g) {\n    self.nodes[g.getAttribute('data-node')] = {\n      el: g, base: g.getAttribute('class'), last: '',\n      x: +g.getAttribute('data-x'), y: +g.getAttribute('data-y'), w: +g.getAttribute('data-w'), h: +g.getAttribute('data-h'),\n      col: +g.getAttribute('data-col')\n    };\n  });\n  this.gHist = $(mini ? null : '#map-hist', svg);\n  this.gRoute = $(mini ? '#mini-route' : '#map-route', svg);\n  this.gEnds = $(mini ? '#mini-ends' : '#map-ends', svg);\n  this.hist = [];\n  if (this.gHist) {\n    edgeList.forEach(function (e) {\n      var A = self.nodes[e.a], B = self.nodes[e.b];\n      if (!A || !B) { return; }\n      var g = self.geom(A, B, 0), gd = self.geom(A, B, 6);\n      var p = IR.svg('path', { d: g.d, 'class': 'hx' });\n      var bar = IR.svg('path', { d: 'M' + r1(gd.ex) + ' ' + r1(gd.ey - 5) + 'V' + r1(gd.ey + 5), 'class': 'hx-bar' });\n      self.gHist.appendChild(p);\n      self.gHist.appendChild(bar);\n      self.hist.push({ e: e, p: p, bar: bar, last: '' });\n    });\n  }\n}\nMapView.prototype.geom = function (A, B, pull) {\n  var sy = A.y + A.h / 2, ey = B.y + B.h / 2, sx, ex, dir, d;\n  if (B.col > A.col) { sx = A.x + A.w; ex = B.x - pull; dir = 1; }\n  else if (B.col < A.col) { sx = A.x; ex = B.x + B.w + pull; dir = -1; }\n  else { sx = A.x + A.w; ex = B.x + B.w + pull; dir = -1; }\n  if (this.mini) {\n    if (B.col === A.col) { ex = B.x; ey = B.y + (B.y > A.y ? -pull : pull); }\n    d = 'M' + r1(sx) + ' ' + r1(sy) + 'L' + r1(ex) + ' ' + r1(ey);\n  } else if (B.col === A.col) {\n    var bow = 26 + Math.abs(ey - sy) * 0.1;\n    d = 'M' + r1(sx) + ' ' + r1(sy) + 'C' + r1(sx + bow) + ' ' + r1(sy) + ' ' + r1(ex + bow) + ' ' + r1(ey) + ' ' + r1(ex) + ' ' + r1(ey);\n  } else {\n    var dx = Math.max(14, Math.abs(ex - sx) * 0.5);\n    d = 'M' + r1(sx) + ' ' + r1(sy) + 'C' + r1(sx + dir * dx) + ' ' + r1(sy) + ' ' + r1(ex - dir * dx) + ' ' + r1(ey) + ' ' + r1(ex) + ' ' + r1(ey);\n  }\n  return { d: d, ex: ex, ey: ey, dir: dir };\n};\nMapView.prototype.endMark = function (res, g, pull, i) {\n  var x = g.ex, y = g.ey, d = g.dir, el;\n  if (this.mini) {\n    if (res === 'denied') { el = IR.svg('path', { d: 'M' + r1(x) + ' ' + r1(y - 3.6) + 'V' + r1(y + 3.6), 'class': 'end end-bar is-fade' }); }\n    else { return null; }\n  } else if (res === 'denied') {\n    el = IR.svg('g', { 'class': 'end is-fade' });\n    el.appendChild(IR.svg('path', { d: 'M' + r1(x) + ' ' + r1(y - 8.5) + 'V' + r1(y + 8.5), 'class': 'end-bar' }));\n    var bx = x - d * 9;                       // a small \"x\" on the route, just before the bar: bounced\n    el.appendChild(IR.svg('path', { d: 'M' + r1(bx - 3) + ' ' + r1(y - 3) + 'l6 6M' + r1(bx - 3) + ' ' + r1(y + 3) + 'l6 -6', 'class': 'end-x' }));\n  } else {\n    var tip = x + d * pull, back = x - d * 2.5;\n    el = IR.svg('path', { d: 'M' + r1(tip) + ' ' + r1(y) + 'L' + r1(back) + ' ' + r1(y - 5.2) + 'L' + r1(back) + ' ' + r1(y + 5.2) + 'Z',\n      'class': 'end is-fade ' + (res === 'partial' ? 'end-open' : 'end-arrow') });\n  }\n  el.style.setProperty('--i', i);\n  return el;\n};\nMapView.prototype.render = function (k, step, chapter) {\n  var self = this, st = k >= 0 ? cum[k] : {}, on = {}, end = {}, i = 0, id;\n  while (this.gRoute.firstChild) { this.gRoute.removeChild(this.gRoute.firstChild); }\n  while (this.gEnds.firstChild) { this.gEnds.removeChild(this.gEnds.firstChild); }\n  if (step) {\n    step.map.forEach(function (m) {\n      var p = m.path, def = m.result === 'defense';\n      p.forEach(function (n, j) {\n        on[n] = 1;\n        if (def) { end[n] = 'defense'; } else if (j === p.length - 1 && end[n] !== 'defense') { end[n] = m.result; }\n      });\n      for (var h = 0; h < p.length - 1; h++) {\n        var A = self.nodes[p[h]], B = self.nodes[p[h + 1]];\n        if (!A || !B) { continue; }\n        var last = h === p.length - 2, res = def ? 'defense' : (last ? m.result : 'ok');\n        var pull = self.mini ? (last && res === 'denied' ? 5 : 0) : (!last || def ? 0 : (res === 'denied' ? 10 : 8));\n        var g = self.geom(A, B, pull);\n        var attrs = { d: g.d, 'class': 'rt r-' + res + (res === 'partial' ? ' is-fade' : ' is-draw') };\n        if (res !== 'partial') { attrs.pathLength = 1; }\n        var path = IR.svg('path', attrs);\n        path.style.setProperty('--i', i);\n        self.gRoute.appendChild(path);\n        i++;\n        if (last && !def) {\n          var mark = self.endMark(res, g, pull, i);\n          if (mark) { self.gEnds.appendChild(mark); }\n        }\n      }\n    });\n  }\n  for (id in this.nodes) {\n    var n = this.nodes[id];\n    var cls = n.base + nodeClass(id, st[id] || 0) + (on[id] ? ' is-on' : '') + (end[id] ? ' is-end-' + end[id] : '');\n    if (cls !== n.last) { n.el.setAttribute('class', cls); n.last = cls; }\n  }\n  this.hist.forEach(function (hx) {\n    var s = k >= 0 ? edgeState(hx.e, k, chapter) : null;\n    var cls = s ? ' r-' + s.cls + (s.trail ? ' is-trail' : ' is-old') : '';\n    if (cls !== hx.last) {\n      hx.p.setAttribute('class', 'hx' + cls);\n      hx.bar.setAttribute('class', 'hx-bar' + (s && s.cls === 'denied' ? (s.trail ? ' is-trail' : ' is-old') : ''));\n      hx.last = cls;\n    }\n  });\n};\n\nvar views = [new MapView($('#map', stage), false), new MapView($('#mini', stage), true)];\n\n// ---- clock ------------------------------------------------------------------------------------------------------------\nfunction fmtDay(ms) { var d = new Date(ms); return MON[d.getUTCMonth()] + ' ' + d.getUTCDate(); }\nfunction fmtClock(ms, precision) {\n  var d = new Date(ms), hm = IR.pad(d.getUTCHours()) + ':' + IR.pad(d.getUTCMinutes());\n  if (precision === 'day') { return '––:––'; }\n  return precision === 'second' ? hm + ':' + IR.pad(d.getUTCSeconds()) : hm;\n}\nfunction tplusText(ms, precision) {            // mirrors tplus() in build.py\n  var d = (ms - anchorMs) / 1000, sign = d >= 0 ? '+' : '−';\n  d = Math.abs(d);\n  if (precision === 'second') {\n    d = Math.floor(d);\n    return 'T' + sign + IR.pad(Math.floor(d / 3600)) + ':' + IR.pad(Math.floor(d % 3600 / 60)) + ':' + IR.pad(d % 60);\n  }\n  if (precision === 'minute') {\n    var m = Math.floor(d / 60 + 0.5);\n    return 'T' + sign + IR.pad(Math.floor(m / 60)) + ':' + IR.pad(m % 60);\n  }\n  return 'T' + sign + Math.floor(d / 3600 + 0.5) + ' h';\n}\nvar elDate = $('#st-date'), elTime = $('#st-time'), elUntil = $('#st-until'), elTplus = $('#st-tplus'), elTplusV = $('#st-tplus-v'),\n  elActor = $('#st-actor'), elN = $('#st-n'), elCh = $('#st-ch'), elTitle = $('#st-title'), elOut = $('#st-out');\n// The clock ticks over (a short tween) only between two steps of the same chapter that are less than two hours\n// apart. Every other change (a deep link, a chapter jump, a fast scroll, a chapter opener) sets the new value at once,\n// so the clock never shows a time or a T+ that belongs to neither step.\nvar shown = null, raf = 0, NEAR_MS = 2 * 3600 * 1000;       // shown: {ms, ch} of the step on the clock, or null\nfunction paintClock(ms, precision, tplus) {\n  elDate.textContent = fmtDay(ms);\n  elTime.textContent = fmtClock(ms, precision);\n  if (tplus) { elTplusV.textContent = tplusText(ms, precision); }\n}\nfunction setClock(ms, precision, tplus, chapter) {\n  window.cancelAnimationFrame(raf);\n  var from = shown;\n  shown = { ms: ms, ch: chapter };\n  elTplus.hidden = !tplus;\n  var near = !!from && from.ch === chapter && from.ms !== ms && Math.abs(ms - from.ms) < NEAR_MS;\n  if (!near || IR.reduced() || !window.requestAnimationFrame) { paintClock(ms, precision, tplus); return; }\n  var t0 = 0, DUR = 240;\n  function tick(now) {\n    if (!t0) { t0 = now; }\n    var u = Math.min(1, (now - t0) / DUR), e = 1 - Math.pow(1 - u, 3);\n    if (u < 1) { paintClock(from.ms + (ms - from.ms) * e, precision, tplus); raf = window.requestAnimationFrame(tick); }\n    else { paintClock(ms, precision, tplus); }\n  }\n  raf = window.requestAnimationFrame(tick);\n}\n// A chapter opener has no single moment: the clock shows the chapter's own date label.\nfunction setClockLabel(kicker, label) {\n  window.cancelAnimationFrame(raf);\n  shown = null;\n  elTplus.hidden = true;\n  elDate.textContent = kicker;\n  elTime.textContent = label;\n}\n\n// ---- calendar strip ---------------------------------------------------------------------------------------------------\nvar cal = $('#cal', stage), calX0 = +cal.getAttribute('data-x0'), calXW = +cal.getAttribute('data-xw');\nvar calMarker = $('#cal-marker', cal), calSpan = $('#cal-span', cal), calCh = $('#cal-ch', cal), calBands = $$('.cal-band', cal);\nfunction calX(ms) { return calX0 + Math.min(1, Math.max(0, (ms - win0) / (win1 - win0))) * calXW; }\nfunction setCalendar(ms, endMs, chapter) {\n  var x = calX(ms);\n  calMarker.style.transform = 'translate(' + r1(x) + 'px,0)';\n  calSpan.setAttribute('width', endMs ? r1(Math.max(0, calX(endMs) - x)) : 0);\n  var c = chById[chapter], bx = x;\n  calBands.forEach(function (b) {\n    var cur = b.getAttribute('data-ch') === chapter;\n    if (cur) { bx = +b.getAttribute('x'); }\n    if (cur !== b.classList.contains('is-current')) { b.setAttribute('class', 'cal-band' + (cur ? ' is-current' : '')); }\n  });\n  calCh.textContent = c ? c.kicker : '';\n  var room = c ? c.kicker.length * 6.8 + 10 : 0, right = x + room <= calX0 + calXW;\n  calCh.setAttribute('x', r1(right ? x + 8 : x - 8));\n  calCh.setAttribute('text-anchor', right ? 'start' : 'end');\n}\n\n// ---- the one entry point: show a position -------------------------------------------------------------------------------\nvar outLabel = {};\nvar OUT_ICON = { succeeded: 'full', partial: 'half', denied: 'slash', observed: 'dot', unknown: 'query', action: 'shield' };\nvar ACTOR = (L.meta && L.meta.actors) || { attacker: 'Attacker', bitrise: 'Bitrise' };\nvar cur = { k: -1, type: '', ch: '' }, firstOf = {}, spanOf = {}, segs = $$('#rail .seg'), cards = {};\nsteps.forEach(function (s, k) {\n  if (firstOf[s.chapter] === undefined) { firstOf[s.chapter] = k; }\n  var a = Date.parse(s.start), b = s.end ? Date.parse(s.end) : a, sp = spanOf[s.chapter];\n  if (!sp) { spanOf[s.chapter] = { a: a, b: b }; } else { sp.a = Math.min(sp.a, a); sp.b = Math.max(sp.b, b); }\n});\n$$('.step').forEach(function (el) { cards[el.getAttribute('data-step')] = el; });\n\nfunction setRail(k, chapter, phase) {\n  segs.forEach(function (seg) {\n    var id = seg.getAttribute('data-ch'), c = chById[id], n = c.step_ids.length, done = 0;\n    if (phase === 'after') { done = n; }\n    else if (phase !== 'before' && n) { done = Math.min(n, Math.max(0, k - firstOf[id] + 1)); }\n    seg.style.setProperty('--p', n ? done / n : 0);\n    seg.classList.toggle('is-current', phase === 'in' && id === chapter);\n    if (phase === 'in' && id === chapter) { seg.setAttribute('aria-current', 'true'); } else { seg.removeAttribute('aria-current'); }\n  });\n}\n\nfunction show(pos, force) {\n  // pos: {type:'step', k} or {type:'chapter', ch}; force repaints the same position (a language swap)\n  var step = null, k, chapter, c;\n  if (pos.type === 'step') { k = pos.k; step = steps[k]; chapter = step.chapter; }\n  else { chapter = pos.ch; k = (firstOf[chapter] === undefined ? N : firstOf[chapter]) - 1; }\n  if (!force && cur.type === pos.type && cur.k === k && cur.ch === chapter) { return; }\n  var prevEl = cur.type === 'step' ? cards[steps[cur.k].id] : null;\n  if (prevEl) { prevEl.classList.remove('is-current'); }\n  cur = { k: k, type: pos.type, ch: chapter };\n  c = chById[chapter];\n  var tplus = c.clock === 'tplus';\n  views.forEach(function (v) { v.render(k, step, chapter); });\n  stage.classList.toggle('is-opener', !step);\n  if (step) {\n    var ms = Date.parse(step.start), endMs = step.end ? Date.parse(step.end) : 0;\n    setClock(ms, step.precision, tplus, chapter);\n    var until = '';\n    if (endMs) {\n      var sameDay = fmtDay(ms) === fmtDay(endMs), ed = new Date(endMs);\n      until = '→ ' + (sameDay ? '' : fmtDay(endMs) + ' · ') + fmtClock(endMs, ed.getUTCSeconds() || step.precision === 'second' ? 'second' : 'minute');\n    }\n    if (step.precision === 'hour' || step.precision === 'day') { until += (until ? ' · ' : '') + 'to the ' + step.precision; }\n    elUntil.textContent = until;\n    elActor.textContent = ACTOR[step.actor] || '';\n    elActor.className = 'st-actor is-' + step.actor;\n    stage.classList.toggle('is-bitrise', step.actor === 'bitrise');\n    setCalendar(ms, endMs, chapter);\n    elN.textContent = IR.pad(step.num) + ' / ' + steps[N - 1].num;   // num is the printed number (35A); n is the position\n    elCh.textContent = c.kicker;\n    IR.rich(elTitle, step.title);\n    while (elOut.firstChild) { elOut.removeChild(elOut.firstChild); }\n    var chip = document.createElement('span');\n    chip.className = 'chip out out-' + step.outcome;\n    chip.appendChild(IR.icon(OUT_ICON[step.outcome] || 'ring'));\n    var lab = document.createElement('span');\n    IR.rich(lab, step.outcome_label);\n    chip.appendChild(lab);\n    elOut.appendChild(chip);\n    if (cards[step.id]) { cards[step.id].classList.add('is-current'); }\n  } else {\n    // Chapter opener: where things stand before this chapter. The map is in its cumulative state (rendered above\n    // with no active route), the clock shows the chapter's date label and the calendar marks the chapter's extent.\n    var sp = spanOf[chapter];\n    setClockLabel(c.kicker, c.date_label);\n    elUntil.textContent = '';\n    elActor.textContent = '';\n    elActor.className = 'st-actor';\n    stage.classList.remove('is-bitrise');\n    setCalendar(sp ? sp.a : win0, sp ? sp.b : 0, chapter);\n    elN.textContent = c.kicker;\n    elCh.textContent = c.date_label;\n    IR.rich(elTitle, c.title);\n    while (elOut.firstChild) { elOut.removeChild(elOut.firstChild); }\n    var stand = document.createElement('span');\n    stand.className = 'st-stand';\n    stand.textContent = k >= 0 ? 'Where things stand before this chapter' : 'Where things stand before the first step';\n    elOut.appendChild(stand);\n  }\n  setRail(k, chapter, phase);\n}\n\n// ---- which card is the reader on? (IntersectionObserver; no scroll handler) ----------------------------------------------\n// The current card is the last one whose top edge has passed the reading line (the middle of the reading area). The\n// observer's root is everything above that line, so it reports every card that crosses it, in either direction, and\n// a jump of any length (a link, the scroll bar, the End key) lands on exactly the right card, gaps included.\nvar phase = 'before', io = null, ioAfter = null;\nvar story = $('#story'), targets = $$('.step, .opener', story), above = [], stepIndex = {};\nsteps.forEach(function (s, k) { stepIndex[s.id] = k; });\nfunction activate(el) {\n  if (el.classList.contains('step')) { show({ type: 'step', k: stepIndex[el.getAttribute('data-step')] }); }\n  else { show({ type: 'chapter', ch: el.getAttribute('data-opener') }); }\n}\nfunction observe() {\n  if (io) { io.disconnect(); }\n  if (ioAfter) { ioAfter.disconnect(); }\n  var H = window.innerHeight || root.clientHeight, off = IR.topOffset();\n  var line = Math.round(H / 2 + off / 2), notAfter = true;\n  function resolve() {\n    var last = -1;\n    for (var i = targets.length - 1; i >= 0; i--) { if (above[i]) { last = i; break; } }\n    phase = last < 0 ? 'before' : (!notAfter ? 'after' : 'in');\n    if (last >= 0) { activate(targets[last]); }\n    setRail(cur.k, cur.ch, phase);\n  }\n  io = new IntersectionObserver(function (entries) {\n    entries.forEach(function (e) { above[targets.indexOf(e.target)] = e.isIntersecting; });\n    resolve();\n  }, { rootMargin: '1000000px 0px -' + (H - line) + 'px 0px', threshold: 0 });\n  targets.forEach(function (t) { io.observe(t); });\n  ioAfter = new IntersectionObserver(function (entries) {\n    notAfter = entries[entries.length - 1].isIntersecting;          // bottom of the story is still below the line\n    resolve();\n  }, { rootMargin: '-' + line + 'px 0px 1000000px 0px', threshold: 0 });\n  ioAfter.observe($('.story-grid', story));\n}\nvar root = document.documentElement, resizeTimer = 0, lastW = window.innerWidth, lastH = window.innerHeight;\nwindow.addEventListener('resize', function () {\n  window.clearTimeout(resizeTimer);\n  resizeTimer = window.setTimeout(function () {\n    // mobile browsers resize on every address-bar show/hide: only rebuild for real changes\n    if (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 120) {\n      lastW = window.innerWidth; lastH = window.innerHeight;\n      observe();\n    }\n  }, 200);\n});\n\n// ---- mobile: expand the strip into the full stage -----------------------------------------------------------------------\nvar expand = $('#st-expand');\nfunction setOpen(open) {\n  stage.classList.toggle('is-open', open);\n  expand.setAttribute('aria-label', open ? 'Close the attack-path map' : 'Show the full attack-path map');\n  while (expand.firstChild) { expand.removeChild(expand.firstChild); }\n  expand.appendChild(IR.icon(open ? 'x' : 'expand'));\n}\nif (expand) {\n  expand.addEventListener('click', function () { setOpen(!stage.classList.contains('is-open')); });\n  $('.st-mini', stage).addEventListener('click', function () { setOpen(true); });\n  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && stage.classList.contains('is-open')) { setOpen(false); } });\n  document.addEventListener('click', function (e) {\n    if (stage.classList.contains('is-open') && e.target.closest && e.target.closest('a[href^=\"#\"]')) { setOpen(false); }\n  });\n}\n\n// ---- start ----------------------------------------------------------------------------------------------------------------\nshow({ type: 'chapter', ch: chapters[0].id });\nobserve();\n\nIR.stage = {\n  show: show,\n  position: function () { return { k: cur.k, type: cur.type, ch: cur.ch, phase: phase }; },\n  currentEl: function () { return cur.type === 'step' && phase === 'in' ? cards[steps[cur.k].id] : null; },\n  card: function (k) { return steps[k] ? cards[steps[k].id] : null; },\n  firstOf: firstOf,\n  // Scroll a step into the middle of the reading area (or to its top when it is taller than the area).\n  scrollToStep: function (el, instant) {\n    var off = IR.topOffset(), H = window.innerHeight, r = el.getBoundingClientRect();\n    var avail = H - off, y = r.top + window.pageYOffset - off;\n    y -= r.height < avail - 32 ? (avail - r.height) / 2 : 16;\n    window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: instant || IR.reduced() ? 'auto' : 'smooth' });\n  }\n};\n\n// A link to a step (#s22) lands with the card in the middle, so the stage shows that step.\nfunction toHash(instant) {\n  var id = '';\n  try { id = decodeURIComponent(String(window.location.hash || '').slice(1)); } catch (e) { id = ''; }\n  if (id && cards[id]) { IR.stage.scrollToStep(cards[id], instant); }\n}\nwindow.addEventListener('hashchange', function () { toHash(true); });\nif (document.readyState === 'complete') { toHash(true); } else { window.addEventListener('load', function () { toHash(true); }); }\n})();}catch(e){console.error(\"20-stage.js\",e);}\n/* 30-keys.js */\ntry{(function(){\n// Keyboard: j/n next step, k/p previous, e evidence, g + digit chapter, ? help.\n// Single letters without modifiers only. Scrolling, Space, arrows and browser shortcuts are never touched.\nvar $ = IR.$, L = IR.L, S = IR.stage;\nif (!S) { return; }\nvar gWait = 0;\nfunction typing(t) {\n  return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ''));\n}\nfunction goStep(k) {\n  var el = S.card(k);\n  if (!el) { return; }\n  S.show({ type: 'step', k: k });\n  S.scrollToStep(el, false);\n  el.setAttribute('tabindex', '-1');\n  el.focus({ preventScroll: true });\n}\nfunction move(dir) {\n  var p = S.position(), n = L.steps.length, k;\n  if (p.phase === 'before') { k = dir > 0 ? 0 : -1; }\n  else if (p.phase === 'after') { k = dir > 0 ? n : n - 1; }\n  else if (p.type === 'step') { k = p.k + dir; }\n  else { k = dir > 0 ? p.k + 1 : p.k; }              // on a chapter opener: p.k is the last step before it\n  if (k >= 0 && k < n) { goStep(k); }\n}\nfunction toggleEvidence() {\n  var el = S.currentEl();\n  var d = el ? $('details.evidence', el) : null;\n  if (d) { d.open = !d.open; }\n}\nfunction goChapter(i) {\n  var c = L.chapters[i];\n  var el = c ? document.getElementById(c.id) : null;\n  if (!el) { return; }\n  var y = Math.max(0, Math.round(el.getBoundingClientRect().top + window.pageYOffset - IR.topOffset() + 1));\n  // glide over short distances, cut for long ones (a long glide would replay every step in between)\n  var near = Math.abs(y - window.pageYOffset) < 2.5 * window.innerHeight;\n  window.scrollTo({ top: y, behavior: near && !IR.reduced() ? 'smooth' : 'auto' });\n  var h = $('.opener-title', el);\n  if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }\n}\ndocument.addEventListener('keydown', function (e) {\n  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || typing(e.target)) { return; }\n  var help = document.getElementById('help');\n  if (help && help.open) { return; }                    // the dialog handles Esc itself\n  var key = e.key;\n  if (gWait) {\n    window.clearTimeout(gWait);\n    gWait = 0;\n    if (/^[0-9]$/.test(key)) { e.preventDefault(); goChapter(+key); return; }\n  }\n  if (key === 'j' || key === 'n') { move(1); }\n  else if (key === 'k' || key === 'p') { move(-1); }\n  else if (key === 'e') { toggleEvidence(); }\n  else if (key === 'g') { gWait = window.setTimeout(function () { gWait = 0; }, 1500); }\n  else if (key === '?') { IR.help(true); }\n  else { return; }\n  e.preventDefault();\n});\n})();}catch(e){console.error(\"30-keys.js\",e);}\n/* 40-figures.js */\ntry{(function(){\n// Figures: a mark and its table row light each other up (hover, focus, tap). Without JavaScript the marks are plain\n// links to their rows and :target does the highlighting.\nvar $$ = IR.$$;\nfunction pair(mark, row) {\n  if (!mark || !row) { return; }\n  function on() { mark.classList.add('is-hot'); row.classList.add('is-hot'); }\n  function off() { mark.classList.remove('is-hot'); row.classList.remove('is-hot'); }\n  [mark, row].forEach(function (el) {\n    el.addEventListener('mouseenter', on);\n    el.addEventListener('mouseleave', off);\n    el.addEventListener('focus', on, true);\n    el.addEventListener('blur', off, true);\n  });\n  mark.addEventListener('click', function () {\n    var d = row.closest('details');\n    if (d && !d.open) { d.open = true; }\n    $$('.swr.is-picked').forEach(function (r) { r.classList.remove('is-picked'); });\n  });\n}\n$$('.fg-ev[data-row]').forEach(function (m) { pair(m, document.getElementById(m.getAttribute('data-row'))); });\n$$('.fg-pt-g[data-pt]').forEach(function (m) { pair(m, document.getElementById(m.getAttribute('data-pt'))); });\n})();}catch(e){console.error(\"40-figures.js\",e);}\n/* 50-iocs.js */\ntry{(function(){\n// Indicator explorer: search, filter chips, live count, copy, CSV and JSON downloads built from the embedded ledger.\nvar $ = IR.$, $$ = IR.$$, L = IR.L;\nvar table = $('#ioc-table');\nif (!table) { return; }\nvar data = L.iocs, rows = $$('tbody tr', table), q = $('#ioc-q'), count = $('#ioc-count'), empty = $('#ioc-empty'), reset = $('#ioc-reset');\nvar chips = $$('#ioc-controls .fchip');\nvar sel = { fam: {}, use: {}, scope: {}, 'new': {} }, query = '';\nfunction buildHay() { return data.map(function (x) {\n  return [x.value, x.type.replace(/_/g, ' '), x.role, x.note || '', x.confidence, x.use, x.scope].join('\\n').toLowerCase();\n}); }\nvar hay = buildHay();\nfunction any(o) { for (var k in o) { if (o[k]) { return true; } } return false; }\nfunction matches(i) {\n  var tr = rows[i];\n  if (any(sel.fam) && !sel.fam[tr.getAttribute('data-fam')]) { return false; }\n  if (any(sel.use) && !sel.use[tr.getAttribute('data-use')]) { return false; }\n  if (any(sel.scope) && !sel.scope[tr.getAttribute('data-scope')]) { return false; }\n  if (any(sel['new']) && tr.getAttribute('data-new') !== '1') { return false; }\n  return !query || hay[i].indexOf(query) !== -1;\n}\nfunction visible() {\n  var out = [];\n  for (var i = 0; i < rows.length; i++) { if (!rows[i].hidden) { out.push(data[+rows[i].getAttribute('data-i')]); } }\n  return out;\n}\nfunction filtered() { return query !== '' || any(sel.fam) || any(sel.use) || any(sel.scope) || any(sel['new']); }\nfunction apply() {\n  var n = 0;\n  for (var i = 0; i < rows.length; i++) {\n    var ok = matches(i);\n    if (rows[i].hidden === ok) { rows[i].hidden = !ok; }\n    if (ok) { n++; }\n  }\n  count.textContent = IR.T('iocCount')(n, rows.length);\n  empty.hidden = n > 0;\n  reset.hidden = !filtered();\n}\nchips.forEach(function (c) {\n  c.addEventListener('click', function () {\n    var g = c.getAttribute('data-group'), v = c.getAttribute('data-val');\n    sel[g][v] = !sel[g][v];\n    c.setAttribute('aria-pressed', sel[g][v] ? 'true' : 'false');\n    apply();\n  });\n});\nvar typeTimer = 0;\nq.addEventListener('input', function () {\n  window.clearTimeout(typeTimer);\n  typeTimer = window.setTimeout(function () { query = q.value.trim().toLowerCase(); apply(); }, 80);\n});\nreset.addEventListener('click', function () {\n  sel = { fam: {}, use: {}, scope: {}, 'new': {} };\n  query = '';\n  q.value = '';\n  chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });\n  apply();\n  q.focus();\n});\n\n// ---- exports ---------------------------------------------------------------------------------------------------------\nvar COLS = ['type', 'value', 'first_seen', 'last_seen', 'role', 'confidence', 'use', 'scope', 'new', 'note'];\nfunction cell(v) {\n  var s = v === true ? 'true' : v === false ? 'false' : String(v == null ? '' : v);\n  // spreadsheet-formula guard (CSV only): a leading = + - @ (or tab / carriage return) gets a single quote in front\n  if (/^[=+\\-@\\t\\r]/.test(s)) { s = '\\'' + s; }\n  return '\"' + s.replace(/\"/g, '\"\"') + '\"';\n}\nfunction toCSV(list) {\n  var lines = [COLS.join(',')];\n  list.forEach(function (x) { lines.push(COLS.map(function (c) { return cell(x[c]); }).join(',')); });\n  return lines.join('\\r\\n') + '\\r\\n';\n}\nfunction toJSON(list) {\n  return JSON.stringify({\n    report: L.meta.title, version: L.meta.version, published: L.meta.published, classification: L.meta.classification,\n    filtered: filtered(), count: list.length, indicators: list\n  }, null, 2) + '\\n';\n}\nfunction download(name, mime, text) {\n  var a = document.createElement('a'), url = '', blob = false;\n  try { url = URL.createObjectURL(new Blob([text], { type: mime })); blob = true; }\n  catch (e) { url = 'data:' + mime + ',' + encodeURIComponent(text); }\n  a.href = url;\n  a.download = name;\n  a.rel = 'noopener';\n  a.style.display = 'none';\n  document.body.appendChild(a);\n  a.click();\n  document.body.removeChild(a);\n  if (blob) { window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000); }\n}\nfunction fileName(ext) { return 'bitrise-incident-indicators' + (filtered() ? '-filtered' : '') + '.' + ext; }\n$('#ioc-csv').addEventListener('click', function () {\n  var list = visible();\n  download(fileName('csv'), 'text/csv;charset=utf-8', toCSV(list));\n  IR.toast('CSV: ' + list.length + ' indicators');\n});\n$('#ioc-json').addEventListener('click', function () {\n  var list = visible();\n  download(fileName('json'), 'application/json;charset=utf-8', toJSON(list));\n  IR.toast('JSON: ' + list.length + ' indicators');\n});\n$('#ioc-copy').addEventListener('click', function () {\n  var list = visible();\n  IR.copy(list.map(function (x) { return x.value; }).join('\\n')).then(function () {\n    IR.toast(list.length + ' ' + IR.T('copied'));\n  }, function () { IR.toast(IR.T('copyBlocked')); });\n});\nIR.iocs = { visible: visible, toCSV: toCSV, toJSON: toJSON, refresh: function () { hay = buildHay(); apply(); } };\napply();\n})();}catch(e){console.error(\"50-iocs.js\",e);}\n\n/* 90-lang.js */\ntry{(function(){\n// Language switch: EN / 中文. IR.T and the label table live in 00-i18n.js.\n// Static text lives in paired <span class=\"i18n\" data-en data-zh> nodes emitted at build time.\n// Everything the modules render at runtime comes from IR.L, so switching language swaps that\n// object's contents in place - the modules hold the reference - and then asks the stage and\n// the indicator explorer to redraw.\nvar doc = document, $ = IR.$, $$ = IR.$$, root = document.documentElement;\nvar elAlt = doc.getElementById('ledger-alt');\nif (!elAlt) { return; }\nvar ALT = JSON.parse(elAlt.textContent);\nvar BASE = JSON.parse(doc.getElementById('ledger').textContent);\n\n// ---- copy a whole ledger into a live object, keeping every reference intact ---\nfunction refillArray(tv, sv) {\n  var i;\n  tv.length = sv.length;\n  for (i = 0; i < sv.length; i++) {\n    var svv = sv[i], tvv = tv[i];\n    if (Array.isArray(svv)) {\n      if (!Array.isArray(tvv)) { tvv = tv[i] = []; }\n      refillArray(tvv, svv);\n    } else if (svv && typeof svv === 'object') {\n      if (!tvv || typeof tvv !== 'object' || Array.isArray(tvv)) { tvv = tv[i] = {}; }\n      refill(tvv, svv);\n    } else { tv[i] = svv; }\n  }\n}\n\n// Copy source into target while keeping every object in target the same object.\n// The modules captured references to IR.L, IR.L.steps, IR.L.chapters and to individual\n// chapter objects at start-up, so replacing elements would leave them pointing at the\n// old language.\nfunction refill(target, source) {\n  var k;\n  for (k in target) {\n    if (Object.prototype.hasOwnProperty.call(target, k) && !Object.prototype.hasOwnProperty.call(source, k)) { delete target[k]; }\n  }\n  for (k in source) {\n    if (!Object.prototype.hasOwnProperty.call(source, k)) { continue; }\n    var sv = source[k], tv = target[k];\n    if (Array.isArray(sv)) {\n      if (!Array.isArray(tv)) { tv = target[k] = []; }\n      refillArray(tv, sv);\n    } else if (sv && typeof sv === 'object') {\n      if (!tv || typeof tv !== 'object' || Array.isArray(tv)) { tv = target[k] = {}; }\n      refill(tv, sv);\n    } else { target[k] = sv; }\n  }\n}\n\nvar ATTRS = ['title', 'aria-label', 'alt', 'placeholder', 'aria-description'];\n\nfunction applyText(next) {\n  // Each bilingual run carries both versions as HTML so inline `code` and **bold**\n  // survive the switch even when the two languages mark up different words.\n  $$('.i18n').forEach(function (el) {\n    var v = el.getAttribute('data-' + next + '-html');\n    if (v !== null) { el.innerHTML = v; }\n  });\n  // Attributes carry prose too (chapter segment titles, aria labels). Each one\n  // that differs between languages has a data-zh-<name> twin on the element.\n  ATTRS.forEach(function (name) {\n    $$('[data-zh-' + name + ']').forEach(function (el) {\n      var v = el.getAttribute('data-' + next + '-' + name);\n      if (v !== null) { el.setAttribute(name, v); }\n    });\n  });\n}\n\nfunction apply(next) {\n  IR.setLang(next);\n  root.setAttribute('lang', next === 'zh' ? 'zh-Hans' : 'en');\n  applyText(next);\n  if (IR.L) { refill(IR.L, next === 'en' ? BASE : ALT); }\n  if (IR.L && IR.L.meta) { doc.title = IR.L.meta.title || doc.title; }\n\n  if (IR.stage) {\n    var p = IR.stage.position();\n    if (p.type === 'step' && IR.L.steps[p.k]) { IR.stage.show({ type: 'step', k: p.k }, true); }\n    else if (p.type === 'chapter') { IR.stage.show({ type: 'chapter', ch: p.ch }, true); }\n  }\n  if (IR.iocs && IR.iocs.refresh) { IR.iocs.refresh(); }\n\n  $$('.js-ev-toggle').forEach(function (b) {\n    var st = $('.js-ev-state', b);\n    if (!st) { return; }\n    st.textContent = (IR.evidenceOpen && IR.evidenceOpen()) ? IR.T('evOpen') : IR.T('evClosed');\n  });\n  var expand = doc.getElementById('st-expand');\n  if (expand) {\n    var open = doc.getElementById('stage') && doc.getElementById('stage').classList.contains('is-open');\n    expand.setAttribute('aria-label', open ? IR.T('expandOpen') : IR.T('expandClosed'));\n  }\n  $$('.js-lang-btn').forEach(function (b) {\n    var on = b.getAttribute('data-lang') === next;\n    b.setAttribute('aria-pressed', on ? 'true' : 'false');\n    b.classList.toggle('is-on', on);\n  });\n  try { localStorage.setItem('ir-lang', next); } catch (e) {}\n}\n\n$$('.js-lang-btn').forEach(function (b) {\n  b.addEventListener('click', function () {\n    var next = b.getAttribute('data-lang');\n    if (next && next !== IR.lang()) { apply(next); }\n  });\n});\n\napply(IR.lang());\n})();}catch(e){console.error(\"90-lang.js\",e);}\n})();";

const STAGE_MAP_SVG = "<svg class=\"map\" id=\"map\" viewBox=\"0 0 700 368\" preserveAspectRatio=\"xMidYMid meet\" focusable=\"false\"><g class=\"map-heads\"><text class=\"map-head\" x=\"1\" y=\"13\">Source addresses</text><path class=\"map-headrule\" d=\"M0 20 H178.8\"/><text class=\"map-head\" x=\"215.8\" y=\"13\">Bitrise front door</text><path class=\"map-headrule\" d=\"M214.8 20 H352.5\"/><text class=\"map-head\" x=\"389.5\" y=\"13\">Identities &amp; keys</text><path class=\"map-headrule\" d=\"M388.5 20 H526.3\"/><text class=\"map-head\" x=\"563.3\" y=\"13\">What they unlock</text><path class=\"map-headrule\" d=\"M562.3 20 H700\"/></g><g class=\"map-hist\" id=\"map-hist\"></g><g class=\"map-route\" id=\"map-route\"></g><g class=\"map-nodes\"><a href=\"#addr-a_hk\" tabindex=\"-1\"><g class=\"mn mn-attacker\" data-node=\"a_hk\" data-col=\"0\" data-x=\"0\" data-y=\"30\" data-w=\"178.8\" data-h=\"44\"><rect class=\"mn-box\" x=\"0\" y=\"30\" width=\"178.8\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(14 52)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"26\" y=\"48.5\"><tspan x=\"26\" dy=\"0\">Hong Kong · AWS</tspan></text><text class=\"mn-sub\" x=\"26\" y=\"63\">95.40.73.129</text><g class=\"mn-shield\" transform=\"translate(174.8 33)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></a><a href=\"#addr-a_de\" tabindex=\"-1\"><g class=\"mn mn-attacker mn-weak\" data-node=\"a_de\" data-col=\"0\" data-x=\"0\" data-y=\"87.6\" data-w=\"178.8\" data-h=\"44\"><rect class=\"mn-box\" x=\"0\" y=\"87.6\" width=\"178.8\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(14 109.6)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"26\" y=\"106.1\"><tspan x=\"26\" dy=\"0\">Germany · weak link</tspan></text><text class=\"mn-sub\" x=\"26\" y=\"120.6\">185.197.251.16</text><g class=\"mn-shield\" transform=\"translate(174.8 90.6)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></a><a href=\"#addr-a_cn\" tabindex=\"-1\"><g class=\"mn mn-attacker mn-weak\" data-node=\"a_cn\" data-col=\"0\" data-x=\"0\" data-y=\"145.2\" data-w=\"178.8\" data-h=\"44\"><rect class=\"mn-box\" x=\"0\" y=\"145.2\" width=\"178.8\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(14 167.2)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"26\" y=\"163.7\"><tspan x=\"26\" dy=\"0\">China · weak link</tspan></text><text class=\"mn-sub\" x=\"26\" y=\"178.2\">60.173.247.xxx</text><g class=\"mn-shield\" transform=\"translate(174.8 148.2)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></a><a href=\"#addr-a_my\" tabindex=\"-1\"><g class=\"mn mn-attacker\" data-node=\"a_my\" data-col=\"0\" data-x=\"0\" data-y=\"202.8\" data-w=\"178.8\" data-h=\"44\"><rect class=\"mn-box\" x=\"0\" y=\"202.8\" width=\"178.8\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(14 224.8)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"26\" y=\"221.3\"><tspan x=\"26\" dy=\"0\">Kuala Lumpur · TM</tspan></text><text class=\"mn-sub\" x=\"26\" y=\"235.8\">118.100.234.120</text><g class=\"mn-shield\" transform=\"translate(174.8 205.8)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></a><a href=\"#addr-a_us\" tabindex=\"-1\"><g class=\"mn mn-attacker\" data-node=\"a_us\" data-col=\"0\" data-x=\"0\" data-y=\"260.4\" data-w=\"178.8\" data-h=\"44\"><rect class=\"mn-box\" x=\"0\" y=\"260.4\" width=\"178.8\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(14 282.4)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"26\" y=\"278.9\"><tspan x=\"26\" dy=\"0\">Los Angeles · VPS</tspan></text><text class=\"mn-sub\" x=\"26\" y=\"293.4\">74.211.97.67</text><g class=\"mn-shield\" transform=\"translate(174.8 263.4)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></a><a href=\"#addr-a_us2\" tabindex=\"-1\"><g class=\"mn mn-attacker mn-weak\" data-node=\"a_us2\" data-col=\"0\" data-x=\"0\" data-y=\"318\" data-w=\"178.8\" data-h=\"44\"><rect class=\"mn-box\" x=\"0\" y=\"318\" width=\"178.8\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(14 340)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"26\" y=\"336.5\"><tspan x=\"26\" dy=\"0\">Same host · weak link</tspan></text><text class=\"mn-sub\" x=\"26\" y=\"351\">74.82.199.230</text><g class=\"mn-shield\" transform=\"translate(174.8 321)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></a><g class=\"mn mn-front\" data-node=\"b_web\" data-col=\"1\" data-x=\"214.8\" data-y=\"30\" data-w=\"137.7\" data-h=\"30\"><rect class=\"mn-box\" x=\"214.8\" y=\"30\" width=\"137.7\" height=\"30\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 45)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"48.5\"><tspan x=\"240.8\" dy=\"0\">Website &amp; API</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 33)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-front\" data-node=\"b_signup\" data-col=\"1\" data-x=\"214.8\" data-y=\"68.7\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"214.8\" y=\"68.7\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 90.7)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"87.2\"><tspan x=\"240.8\" dy=\"0\">Sign-up &amp;</tspan><tspan x=\"240.8\" dy=\"14\">accounts</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 71.7)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-front\" data-node=\"b_share\" data-col=\"1\" data-x=\"214.8\" data-y=\"121.3\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"214.8\" y=\"121.3\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 143.3)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"139.8\"><tspan x=\"240.8\" dy=\"0\">Public install</tspan><tspan x=\"240.8\" dy=\"14\">pages</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 124.3)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-front\" data-node=\"b_ssrf\" data-col=\"1\" data-x=\"214.8\" data-y=\"174\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"214.8\" y=\"174\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 196)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"192.5\"><tspan x=\"240.8\" dy=\"0\">URL-fetching</tspan><tspan x=\"240.8\" dy=\"14\">service</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 177)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-front\" data-node=\"b_ci\" data-col=\"1\" data-x=\"214.8\" data-y=\"226.7\" data-w=\"137.7\" data-h=\"30\"><rect class=\"mn-box\" x=\"214.8\" y=\"226.7\" width=\"137.7\" height=\"30\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 241.7)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"245.2\"><tspan x=\"240.8\" dy=\"0\">Build machines</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 229.7)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-front\" data-node=\"b_ctrl\" data-col=\"1\" data-x=\"214.8\" data-y=\"265.3\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"214.8\" y=\"265.3\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 287.3)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"283.8\"><tspan x=\"240.8\" dy=\"0\">Build control</tspan><tspan x=\"240.8\" dy=\"14\">plane</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 268.3)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-front\" data-node=\"b_tools\" data-col=\"1\" data-x=\"214.8\" data-y=\"318\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"214.8\" y=\"318\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(228.8 340)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"240.8\" y=\"336.5\"><tspan x=\"240.8\" dy=\"0\">Internal tools</tspan><tspan x=\"240.8\" dy=\"14\">online</tspan></text><g class=\"mn-shield\" transform=\"translate(348.5 321)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-inside\" data-node=\"i_bot\" data-col=\"2\" data-x=\"388.5\" data-y=\"55\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"388.5\" y=\"55\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(402.5 77)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"414.5\" y=\"73.5\"><tspan x=\"414.5\" dy=\"0\">Dormant test</tspan><tspan x=\"414.5\" dy=\"14\">bot account</tspan></text><g class=\"mn-shield\" transform=\"translate(522.3 58)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-inside\" data-node=\"i_ws\" data-col=\"2\" data-x=\"388.5\" data-y=\"125\" data-w=\"137.7\" data-h=\"58\"><rect class=\"mn-box\" x=\"388.5\" y=\"125\" width=\"137.7\" height=\"58\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(402.5 154)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"414.5\" y=\"143.5\"><tspan x=\"414.5\" dy=\"0\">Internal CI</tspan><tspan x=\"414.5\" dy=\"14\">workspace &amp;</tspan><tspan x=\"414.5\" dy=\"14\">secrets</tspan></text><g class=\"mn-shield\" transform=\"translate(522.3 128)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-inside\" data-node=\"i_tokens\" data-col=\"2\" data-x=\"388.5\" data-y=\"209\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"388.5\" y=\"209\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(402.5 231)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"414.5\" y=\"227.5\"><tspan x=\"414.5\" dy=\"0\">Employee &amp;</tspan><tspan x=\"414.5\" dy=\"14\">service tokens</tspan></text><g class=\"mn-shield\" transform=\"translate(522.3 212)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-inside\" data-node=\"i_keys\" data-col=\"2\" data-x=\"388.5\" data-y=\"279\" data-w=\"137.7\" data-h=\"58\"><rect class=\"mn-box\" x=\"388.5\" y=\"279\" width=\"137.7\" height=\"58\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(402.5 308)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"414.5\" y=\"297.5\"><tspan x=\"414.5\" dy=\"0\">Cloud</tspan><tspan x=\"414.5\" dy=\"14\">service-account</tspan><tspan x=\"414.5\" dy=\"14\">keys</tspan></text><g class=\"mn-shield\" transform=\"translate(522.3 282)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-assets\" data-node=\"c_sign\" data-col=\"3\" data-x=\"562.3\" data-y=\"30\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"562.3\" y=\"30\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(576.3 52)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"588.3\" y=\"48.5\"><tspan x=\"588.3\" dy=\"0\">Our signing</tspan><tspan x=\"588.3\" dy=\"14\">files</tspan></text><g class=\"mn-shield\" transform=\"translate(696 33)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-assets\" data-node=\"c_gcp\" data-col=\"3\" data-x=\"562.3\" data-y=\"82\" data-w=\"137.7\" data-h=\"58\"><rect class=\"mn-box\" x=\"562.3\" y=\"82\" width=\"137.7\" height=\"58\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(576.3 111)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"588.3\" y=\"100.5\"><tspan x=\"588.3\" dy=\"0\">Google Cloud:</tspan><tspan x=\"588.3\" dy=\"14\">storage,</tspan><tspan x=\"588.3\" dy=\"14\">secrets, state</tspan></text><g class=\"mn-shield\" transform=\"translate(696 85)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-assets\" data-node=\"c_gh\" data-col=\"3\" data-x=\"562.3\" data-y=\"148\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"562.3\" y=\"148\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(576.3 170)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"588.3\" y=\"166.5\"><tspan x=\"588.3\" dy=\"0\">GitHub: repos &amp;</tspan><tspan x=\"588.3\" dy=\"14\">App keys</tspan></text><g class=\"mn-shield\" transform=\"translate(696 151)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-assets\" data-node=\"c_gws\" data-col=\"3\" data-x=\"562.3\" data-y=\"200\" data-w=\"137.7\" data-h=\"58\"><rect class=\"mn-box\" x=\"562.3\" y=\"200\" width=\"137.7\" height=\"58\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(576.3 229)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"588.3\" y=\"218.5\"><tspan x=\"588.3\" dy=\"0\">Workspace:</tspan><tspan x=\"588.3\" dy=\"14\">calendar &amp;</tspan><tspan x=\"588.3\" dy=\"14\">directory</tspan></text><g class=\"mn-shield\" transform=\"translate(696 203)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-assets\" data-node=\"c_logs\" data-col=\"3\" data-x=\"562.3\" data-y=\"266\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"562.3\" y=\"266\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(576.3 288)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"588.3\" y=\"284.5\"><tspan x=\"588.3\" dy=\"0\">Build &amp;</tspan><tspan x=\"588.3\" dy=\"14\">machine logs</tspan></text><g class=\"mn-shield\" transform=\"translate(696 269)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g><g class=\"mn mn-assets\" data-node=\"c_planes\" data-col=\"3\" data-x=\"562.3\" data-y=\"318\" data-w=\"137.7\" data-h=\"44\"><rect class=\"mn-box\" x=\"562.3\" y=\"318\" width=\"137.7\" height=\"44\" rx=\"7\"/><g class=\"mn-glyph\" transform=\"translate(576.3 340)\"><circle class=\"g-ring\" r=\"4.6\"/><circle class=\"g-full\" r=\"4.6\"/><path class=\"g-half\" d=\"M0 -4.6 A4.6 4.6 0 0 1 0 4.6 Z\"/><path class=\"g-bar\" d=\"M-2.7 0 H2.7\"/><path class=\"g-tri\" d=\"M-3.4 -4.4 L4.4 0 L-3.4 4.4 Z\"/></g><text class=\"mn-label\" x=\"588.3\" y=\"336.5\"><tspan x=\"588.3\" dy=\"0\">Other control</tspan><tspan x=\"588.3\" dy=\"14\">planes</tspan></text><g class=\"mn-shield\" transform=\"translate(696 321)\"><circle class=\"sh-bg\" r=\"9\"/><path d=\"M0 -6.2 L5.2 -4.2 V0.4 C5.2 3.6 2.9 5.7 0 6.8 C-2.9 5.7 -5.2 3.6 -5.2 0.4 V-4.2 Z\"/></g></g></g><g class=\"map-ends\" id=\"map-ends\"></g></svg>";
const STAGE_CAL_SVG = "<svg class=\"cal\" id=\"cal\" viewBox=\"0 0 680 58\" preserveAspectRatio=\"xMidYMid meet\" focusable=\"false\" data-x0=\"6\" data-xw=\"668\"><path class=\"cal-base\" d=\"M6 30 H674\"/><path class=\"cal-days\" d=\"M31 30 v5 M57.9 30 v5 M84.8 30 v5 M111.7 30 v5 M138.7 30 v5 M165.6 30 v5 M192.5 30 v5 M219.4 30 v5 M246.3 30 v5 M273.2 30 v5 M300.2 30 v5 M327.1 30 v5 M354 30 v5 M380.9 30 v5 M407.8 30 v5 M434.7 30 v5 M461.7 30 v5 M488.6 30 v5 M515.5 30 v5 M542.4 30 v5 M569.3 30 v5 M596.2 30 v5 M623.2 30 v5 M650.1 30 v5\"/><rect class=\"cal-band\" data-ch=\"c0\" x=\"6\" y=\"38\" width=\"274.7\" height=\"4\" rx=\"2\"/><rect class=\"cal-band\" data-ch=\"c1\" x=\"446.5\" y=\"38\" width=\"63.7\" height=\"4\" rx=\"2\"/><rect class=\"cal-band\" data-ch=\"c2\" x=\"526.3\" y=\"38\" width=\"11.5\" height=\"4\" rx=\"2\"/><rect class=\"cal-band\" data-ch=\"c3\" x=\"534\" y=\"38\" width=\"6.1\" height=\"4\" rx=\"2\"/><rect class=\"cal-band\" data-ch=\"c4\" x=\"544.9\" y=\"38\" width=\"19.7\" height=\"4\" rx=\"2\"/><rect class=\"cal-band\" data-ch=\"c5\" x=\"673\" y=\"38\" width=\"3\" height=\"4\" rx=\"2\"/><text class=\"cal-label\" x=\"6\" y=\"54\">Oct 25</text><text class=\"cal-label\" x=\"446.5\" y=\"54\">Nov 10</text><text class=\"cal-label\" x=\"526.3\" y=\"54\">Nov 13</text><text class=\"cal-label\" x=\"641.3\" y=\"54\">Nov 18</text><rect class=\"cal-step cal-att cal-range\" x=\"6\" y=\"17\" width=\"70\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M6 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M23.7 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"26.5\" y=\"17\" width=\"29.3\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M26.5 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"26.9\" y=\"17\" width=\"18.2\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M26.9 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"27\" y=\"17\" width=\"18.1\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M27 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M28.2 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M46.8 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"160\" y=\"17\" width=\"2.4\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M160 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M280.6 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"446.5\" y=\"17\" width=\"63.5\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M446.5 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M504.3 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M504.3 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M504.9 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M505.5 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M505.6 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"505.6\" y=\"17\" width=\"3.4\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M505.6 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M506.7 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M508 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M508.8 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M510.1 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M526.3 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M528.7 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M528.7 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M528.9 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"528.9\" y=\"17\" width=\"8.9\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M528.9 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"528.9\" y=\"17\" width=\"7.6\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M528.9 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"529.4\" y=\"17\" width=\"5.8\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M529.4 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"529.4\" y=\"17\" width=\"5.7\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M529.4 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M529.7 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"530\" y=\"17\" width=\"5.9\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M530 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M532.3 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"532.4\" y=\"17\" width=\"5.4\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M532.4 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M532.4 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"533.6\" y=\"17\" width=\"4.1\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M533.6 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M534 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M534 30 v7\"/><path class=\"cal-step cal-att\" d=\"M535.2 30 v-13\"/><rect class=\"cal-step cal-att cal-range\" x=\"535.3\" y=\"17\" width=\"2.8\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M535.3 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M535.3 30 v7\"/><path class=\"cal-step cal-att\" d=\"M535.6 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M537.1 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M537.2 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M537.3 30 v7\"/><path class=\"cal-step cal-att\" d=\"M537.7 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M537.8 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M538.4 30 v7\"/><path class=\"cal-step cal-bit\" d=\"M538.4 30 v7\"/><path class=\"cal-step cal-bit\" d=\"M538.6 30 v7\"/><path class=\"cal-step cal-att\" d=\"M538.8 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M538.9 30 v7\"/><path class=\"cal-step cal-att\" d=\"M539.1 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M539.2 30 v7\"/><path class=\"cal-step cal-att\" d=\"M539.3 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M539.5 30 v7\"/><path class=\"cal-step cal-bit\" d=\"M539.8 30 v7\"/><path class=\"cal-step cal-att\" d=\"M540.1 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M544.9 30 v-13\"/><path class=\"cal-step cal-bit\" d=\"M550.4 30 v7\"/><rect class=\"cal-step cal-att cal-range\" x=\"555.4\" y=\"17\" width=\"2.7\" height=\"2.5\"/><path class=\"cal-step cal-att\" d=\"M555.4 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M555.9 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M556.8 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M560.9 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M563.8 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M564.6 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M673 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M673.1 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M673.7 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M673.9 30 v-13\"/><path class=\"cal-step cal-att\" d=\"M674 30 v-13\"/><g id=\"cal-marker\" class=\"cal-marker\"><rect id=\"cal-span\" class=\"cal-span\" x=\"0\" y=\"8\" width=\"0\" height=\"26\"/><path class=\"cal-needle\" d=\"M0 6 V44\"/><path class=\"cal-head\" d=\"M-4.5 2 H4.5 L0 9 Z\"/></g><text id=\"cal-ch\" class=\"cal-ch\" x=\"6\" y=\"10\"></text></svg>";
const STAGE_MINI_INLINE = "<g id=\"mini-route\"></g><g class=\"mini-nodes\"><circle class=\"mn mn-attacker\" data-node=\"a_hk\" data-col=\"0\" data-x=\"7\" data-y=\"7.2\" data-w=\"0\" data-h=\"0\" cx=\"7\" cy=\"7.2\" r=\"2.5\"/><circle class=\"mn mn-attacker mn-weak\" data-node=\"a_de\" data-col=\"0\" data-x=\"7\" data-y=\"15.5\" data-w=\"0\" data-h=\"0\" cx=\"7\" cy=\"15.5\" r=\"2.5\"/><circle class=\"mn mn-attacker mn-weak\" data-node=\"a_cn\" data-col=\"0\" data-x=\"7\" data-y=\"23.8\" data-w=\"0\" data-h=\"0\" cx=\"7\" cy=\"23.8\" r=\"2.5\"/><circle class=\"mn mn-attacker\" data-node=\"a_my\" data-col=\"0\" data-x=\"7\" data-y=\"32.2\" data-w=\"0\" data-h=\"0\" cx=\"7\" cy=\"32.2\" r=\"2.5\"/><circle class=\"mn mn-attacker\" data-node=\"a_us\" data-col=\"0\" data-x=\"7\" data-y=\"40.5\" data-w=\"0\" data-h=\"0\" cx=\"7\" cy=\"40.5\" r=\"2.5\"/><circle class=\"mn mn-attacker mn-weak\" data-node=\"a_us2\" data-col=\"0\" data-x=\"7\" data-y=\"48.8\" data-w=\"0\" data-h=\"0\" cx=\"7\" cy=\"48.8\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_web\" data-col=\"1\" data-x=\"46.3\" data-y=\"6.6\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"6.6\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_signup\" data-col=\"1\" data-x=\"46.3\" data-y=\"13.7\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"13.7\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_share\" data-col=\"1\" data-x=\"46.3\" data-y=\"20.9\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"20.9\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_ssrf\" data-col=\"1\" data-x=\"46.3\" data-y=\"28\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"28\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_ci\" data-col=\"1\" data-x=\"46.3\" data-y=\"35.1\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"35.1\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_ctrl\" data-col=\"1\" data-x=\"46.3\" data-y=\"42.3\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"42.3\" r=\"2.5\"/><circle class=\"mn mn-front\" data-node=\"b_tools\" data-col=\"1\" data-x=\"46.3\" data-y=\"49.4\" data-w=\"0\" data-h=\"0\" cx=\"46.3\" cy=\"49.4\" r=\"2.5\"/><circle class=\"mn mn-inside\" data-node=\"i_bot\" data-col=\"2\" data-x=\"85.7\" data-y=\"9.2\" data-w=\"0\" data-h=\"0\" cx=\"85.7\" cy=\"9.2\" r=\"2.5\"/><circle class=\"mn mn-inside\" data-node=\"i_ws\" data-col=\"2\" data-x=\"85.7\" data-y=\"21.8\" data-w=\"0\" data-h=\"0\" cx=\"85.7\" cy=\"21.8\" r=\"2.5\"/><circle class=\"mn mn-inside\" data-node=\"i_tokens\" data-col=\"2\" data-x=\"85.7\" data-y=\"34.2\" data-w=\"0\" data-h=\"0\" cx=\"85.7\" cy=\"34.2\" r=\"2.5\"/><circle class=\"mn mn-inside\" data-node=\"i_keys\" data-col=\"2\" data-x=\"85.7\" data-y=\"46.8\" data-w=\"0\" data-h=\"0\" cx=\"85.7\" cy=\"46.8\" r=\"2.5\"/><circle class=\"mn mn-assets\" data-node=\"c_sign\" data-col=\"3\" data-x=\"125\" data-y=\"7.2\" data-w=\"0\" data-h=\"0\" cx=\"125\" cy=\"7.2\" r=\"2.5\"/><circle class=\"mn mn-assets\" data-node=\"c_gcp\" data-col=\"3\" data-x=\"125\" data-y=\"15.5\" data-w=\"0\" data-h=\"0\" cx=\"125\" cy=\"15.5\" r=\"2.5\"/><circle class=\"mn mn-assets\" data-node=\"c_gh\" data-col=\"3\" data-x=\"125\" data-y=\"23.8\" data-w=\"0\" data-h=\"0\" cx=\"125\" cy=\"23.8\" r=\"2.5\"/><circle class=\"mn mn-assets\" data-node=\"c_gws\" data-col=\"3\" data-x=\"125\" data-y=\"32.2\" data-w=\"0\" data-h=\"0\" cx=\"125\" cy=\"32.2\" r=\"2.5\"/><circle class=\"mn mn-assets\" data-node=\"c_logs\" data-col=\"3\" data-x=\"125\" data-y=\"40.5\" data-w=\"0\" data-h=\"0\" cx=\"125\" cy=\"40.5\" r=\"2.5\"/><circle class=\"mn mn-assets\" data-node=\"c_planes\" data-col=\"3\" data-x=\"125\" data-y=\"48.8\" data-w=\"0\" data-h=\"0\" cx=\"125\" cy=\"48.8\" r=\"2.5\"/></g><g id=\"mini-ends\"></g>";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


// `code`, **bold**, xref:step links and jump:section links.
// Matches the reference page's rich() inline rules plus the two link markers.
function rich(s) {
  var rx = /(`[^`\n]+`|\*\*[^*\n]+\*\*|xref:[^|\n]+\|[^\n]+|jump:[^|\n]+\|[^\n]+)/g;
  var tokens = String(s == null ? '' : s).split(rx);
  return tokens.map(function (part) {
    if (part.length > 2 && part.charAt(0) === '`' && part.slice(-1) === '`') {
      return '<code>' + esc(part.slice(1, -1)) + '</code>';
    }
    if (part.length > 4 && part.slice(0, 2) === '**' && part.slice(-2) === '**') {
      return '<strong>' + esc(part.slice(2, -2)) + '</strong>';
    }
    if (part.slice(0, 5) === 'xref:') {
      var seg = part.slice(5).split('|');
      return '<a class="xref" href="#' + esc(seg[0]) + '">step&nbsp;' + esc(seg[1]) + '</a>';
    }
    if (part.slice(0, 5) === 'jump:') {
      var seg2 = part.slice(5).split('|');
      return '<a class="jump" href="#' + esc(seg2[0]) + '">' + esc(seg2[1]) + '<svg class="ic" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg></a>';
    }
    return esc(part);
  }).join('');
}

function fmtTime(iso) {
  // "2026-11-12T14:00:41Z" -> "Nov 12 \u00b7 14:00:41"
  if (!iso) return '';
  var p = iso.replace('T', ' ').replace(/Z$/, '').split(':');
  var d = p[0], t = p.length > 2 ? p[1] + ':' + p[2] : p[1];
  var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var mm = months[parseInt(d.slice(5,7),10)-1];
  var dd = d.slice(8,10);
  return mm + ' ' + dd + '\u00b7 ' + t;
}

function ic(name, cls) {
  return '<svg class="' + (cls || 'ic') + '" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>';
}

function vh(text) { return '<span class="vh">' + text + '</span>'; }

// ---------------------------------------------------------------------------
// Section builders — each takes the ledger (L) and returns an HTML string
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Bilingual merge
//
// The builders are pure string functions, so rendering the same ledger in two
// languages yields two documents with identical tag streams and different text.
// We walk both token streams in lockstep. Wherever a text run differs we emit a
// <span> carrying both versions; wherever a user-facing attribute differs we keep
// the English attribute and add a data-zh-<name> twin. One DOM, one set of ids,
// every interaction keeps working: the language switch is a textContent and
// setAttribute swap.
// ---------------------------------------------------------------------------

// Attributes whose value is prose and may differ between languages.
var SWITCHABLE_ATTRS = { title: 1, 'aria-label': 1, alt: 1, placeholder: 1, 'aria-description': 1 };

var VOID_TAGS = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };

function tokenizeHtml(html) {
  var out = [], i = 0, n = html.length;
  while (i < n) {
    var lt = html.indexOf('<', i);
    if (lt < 0) { out.push({ text: html.slice(i) }); break; }
    if (lt > i) { out.push({ text: html.slice(i, lt) }); }
    if (html.indexOf('<!--', lt) === lt) {
      var ce = html.indexOf('-->', lt);
      if (ce < 0) { out.push({ text: html.slice(lt) }); break; }
      out.push({ raw: html.slice(lt, ce + 3), name: '!', close: false, self: true });
      i = ce + 3;
      continue;
    }
    var j = lt, quote = null;
    while (j < n) {
      var c = html.charAt(j);
      if (quote) { if (c === quote) { quote = null; } }
      else if (c === '"' || c === "'") { quote = c; }
      else if (c === '>') { break; }
      j++;
    }
    var tag = html.slice(lt, j + 1);
    var m = /^<\/?([a-zA-Z][a-zA-Z0-9-]*)/.exec(tag);
    var name = m ? m[1].toLowerCase() : '';
    out.push({
      raw: tag,
      name: name,
      close: tag.charAt(1) === '/',
      self: /\/>$/.test(tag) || !!VOID_TAGS[name]
    });
    i = j + 1;
  }
  return out;
}

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Split an opening tag into its head ("<a") and its attributes, preserving order.
function readAttrs(tag) {
  var m = /^<([a-zA-Z][a-zA-Z0-9-]*)/.exec(tag);
  var head = m ? '<' + m[1] : tag;
  var rest = tag.slice(head.length);
  var closeTail = '';
  if (/\/>$/.test(rest)) { closeTail = '/>'; rest = rest.slice(0, -2); }
  else { closeTail = '>'; rest = rest.slice(0, -1); }
  var attrs = [], re = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g, a;
  while ((a = re.exec(rest))) {
    attrs.push({ name: a[1], value: a[2] !== undefined ? a[2] : (a[3] !== undefined ? a[3] : null) });
  }
  return { head: head, attrs: attrs, closeTail: closeTail };
}

function writeTag(head, attrs, closeTail) {
  var s = head;
  for (var i = 0; i < attrs.length; i++) {
    s += ' ' + attrs[i].name;
    if (attrs[i].value !== null) { s += '="' + attrs[i].value + '"'; }
  }
  return s + closeTail;
}

// Markup that may differ between languages without indicating a structural change.
var INLINE_TAGS = { code: 1, strong: 1, em: 1, b: 1, i: 1, sup: 1, sub: 1 };

function bilingualHtml(enHtml, zhHtml, inSvg) {
  var tag = inSvg ? 'tspan' : 'span';
  return '<' + tag + ' class="i18n" data-en-html="' + escapeAttr(enHtml) + '" data-zh-html="' + escapeAttr(zhHtml) + '">' + enHtml + '</' + tag + '>';
}

function reconcileTag(enTag, zhTag, where) {
  var a = readAttrs(enTag), b = readAttrs(zhTag);
  if (a.head !== b.head || a.closeTail !== b.closeTail) {
    throw new Error('bilingual merge: tag shape differs at ' + where + ': ' + enTag.slice(0, 70) + ' vs ' + zhTag.slice(0, 70));
  }
  if (a.attrs.length !== b.attrs.length) {
    throw new Error('bilingual merge: attribute count differs at ' + where + ': ' + enTag.slice(0, 90));
  }
  var out = [];
  for (var i = 0; i < a.attrs.length; i++) {
    var ea = a.attrs[i], eb = b.attrs[i];
    if (ea.name !== eb.name) {
      throw new Error('bilingual merge: attribute names differ at ' + where + ': ' + ea.name + ' vs ' + eb.name);
    }
    out.push(ea);
    if (ea.value === eb.value) { continue; }
    if (!SWITCHABLE_ATTRS[ea.name]) {
      throw new Error('bilingual merge: attribute "' + ea.name + '" differs but is not translatable at ' + where + ': "' + ea.value + '" vs "' + eb.value + '"');
    }
    out.push({ name: 'data-en-' + ea.name, value: ea.value });
    out.push({ name: 'data-zh-' + ea.name, value: eb.value });
  }
  return writeTag(a.head, out, a.closeTail);
}

function annotateBody(enBody, zhBody) {
  var a = tokenizeHtml(enBody), b = tokenizeHtml(zhBody);
  // Raw token counts may differ: inline markup is folded into text runs by flatten().
  // Flatten each side into a stream of {structural: raw} and {run: html} items, where
  // inline markup is folded into the surrounding run.
  function flatten(stream) {
    var out = [], buf = '', skip = 0, svg = 0;
    for (var i = 0; i < stream.length; i++) {
      var t = stream[i];
      if (t.raw !== undefined) {
        if (t.name === 'svg') { if (t.close) { svg = Math.max(0, svg - 1); } else if (!t.self) { svg++; } }
        var inline = t.name && INLINE_TAGS[t.name];
        if (inline && !(skip > 0 && (t.name === 'script' || t.name === 'style'))) {
          buf += t.raw;
          continue;
        }
        if (buf !== '') { out.push({ run: buf, svg: svg > 0 }); buf = ''; }
        if (!t.close && !t.self && (t.name === 'script' || t.name === 'style' || t.name === 'textarea')) { skip++; }
        else if (t.close && (t.name === 'script' || t.name === 'style' || t.name === 'textarea')) { skip = Math.max(0, skip - 1); }
        out.push({ structural: t.raw, name: t.name, close: t.close, self: t.self, skip: skip });
        continue;
      }
      buf += t.text;
    }
    if (buf !== '') { out.push({ run: buf, svg: svg > 0 }); }
    return out;
  }
  var fa = flatten(a), fb = flatten(b);
  if (fa.length !== fb.length) {
    throw new Error('bilingual merge: run count differs (' + fa.length + ' en vs ' + fb.length + ' zh)');
  }
  var out = [];
  for (var i = 0; i < fa.length; i++) {
    var x = fa[i], y = fb[i];
    if (x.structural !== undefined) {
      if (y.structural === undefined) {
        throw new Error('bilingual merge: structural/run mismatch at ' + i + ': ' + x.structural.slice(0, 60));
      }
      var where = 'token ' + i + ' (<' + x.name + '>)';
      out.push(x.structural === y.structural ? x.structural : reconcileTag(x.structural, y.structural, where));
      continue;
    }
    if (y.run === undefined) {
      throw new Error('bilingual merge: run/structural mismatch at ' + i);
    }
    if (x.run === y.run) { out.push(x.run); continue; }
    if (!x.run.replace(/<[^>]*>/g, '').trim() && !y.run.replace(/<[^>]*>/g, '').trim()) { out.push(x.run); continue; }
    out.push(bilingualHtml(x.run, y.run, !!x.svg));
  }
  return out.join('');
}

function ui(L, key, fallback) {
  var v = L && L.ui && L.ui[key];
  return (v === undefined || v === null || v === '') ? fallback : v;
}

// ---------------------------------------------------------------------------
// Header / ribbon
// ---------------------------------------------------------------------------

function pad2(n) {
  var s = String(n == null ? '' : n);
  return s.length === 1 ? '0' + s : s;
}

function fmtDateLabel(iso) {
  if (!iso) { return ''; }
  var s = String(iso);
  var d = new Date(s.length <= 10 ? s + 'T00:00:00Z' : s);
  if (isNaN(d.getTime())) { return s; }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return MON[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear();
}

function headerHtml(L) {
  var m = L.meta || {};
  // Chapter progress rail: one weighted segment per chapter (weight = step count).
  // The 20-stage module reads these segs to fill the progress bars; flex-grow
  // keeps the segment widths proportional to the chapter's step count.
  var segs = (L.chapters || []).map(function (c) {
    var n = (c.step_ids || []).length;
    var grow = n ? n : 1;
    var title = c.kicker + ': ' + c.title;
    return '<a class="seg" href="#' + esc(c.id) + '" data-ch="' + esc(c.id) + '" style="flex-grow:' + grow + '" title="' + esc(title) + '">' +
      '<span class="seg-bar"><span class="seg-fill"></span></span>' +
      '<span class="seg-label">' + esc(c.kicker) + '</span>' +
      '<span class="vh">: ' + esc(c.title) + '</span></a>';
  }).join('');
  var rail = '<nav class="rail" id="rail" aria-label="Chapters of the story">' + segs + '</nav>';

  // Quick links (right of the rail, wide viewports only).
  var links = '<nav class="bar-links" aria-label="Quick links">' +
    '<a href="#impact">' + esc(ui(L, 'impact', 'Impact')) + '</a><a href="#indicators">' + esc(ui(L, 'indicators', 'Indicators')) + '</a>' +
  '</nav>';

  // Evidence: open/close all. Two of them - the bar copy on wide screens,
  // the menu copy inside the contents drawer on narrow ones (CSS hides one).
  var evBtn = '<button type="button" class="tbtn ev-toggle js-only js-ev-toggle" aria-pressed="false">' +
    '<span class="tbtn-k">' + esc(ui(L, 'evidence', 'Evidence:')) + '</span> <span class="js-ev-state">' + esc(ui(L, 'evClosed', 'closed')) + '</span></button>';

  // Theme.
  var themeBtn = '<button type="button" class="tbtn tbtn-icon js-only js-theme-toggle" aria-label="Switch colour theme">' +
    ic('sun', 'ic ic-sun') + ic('moon', 'ic ic-moon') + '</button>';

  // Language: EN / 中文. Two buttons, one pressed; 90-lang.js drives them.
  var langBtn = '<div class="tbtn lang" role="group" aria-label="Language">' +
      '<button type="button" class="js-lang-btn" data-lang="en" aria-pressed="true" lang="en">EN</button>' +
      '<button type="button" class="js-lang-btn" data-lang="zh" aria-pressed="false" lang="zh-Hans">中文</button>' +
    '</div>';

  // Contents menu built from the ledger: opening sections, every chapter, then the reference sections.
  var menuItems = '';
  menuItems += '<li><a href="#top">Top</a></li>';
  menuItems += '<li><a href="#summary">Summary</a></li>';
  menuItems += '<li><a href="#story">The story</a></li>';
  (L.chapters || []).forEach(function (c) {
    menuItems += '<li class="menu-ch"><a href="#' + esc(c.id) + '">' + esc(c.kicker) + ' \u00b7 ' + esc(c.title) + '</a></li>';
  });
  (L.menu_sections || []).forEach(function (s) {
    menuItems += '<li><a href="#' + esc(s.href) + '">' + esc(s.label) + '</a></li>';
  });
  var menu = '<details class="menu" id="menu">' +
    '<summary aria-label="' + esc(ui(L, 'contentsLabel', 'Contents menu')) + '">' + ic('menu') + '<span class="menu-word">' + esc(ui(L, 'contents', 'Contents')) + '</span></summary>' +
    '<div class="menu-panel"><ul class="menu-list">' + menuItems + '</ul>' +
      '<div class="menu-tools js-only">' +
        '<button type="button" class="tbtn js-ev-toggle" aria-pressed="false">' +
          '<span class="tbtn-k">' + esc(ui(L, 'evidence', 'Evidence:')) + '</span> <span class="js-ev-state">' + esc(ui(L, 'evClosed', 'closed')) + '</span></button>' +
        '<button type="button" class="tbtn js-help">' + ic('key') + ' ' + esc(ui(L, 'shortcuts', 'Keyboard shortcuts')) + '</button>' +
      '</div>' +
    '</div></details>';

  var barTitle = '<span class="bar-title">' + esc(m.kicker || 'Security incident report') + '</span>';
  // The brand mark is either the built-in shield or whatever logo the settings
  // page saved: a data URI, a relative path, or an https URL.
  var brandInner;
  if (m.logo) {
    brandInner = '<img class="logo logo-img" src="' + esc(m.logo) + '" alt="' + esc(m.brand_name || '') + '">';
  } else {
    brandInner = '<svg class="logo" viewBox="0 0 32 32" role="img" aria-label="' + esc(m.brand_name || 'Bitrise') + '" focusable="false">' +
      '<path fill="currentColor" d="M16 2.6 29 7.4v8.9c0 7-4.9 11.7-13 14.9C7.9 28 3 23.3 3 16.3V7.4Z"/>' +
      '<path fill="none" stroke="var(--bar-bg,#111)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="M10.6 15.9l3.6 3.6 7-7.3"/>' +
    '</svg>';
  }
  var brand = '<a class="brand" href="' + esc(ui(L, 'brandHref', '#top')) + '" aria-label="' + esc(ui(L, 'brandHome', 'Back to the top of the report')) + '">' +
    brandInner + '</a>';

  return '<header class="bar" id="site-header">' + brand + barTitle + rail + links + evBtn + langBtn + themeBtn + menu + '</header>';
}

function ribbonHtml(L) {
  var m = L.meta;
  return '<div class="ribbon">' + esc(m.classification || 'Unrestricted') + '</div>';
}

// ---------------------------------------------------------------------------
// Opening: kicker, title, standfirst, KPIs, AI note
// ---------------------------------------------------------------------------

function openingHtml(L) {
  var m = L.meta || {};

  // ---- hero-left: title, byline, standfirst ---------------------------------
  var by = '';
  if (m.authors && m.authors.length) {
    var names = m.authors.map(function (a) { return '<b>' + esc(a.name) + '</b>'; });
    var tail = names.length > 1 ? ' ' + esc(ui(L, 'byAnd', 'and')) + ' ' + names.pop() : '';
    by = esc(ui(L, 'byWord', 'By')) + ' ' + names.join(', ') + tail + ', Bitrise';
  } else if (m.author) {
    var an = typeof m.author === 'string' ? m.author : (m.author.name || '');
    var at = typeof m.author === 'string' ? '' : (m.author.title || '');
    by = esc(ui(L, 'byWord', 'By')) + ' <b>' + esc(an) + '</b>' + (at ? ', ' + esc(at) : ', Bitrise');
  }
  var byline = by
    ? '<p class="byline"><span class="by-who">' + by + '</span>' +
      (m.ai_lead ? '<a class="ai-tag" href="#ai-note">' + ic('check') + esc(m.ai_lead) + '</a>' : '') +
      '</p>'
    : '';

  var titleSub = m.title_sub ? '<span class="vh">: </span><span class="title-sub">' + esc(m.title_sub) + '</span>' : '';

  var sub = m.subtitle ? '<p class="subtitle">' + rich(m.subtitle) + '</p>' : '';

  // ---- hero-right: status + how-this-was-made --------------------------------
  var status = m.status
    ? '<p class="status">' + ic('shield-check') +
        '<span class="status-b"><span class="status-l">' + esc(ui(L, 'status', 'Status')) + '</span>' +
        '<span class="status-t">' + rich(m.status) + '</span></span></p>'
    : '';
  var aiNote = m.ai_note
    ? '<div class="ai-note" id="ai-note">' +
        '<p class="ai-note-l">' + esc(ui(L, 'madeBy', 'How this report was made')) + '</p>' +
        (m.ai_lead ? '<p class="ai-note-h">' + esc(m.ai_lead) + '</p>' : '') +
        '<p>' + rich(m.ai_note) + '</p>' +
      '</div>'
    : '';

  return '<section class="sec opening" id="top" aria-labelledby="title"><div class="wrap">' +
    '<div class="hero">' +
      '<p class="kicker hero-kicker">' + esc(m.kicker || 'Security incident report') + '</p>' +
      '<div class="hero-main">' +
        '<h1 id="title">' + rich(m.title) + titleSub + '</h1>' +
        byline +
        '<p class="standfirst">' + rich(m.headline || m.subtitle || '') + '</p>' +
        sub +
      '</div>' +
      '<div class="hero-side">' + status + aiNote + '</div>' +
    '</div>' +
    '<div class="kpis" role="list" aria-label="Headline numbers">' + (L.kpis || []).map(function (k) {
      return '<div class="kpi">' +
        '<button type="button" class="kpi-btn" aria-expanded="false">' +
          '<span class="kpi-value">' + esc(k.value) + '</span>' +
          '<span class="kpi-label">' + rich(k.label) + '</span>' +
          ic('chev', 'kpi-chev ic') +
        '</button>' +
        '<div class="kpi-how" id="' + k.id + '-how" role="note"><span class="kpi-how-l">' + esc(ui(L, 'howCounted', 'How we counted')) + '</span>' + rich(k.derivation) + '</div>' +
      '</div>';
    }).join('') + '</div>' +
  '</div></section>';
}

// ---------------------------------------------------------------------------
// Summary + audience tabs
// ---------------------------------------------------------------------------

function summaryHtml(L) {
  var s = L.summary || {};
  var aud = (s.audiences || []).map(function(a, i) {
    return '<section class="aud-panel' + (i === 0 ? ' is-on' : '') + '" id="aud-' + a.id + '" aria-labelledby="aud-' + a.id + '-h">' +
      '<h3 id="aud-' + a.id + '-h">' + rich(a.label) + '</h3>' +
      '<ul>' + a.points.map(function(p){ return '<li>' + rich(p) + '</li>'; }).join('') + '</ul>' +
      (a.jump ? '<a class="jump" href="#' + a.jump + '">' + rich(a.jump_label || a.jump) + ic('arrow') + '</a>' : '') +
    '</section>';
  }).join('');
  var tabs = (s.audiences || []).map(function(a, i) {
    return '<button type="button" class="aud-tab js-only' + (i === 0 ? ' is-on' : '') + '" data-tab="aud-' + a.id + '" role="tab" aria-selected="' + (i===0?'true':'false') + '">' + rich(a.label) + '</button>';
  }).join('');
  return '<section class="summary sec" id="summary" aria-labelledby="summary-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">Summary</p><h2 id="summary-h">' + rich(s.title || 'What happened, in one page') + '</h2></header>' +
    '<p class="lede">' + rich(s.lede || '') + '</p>' +
    '<div class="sum-grid">' +
      '<div class="sum-keys">' +
        '<ul class="key-outs">' + (s.key_points || []).map(function(p){ return '<li>' + rich(p) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '<div class="aud js-only">' +
        '<div class="aud-tabs" role="tablist" aria-label="Read the summary for your situation">' + tabs + '</div>' +
        '<div class="aud-panels">' + aud + '</div>' +
      '</div>' +
    '</div>' +
  '</div></section>';
}

// ---------------------------------------------------------------------------
// Contents (TOC)
// ---------------------------------------------------------------------------

function tocHtml(L) {
  var ch = L.chapters.map(function(c) {
    return '<li><a href="#' + c.id + '"><span class="toc-k">' + esc(c.kicker || c.id) + '</span>' +
      '<span class="toc-t">' + rich(c.title) + '</span>' +
      '<span class="toc-d">' + esc(c.date_label || '') + '</span></a></li>';
  }).join('');
  var refs = '<div class="toc-refs">' +
    '<p class="toc-h">Reference</p>' +
    '<ul class="toc-l">' +
      '<li><a class="toc-r" href="#artex">' + esc(L.artex.title) + '</a></li>' +
      '<li><a class="toc-r" href="#infrastructure">Source addresses</a></li>' +
      '<li><a class="toc-r" href="#impact">What was reached, and what was not</a></li>' +
      '<li><a class="toc-r" href="#response">What we did, and what changed</a></li>' +
      '<li><a class="toc-r" href="#lessons">What we would tell another team</a></li>' +
      '<li><a class="toc-r" href="#indicators">Indicators</a></li>' +
      '<li><a class="toc-r" href="#method">What we could not establish</a></li>' +
    '</ul></div>';
  return '<nav class="toc sec" id="contents" aria-labelledby="contents-h"><div class="wrap">' +
    '<h2 id="contents-h" class="eyebrow">Contents</h2>' +
    '<div class="toc-grid"><div><p class="toc-h">The story, in ' + L.steps.length + ' steps</p>' +
      '<ol class="toc-ch">' + ch + '</ol></div>' + refs + '</div>' +
  '</div></nav>';
}

// ---------------------------------------------------------------------------
// Stage (sticky panel with map + calendar + clock)
// ---------------------------------------------------------------------------





function stageMapSvg(L) {
  // The map's nodes and edges are already laid out in the reference document;
  // the stage JS re-colours them from the active step. For a fresh report the
  // agent regenerates these three SVG blocks from the ledger's map_nodes and map data.
  return STAGE_MAP_SVG;
}

function stageCalendarSvg(L) {
  return STAGE_CAL_SVG;
}

function stageMiniSvg(L) {
  return STAGE_MINI_SVG;
}

// The map geometry is fixed, but its labels come from the ledger so a second language
// can supply its own. Each node carries data-node="<id>"; its label is the first <tspan>
// inside <text class="mn-label">.
// Break a node label into at most `slots` lines that fit the fixed-width map boxes.
// Prefer a colon, then a middle dot, then a space; otherwise balance the characters.
function splitLabel(label, slots) {
  var s = String(label);
  if (slots <= 1) { return [s]; }
  // Short CJK labels fit one line inside the map boxes; splitting them mid-word is worse.
  if (/[\u4e00-\u9fff]/.test(s) && s.length <= 11 && !/\s/.test(s)) { return [s]; }
  if (/[：:]/.test(s)) {
    var i = s.search(/[：:]/);
    var head = s.slice(0, i + 1), tail = s.slice(i + 1).trim();
    if (tail) { return [head].concat(wrapLabel(tail, slots - 1)); }
  }
  if (/[·・]/.test(s)) {
    var j = s.indexOf('·');
    return [s.slice(0, j + 1).trim(), s.slice(j + 1).trim()].slice(0, slots);
  }
  return wrapLabel(s, slots);
}

// Split by words when the text has them, else by an even character count.
function wrapLabel(s, slots) {
  if (slots <= 1) { return [s]; }
  var words = s.split(/\s+/).filter(Boolean);
  if (words.length >= slots) {
    var per = Math.ceil(words.length / slots), out = [];
    for (var i = 0; i < slots; i++) { out.push(words.slice(i * per, (i + 1) * per).join(' ')); }
    return out;
  }
  var per2 = Math.ceil(s.length / slots), out2 = [];
  for (var k = 0; k < slots; k++) { out2.push(s.slice(k * per2, (k + 1) * per2)); }
  return out2;
}

function stageMap(L) {
  var svg = STAGE_MAP_SVG;
  var groups = L.map_groups || [];
  var heads = [];
  var reHead = /(<text class="map-head"[^>]*>)([^<]*)(<\/text>)/g;
  svg = svg.replace(reHead, function (all, open, text, close) {
    var g = groups[heads.length];
    heads.push(text);
    return open + esc(g && g.label ? g.label : text) + close;
  });
  (L.map_nodes || []).forEach(function (node) {
    if (!node.label) { return; }
    var needle = 'data-node="' + node.id + '"';
    var at = svg.indexOf(needle);
    if (at < 0) { return; }
    var labelAt = svg.indexOf('<text class="mn-label"', at);
    if (labelAt < 0) { return; }
    var end = svg.indexOf('</text>', labelAt);
    var block = svg.slice(labelAt, end);
    if (block.indexOf('<tspan') < 0) {
      // single-line label
      svg = svg.slice(0, labelAt) + block.replace(/>([^<]*)$/, '>' + esc(node.label)) + svg.slice(end);
      return;
    }
    // multi-line: split the translated label across the tspans that are already there
    var slots = (block.match(/<tspan[^>]*>[^<]*<\/tspan>/g) || []).length;
    var parts = splitLabel(node.label, slots);
    // Keep every slot populated: an empty <tspan> yields no text run, and the
    // bilingual merge aligns the two languages run by run. U+200B renders nothing.
    while (parts.length < slots) { parts.push('\u200b'); }
    var idx = 0;
    var rebuilt = block.replace(/(<tspan[^>]*>)([^<]*)(<\/tspan>)/g, function (all, open, text, close) {
      var piece = parts[idx++] || '\u200b';
      return open + esc(piece) + close;
    });
    svg = svg.slice(0, labelAt) + rebuilt + svg.slice(end);
  });
  return svg;
}

function stageHtml(L) {
  var L2 = L || {};
  var m = L2.meta || {};
  var tplusLabel = 'since ' + (m.tplus_label || 'first sign-in');
  var sl = (L2.stage_legend && L2.stage_legend.length) ? L2.stage_legend : [
    { cls: 'reached', label: 'Succeeded' },
    { cls: 'partial', label: 'Partly' },
    { cls: 'denied', label: 'Refused' },
    { cls: 'acted', label: 'Bitrise action' },
    { cls: 'weak', label: 'Address with a weak link' }
  ];
  var legend = sl.map(function (x) {
    return '<span class="stl stl-' + esc(x.cls) + '"><i></i>' + esc(x.label) + '</span>';
  }).join('');
  var cap = '<p class="st-meta"><span class="st-n" id="st-n"></span><span class="st-ch" id="st-ch"></span></p>' +
    '<p class="st-title" id="st-title"></p>' +
    '<p class="st-out" id="st-out"></p>';
  return '<div class="stage js-only" id="stage" data-stage="chapter">' +
    '<div class="stage-in">' +
      '<div class="st-clock">' +
        '<div class="st-when">' +
          '<span class="st-date" id="st-date"></span>' +
          '<span class="st-time" id="st-time"></span>' +
          '<span class="st-utc">UTC</span>' +
          '<span class="st-until" id="st-until"></span>' +
        '</div>' +
        '<div class="st-side">' +
          '<span class="st-actor" id="st-actor"></span>' +
          '<span class="st-tplus" id="st-tplus" hidden>' +
            '<span class="st-tplus-v" id="st-tplus-v"></span>' +
            '<span class="st-tplus-l">' + esc(tplusLabel) + '</span>' +
          '</span>' +
        '</div>' +
      '</div>' +
      '<div class="st-map">' + stageMap(L2) + '</div>' +
      '<div class="st-legend">' + legend + '</div>' +
      '<div class="st-cal">' + STAGE_CAL_SVG + '</div>' +
      '<div class="st-cap">' + cap + '</div>' +
      '<div class="st-mini"><svg class="mini" id="mini" viewBox="0 0 132 56" preserveAspectRatio="xMidYMid meet" focusable="false">' +
        STAGE_MINI_INLINE +
      '</svg></div>' +
      '<button type="button" class="st-expand" id="st-expand" tabindex="-1" aria-label="Show the full attack-path map">' +
        ic('expand') +
      '</button>' +
    '</div>' +
  '</div>';
}



// ---------------------------------------------------------------------------
// Story: chapters with openers, figures, steps
// ---------------------------------------------------------------------------

function evidenceHtml(step, L) {
  var ev = step.evidence;
  if (!ev) return '';
  var lines = (ev.lines || []).map(function(l) {
    return '<span class="ln">' + esc(l) + '</span>\n';
  }).join('');
  var n = (ev.lines || []).length;
  return '<details class="evidence" id="' + step.id + '-ev" aria-label="' + esc(ui(L, 'evidenceFor', 'Evidence for step')) + ' ' + (step.num || step.id) + '">' +
    '<summary>' +
      '<span class="ev-k">' + ic('chev') + esc(ui(L, 'evidenceWord', 'Evidence')) + '</span>' +
      '<span class="ev-src">' + esc(ev.source) + '</span>' +
      '<span class="ev-n">' + n + ' ' + esc(n === 1 ? ui(L, 'line', 'line') : ui(L, 'lines', 'lines')) + '</span>' +
    '</summary>' +
    '<div class="ev-body">' +
      '<pre class="ev-pre" tabindex="0" aria-label="' + esc(ui(L, 'evidenceExcerpt', 'Evidence excerpt for step')) + ' ' + (step.num || step.id) + ': ' + esc(ev.source) + '"><code>' + lines + '</code></pre>' +
      (ev.note ? '<p class="ev-note">' + rich(ev.note) + '</p>' : '') +
    '</div>' +
  '</details>';
}

function stepStatsHtml(step) {
  if (!step.stats || !step.stats.length) return '';
  var items = step.stats.map(function(st) {
    return '<li class="stat"><span class="stat-v">' + esc(st.value) + '</span><span class="stat-l">' + rich(st.label) + '</span></li>';
  }).join('');
  return '<ul class="step-stats">' + items + '</ul>';
}

function stepMarksHtml(step, L) {
  var legend = L.legend || {};
  var outIcons = {
    succeeded: 'full', partial: 'half', denied: 'slash', observed: 'dot', unknown: 'query', action: 'shield'
  };
  var outcome = step.outcome || 'unknown';
  var outIcon = outIcons[outcome] || 'query';
  var grade = step.grade || 'reported';
  var gradeInfo = (legend.grades || []).filter(function(g){ return g.id === grade; })[0] || { label: grade, text: '' };
  var marks = '<span class="chip out out-' + esc(outcome) + '">' + vh('Outcome: ') + ic(outIcon) + esc(step.outcome_label || outcome) + '</span>';
  marks += '<span class="grade grade-' + esc(grade) + ' has-tip" tabindex="0">' + vh('Evidence grade: ') +
    ic('note') + '<span class="grade-w">' + esc(gradeInfo.label || grade) + '</span>' +
    (gradeInfo.text ? '<span class="tip" role="note">' + esc(gradeInfo.text) + '</span>' : '') +
  '</span>';
  return '<p class="step-marks">' + marks + '</p>';
}

function stepDetectHtml(step, L) {
  if (!step.detect) return '';
  return '<p class="detect"><span class="detect-l">' + esc(ui(L, 'howCatch', 'How to catch this')) + '</span>' + rich(step.detect) + '</p>';
}

function stepToolsHtml(step, L) {
  return '<p class="step-tools js-only"><button type="button" class="copy copy-link" data-hash="#' + step.id + '" aria-label="Copy link to step ' + (step.num || step.id) + '">' + ic('link') + '<span>' + esc(ui(L, 'copyLink', 'Copy link')) + '</span></button></p>';
}

function stepHtml(step, L) {
  var actor = step.actor || 'attacker';
  var actorIcon = actor === 'bitrise' ? 'shield' : 'attacker';
  var tplus = '';
  if (step.tplus) tplus = '<span class="tplus" title="Time since ' + esc(step.tplus_anchor || '') + '">' + esc(step.tplus) + '</span>';
  var head = '<header class="step-head">' +
    '<a class="step-n" href="#' + step.id + '" aria-label="Step ' + (step.num || step.id) + ': permanent link"><span aria-hidden="true">' + pad2(step.num) + '</span></a>' +
    '<span class="actor actor-' + esc(actor) + '">' + ic(actorIcon) + esc((L.meta && L.meta.actors && L.meta.actors[actor]) || (actor === 'bitrise' ? 'Bitrise' : 'Attacker')) + '</span>' +
    (step.time_label ? '<time class="step-time" datetime="' + esc(step.start || '') + '">' + esc(step.time_label) + '</time>' : '') +
    tplus +
  '</header>';
  return '<li><article class="step step-' + esc(actor) + '" id="' + step.id + '" data-step="' + step.id + '" aria-labelledby="' + step.id + '-t">' +
    head +
    '<h4 class="step-title" id="' + step.id + '-t">' + rich(step.title) + '</h4>' +
    '<div class="step-body">' + (step.body || []).map(function(p){ return '<p>' + rich(p) + '</p>'; }).join('') + '</div>' +
    stepStatsHtml(step) +
    stepMarksHtml(step, L) +
    stepDetectHtml(step, L) +
    evidenceHtml(step, L) +
    stepToolsHtml(step, L) +
  '</article></li>';
}

function chapterFigureHtml(chapter, L) {
  // If a chapter declares a race figure (c3) or a Nov-18 swim figure (c5), emit the figure container.
  // The actual SVG is drawn by the 40-figures.js module from L.return_nov18 / the race data.
  if (chapter.id === 'c5' && L.return_nov18) {
    var r = L.return_nov18;
    var kpis = (r.kpis || []).map(function(k){ return '<li><span class="mk-v">' + esc(k.value) + '</span><span class="mk-l">' + rich(k.label) + '</span></li>'; }).join('');
    return '<figure class="figure swim" id="nov18"><figcaption><h4 class="fig-title">' + esc(r.title) + '</h4></figcaption>' +
      '<ul class="mini-kpis">' + kpis + '</ul>' +
      '<div class="fig-sub"><svg class="fig" id="fig-nov18" viewBox="0 0 720 240" aria-hidden="true"></svg><p class="fig-hint">Swipe sideways to see the whole chart.</p></div>' +
    '</figure>';
  }
  if (chapter.id === 'c3') {
    return '<figure class="figure race" id="race"><figcaption><h4 class="fig-title">The race, in real time</h4></figcaption>' +
      '<div class="fig-sub"><svg class="fig" id="fig-race" viewBox="0 0 720 240" aria-hidden="true"></svg><p class="fig-hint">The two lanes: the attacker on the left, our response on the right.</p></div>' +
    '</figure>';
  }
  return '';
}

function chapterHtml(chapter, L) {
  var steps = L.steps.filter(function(s){ return s.chapter === chapter.id; });
  var opener = '<header class="opener" data-opener="' + chapter.id + '"><div class="opener-in"><div class="opener-text">' +
    '<p class="kicker"><span class="op-k">' + esc(chapter.kicker || '') + '</span>' +
    (chapter.date_label ? '<span class="op-d">' + esc(chapter.date_label) + '</span>' : '') +
    '</p>' +
    '<h3 id="' + chapter.id + '-h" class="opener-title">' + rich(chapter.title) + '</h3>' +
    '<p class="opener-sum">' + rich(chapter.summary || '') + '</p>' +
    '</div>' +
    (chapter.takeaway ? '<p class="takeaway"><span class="label">' + esc(ui(L, 'lesson', 'The lesson')) + '</span><span class="takeaway-t">' + rich(chapter.takeaway) + '</span></p>' : '') +
    chapterFigureHtml(chapter, L) +
  '</div></header>';
  return '<section class="chapter" id="' + chapter.id + '" data-chapter="' + chapter.id + '" aria-labelledby="' + chapter.id + '-h">' +
    opener +
    '<ol class="steps">' + steps.map(function(s){ return stepHtml(s, L); }).join('') + '</ol>' +
  '</section>';
}

function storyHtml(L) {
  var intro = '';
  if (L.intro) {
    intro = '<div class="story-intro"><div class="wrap">' +
        '<div class="story-intro-t">' +
          '<h2 id="story-h">' + esc(L.intro.kicker || 'The story') + '</h2>' +
          (L.intro.how ? '<p class="story-how">' + rich(L.intro.how) + '</p>' : '') +
        '</div>' +
        '<div class="story-text">' + (L.intro.text || []).map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('') + '</div>' +
      '</div>' +
      (L.intro.jump ? '<div class="wrap"><a class="jump" href="#' + esc(L.intro.jump) + '">' +
        rich(L.intro.jump_label || 'The full story, step by step') + ic('arrow') + '</a></div>' : '') +
    '</div>';
  }
  return '<section class="story" id="story" aria-labelledby="story-h" data-tplus-anchor="' + esc(L.meta.tplus_anchor || '') + '">' +
    intro +
    '<div class="story-grid">' +
      stageHtml(L) +
      '<div class="cards">' + L.chapters.map(function (c) { return chapterHtml(c, L); }).join('') + '</div>' +
    '</div>' +
  '</section>';
}

// ---------------------------------------------------------------------------
// Reference sections
// ---------------------------------------------------------------------------

function artexHtml(L) {
  var a = L.artex || {};
  var fps = (a.fingerprints || []).map(function(f) {
    return '<li class="fp"><span class="fp-n">' + esc(f.n || '') + '</span>' +
      '<div class="fp-main"><h4 class="fp-name">' + rich(f.name) + '</h4>' +
      '<p class="fp-obs">' + rich(f.observed || '') + '</p>' +
      (f.code ? '<div class="fp-code"><p>' + rich(f.code) + '</p>' +
        (f.snippet ? '<pre class="fp-snippet"><code>' + esc(f.snippet) + '</code></pre>' : '') +
        (f.file ? '<span class="fp-file">' + rich(f.file) + '</span>' : '') +
      '</div>' : '') +
      '</div></li>';
  }).join('');
  var refs = (a.references || []).map(function(r){
    return '<li><a class="xref" href="' + esc(r.url) + '" rel="noopener">' + rich(r.label) + ic('ext') + '</a></li>';
  }).join('');
  var est = (a.established || []).map(function(e) {
    return '<li class="est est-' + esc(e.status) + '">' + rich(e.text) + '</li>';
  }).join('');
  return '<section class="sec artex" id="artex" aria-labelledby="artex-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">The tool</p><h2 id="artex-h">' + rich(a.title) + '</h2></header>' +
    '<div class="prose">' + (a.intro || []).map(function(p){ return '<p>' + rich(p) + '</p>'; }).join('') + '</div>' +
    (fps ? '<ul class="fps">' + fps + '</ul>' : '') +
    (est ? '<div class="est-list"><h3 class="sub">What is established</h3><ul class="est">' + est + '</ul></div>' : '') +
    (refs ? '<div class="refs"><h3 class="sub">References</h3><ol>' + refs + '</ol></div>' : '') +
  '</div></section>';
}



function infraHtml(L) {
  var items = (L.infrastructure || []).map(function(x) {
    var row = '<tr class="inf-row" data-id="' + esc(x.id) + '">' +
      '<td class="inf-name"><a id="addr-' + esc(x.id) + '" href="#' + esc(x.id) + '">' + esc(x.label || x.id) + '</a></td>' +
      '<td><code class="ioc-v">' + esc(x.ip) + '</code></td>' +
      '<td>' + esc(x.network || '') + '</td>' +
      '<td>' + esc(x.place || '') + '</td>' +
      '<td>' + (x.first_seen ? fmtTime(x.first_seen) + ' → ' + fmtTime(x.last_seen) : '') + '</td>' +
      '<td class="inf-role">' + rich(x.role || '') + '</td>' +
    '</tr>';
    var detail = x.detail ? '<div class="inf-detail" id="addr-detail-' + esc(x.id) + '"><p>' + rich(x.detail) + '</p>' +
      (x.jump_step ? '<a class="jump" href="#' + esc(x.jump_step) + '">' + esc(x.jump_label || '') + ic('arrow') + '</a>' : '') +
      '</div>' : '';
    return row + detail;
  }).join('');
  var cols = '<tr><th scope="col">Address</th><th scope="col">IP</th><th scope="col">Network</th><th scope="col">Location</th><th scope="col">Active</th><th scope="col">Role</th></tr>';
  return '<section class="sec infra" id="infrastructure" aria-labelledby="infra-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">Source addresses</p><h2 id="infra-h">The six addresses we can see</h2></header>' +
    '<div class="table-scroll"><table class="tbl"><caption class="vh">Source addresses</caption>' +
      '<thead>' + cols + '</thead>' +
      '<tbody>' + items + '</tbody>' +
    '</table></div>' +
  '</div></section>';
}



function linkageHtml(L) {
  var rows = (L.linkage || []).map(function(l) {
    return '<tr class="lk-row"><td>' + rich(l.link) + '</td><td><span class="lk-strength lk-' + esc(l.strength.toLowerCase()) + '">' + esc(l.strength) + '</span></td><td class="lk-ev">' + rich(l.evidence) + '</td></tr>';
  }).join('');
  var cols = '<tr><th scope="col">Link</th><th scope="col">Strength</th><th scope="col">Evidence</th></tr>';
  return '<section class="linkage-sec sec" id="linkage" aria-labelledby="linkage-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">The chain</p><h2 id="linkage-h">' + rich(L.linkage_title || '') + '</h2></header>' +
    '<p class="sub">' + rich(L.linkage_note || '') + '</p>' +
    '<div class="table-scroll"><table class="tbl"><caption class="vh">Links between addresses</caption>' +
      '<thead>' + cols + '</thead><tbody>' + rows + '</tbody>' +
    '</table></div>' +
  '</div></section>';
}

function impactHtml(L) {
  var imp = L.impact || {};
  var intro = imp.intro ? '<p class="sub">' + rich(imp.intro) + '</p>' : '';
  var groups = {};
  (imp.rows || []).forEach(function(r){ (groups[r.status] = groups[r.status] || []).push(r); });
  var statusLabel = {
    obtained: 'Obtained', read: 'Read', partial: 'Partially read',
    refused: 'Refused', untouched: 'Not touched'
  };
  var secIds = {
    obtained: 'impact-obtained', read: 'impact-read', partial: 'impact-partial',
    refused: 'impact-refused', untouched: 'impact-untouched'
  };
  var groupsHtml = Object.keys(secIds).filter(function(k){ return groups[k]; }).map(function(k) {
    var rows = groups[k].map(function(r) {
      return '<tr class="ig-row"><td class="ig-target">' + rich(r.target) + '</td><td class="ig-detail">' + rich(r.detail) + '</td></tr>';
    }).join('');
    return '<div class="igroup ' + secIds[k] + '" id="' + secIds[k] + '"><h3 class="ig-h"><span class="ig-icon ig-' + k + '"></span>' +
      esc(statusLabel[k] || k) + '</h3><div class="table-scroll"><table class="tbl ig-tbl"><caption class="vh">' + esc(statusLabel[k] || k) + '</caption>' +
      '<thead><tr><th scope="col">What was reached</th><th scope="col">Detail</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }).join('');
  var customers = imp.customers ? '<div class="customers" id="customers"><h3 class="sub">' + rich(imp.customers.title || 'For our customers') + '</h3><ul class="customers-list">' + (imp.customers.statement || []).map(function(p){ return '<li>' + rich(p) + '</li>'; }).join('') + '</ul></div>' : '';
  var terms = imp.terms ? '<div class="terms" id="impact-terms"><dl class="terms-grid">' +
    imp.terms.map(function(t){ return '<div><dt><span class="term-k">' + esc(t.term) + '</span></dt><dd>' + rich(t.plain) + '</dd></div>'; }).join('') +
    '</dl></div>' : '';
  return '<section class="sec impact" id="impact" aria-labelledby="impact-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">Impact</p><h2 id="impact-h">' + rich(imp.title || 'What was reached, and what was not') + '</h2></header>' +
    intro + groupsHtml + customers + terms +
  '</div></section>';
}

function responseHtml(L) {
  var r = L.response || {};
  var anchors = (r.anchors || []).map(function(a) {
    var t = fmtTime(a.at);
    return '<li class="anc"><span class="anc-when"><time datetime="' + esc(a.at) + '">' + t + '</time></span>' +
      '<span class="anc-label">' + esc(a.label) + '</span>' +
      (a.text ? '<span class="anc-text">' + rich(a.text) + '</span>' : '') +
    '</li>';
  }).join('');
  var root = r.root_cause ? '<div class="rc"><h3 class="sub">Root cause</h3><p>' + rich(r.root_cause.text) + '</p></div>' : '';
  var actions = (r.actions || []).map(function(a){ return '<li>' + rich(a) + '</li>'; }).join('');
  var changes = (r.changes || []).map(function(a){
    if (a && typeof a === 'object') {
      return '<li>' + (a.title ? '<b class="chg-t">' + esc(a.title) + '</b> ' : '') + rich(a.text || '') + '</li>';
    }
    return '<li>' + rich(a) + '</li>';
  }).join('');
  var quote = r.quote ? '<figure class="quote"><blockquote><p>' + rich(r.quote.text) + '</p></blockquote><figcaption>' + esc(r.quote.who || '') + '</figcaption></figure>' : '';
  var proof = r.proof ? '<p class="proof">' + rich(r.proof) + '</p>' : '';
  return '<section class="sec response" id="response" aria-labelledby="response-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">Response</p><h2 id="response-h">' + rich(r.title || 'What we did, and what changed') + '</h2></header>' +
    '<ol class="anchors">' + anchors + '</ol>' +
    root +
    (actions ? '<h3 class="sub">What we did in the first 48 hours</h3><ol class="r-actions">' + actions + '</ol>' : '') +
    (changes ? '<h3 class="sub">What has changed since</h3><ol class="r-changes">' + changes + '</ol>' : '') +
    quote + proof +
  '</div></section>';
}

function jumpLabelFor(L, chId) {
  var c = (L.chapters || []).filter(function (x) { return x.id === chId; })[0];
  return c ? (c.kicker + ': ' + c.title) : chId;
}

function lessonsHtml(L) {
  var l = L.lessons || {};
  var intro = l.intro ? '<p class="sub">' + rich(l.intro) + '</p>' : '';
  var items = (l.items || []).map(function(x, i) {
    var obj = (x && typeof x === 'object') ? x : null;
    var txt = obj ? (obj.text || obj.observed || obj.body || '') : x;
    var head = obj && obj.title ? '<b class="lsn-t">' + esc(obj.title) + '</b> ' : '';
    var jump = obj && obj.chapter
      ? '<a class="jump" href="#' + esc(obj.chapter) + '">' + esc(jumpLabelFor(L, obj.chapter)) + ic('arrow') + '</a>'
      : '';
    return '<li class="lsn"><span class="lsn-n">' + String(i+1) + '</span><div class="lsn-text">' + head + rich(txt) + jump + '</div></li>';
  }).join('');
  return '<section class="sec lessons" id="lessons" aria-labelledby="lessons-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">Lessons</p><h2 id="lessons-h">' + rich(l.title || 'What we would tell another team') + '</h2></header>' +
    intro + '<ol class="lsn-list">' + items + '</ol>' +
  '</div></section>';
}



// ---------------------------------------------------------------------------
// Indicators
// ---------------------------------------------------------------------------

function iocRowHtml(row, i) {
  var fam = row.fam || 'other';
  var seen = row.first_seen ? '<time datetime="' + esc(row.first_seen) + '">' + fmtTime(row.first_seen) + '</time>' : '';
  seen += '<span class="seen-sep"> – </span>';
  seen += row.last_seen ? '<time datetime="' + esc(row.last_seen) + '">' + fmtTime(row.last_seen) + '</time>' : '';
  var conf = row.confidence === 'high' ? '<span class="conf conf-high"><i></i><i></i><i></i>High</span>'
    : row.confidence === 'medium' ? '<span class="conf conf-med"><i></i><i></i><i></i>Medium</span>'
    : '<span class="conf conf-low"><i></i><i></i><i></i>Low</span>';
  var useLabel = { match: 'Match', correlate: 'Correlate', context: 'Context' };
  var scopeLabel = { actor: 'Actor', tool: 'Tool', context: 'Context' };
  var newTag = row.new ? '<span class="newtag">New in this version</span>' : '';
  return '<tr data-i="' + i + '" data-fam="' + esc(fam) + '" data-use="' + esc(row.use || '') + '" data-scope="' + esc(row.scope || '') + '" data-new="' + (row.new ? '1' : '0') + '" id="' + row.id + '">' +
    '<td class="c-val" data-l="Value"><code class="ioc-v">' + esc(row.value) + '</code>' + newTag +
      '<button type="button" class="copy js-only" data-copy="' + esc(row.value) + '" aria-label="Copy value">' + ic('copy') + '<span>Copy</span></button>' +
    '</td>' +
    '<td class="c-type" data-l="Type">' + esc(row.type) + '</td>' +
    '<td class="c-seen" data-l="Seen">' + seen + '</td>' +
    '<td class="c-role" data-l="Role">' + rich(row.role || '') + '</td>' +
    '<td class="c-conf" data-l="Confidence">' + conf + '</td>' +
    '<td class="c-use" data-l="Use"><span class="use use-' + esc(row.use || 'context') + '">' + esc(useLabel[row.use] || (row.use || '').replace(/^./, function(c){return c.toUpperCase();})) + '</span>' +
      '<span class="scope">' + esc(scopeLabel[row.scope] || (row.scope || '')) + '</span>' +
    '</td>' +
    '<td class="c-note" data-l="Note">' + rich(row.note || '') + '</td>' +
  '</tr>';
}

function iocControlsHtml(L) {
  // Compute family counts from the ledger
  var fams = {};
  var famLabel = { addresses: 'Addresses', agents: 'User agents', accounts: 'Accounts & e-mails', paths: 'Paths & names', behaviour: 'Behaviour', secrets: 'Secrets', other: 'Other' };
  (L.iocs || []).forEach(function(r){ var f = r.fam || 'other'; fams[f] = (fams[f] || 0) + 1; });
  var famChips = Object.keys(fams).map(function(f) {
    return '<button type="button" class="fchip" data-group="fam" data-val="' + esc(f) + '" aria-pressed="false">' +
      esc(ui(L, 'fam' + f.charAt(0).toUpperCase() + f.slice(1), famLabel[f] || f)) + '<span class="fchip-n">' + fams[f] + '</span></button>';
  }).join('');
  var useChips = ['match','correlate','context'].map(function(u) {
    return '<button type="button" class="fchip" data-group="use" data-val="' + u + '" aria-pressed="false">' +
      esc(ui(L, 'use' + u.charAt(0).toUpperCase() + u.slice(1), ({match:'Match',correlate:'Correlate',context:'Context'})[u])) + '</button>';
  }).join('');
  var scopeChips = ['actor','tool','context'].map(function(sc) {
    return '<button type="button" class="fchip" data-group="scope" data-val="' + sc + '" aria-pressed="false">' +
      esc(ui(L, 'scope' + sc.charAt(0).toUpperCase() + sc.slice(1), ({actor:'Actor',tool:'Tool',context:'Context'})[sc])) + '</button>';
  }).join('');
  var newCount = (L.iocs || []).filter(function(r){ return r.new; }).length;
  var newChip = '<button type="button" class="fchip fchip-new" data-group="new" data-val="1" aria-pressed="false">' + esc(ui(L, 'newInVersion', 'New in this version')) + '<span class="fchip-n">' + newCount + '</span></button>';
  return '<div class="ioc-controls js-only" id="ioc-controls" role="search" aria-label="Filter indicators">' +
    '<label class="ioc-search">' + ic('query') + '<span class="vh">Search indicators</span>' +
      '<input type="search" id="ioc-q" placeholder="' + esc(ui(L, 'searchPh', 'Search values, roles and notes')) + '" autocomplete="off" spellcheck="false">' +
    '</label>' +
    '<div class="fgroup" role="group" aria-label="Type"><span class="fgroup-l">' + esc(ui(L, 'fType', 'Type')) + '</span>' + famChips + '</div>' +
    '<div class="fgroup" role="group" aria-label="Use"><span class="fgroup-l">' + esc(ui(L, 'fUse', 'Use')) + '</span>' + useChips + '</div>' +
    '<div class="fgroup" role="group" aria-label="Scope"><span class="fgroup-l">' + esc(ui(L, 'fScope', 'Scope')) + '</span>' + scopeChips + '</div>' +
    '<div class="fgroup" role="group" aria-label="New"><span class="fgroup-l">' + esc(ui(L, 'fVersion', 'Version')) + '</span>' + newChip + '</div>' +
    '<div class="ioc-actions">' +
      '<span class="ioc-count" id="ioc-count" aria-live="polite">' + esc(ui(L, 'countInit', 'Showing')) + ' ' + (L.iocs || []).length + ' / ' + (L.iocs || []).length + '</span>' +
      '<span class="ioc-btns">' +
        '<button type="button" class="btn" id="ioc-copy">' + ic('copy') + esc(ui(L, 'copyVisible', 'Copy visible values')) + '</button>' +
        '<button type="button" class="btn" id="ioc-csv">' + ic('down') + esc(ui(L, 'downloadCsv', 'Download CSV')) + '</button>' +
        '<button type="button" class="btn" id="ioc-json">' + ic('down') + esc(ui(L, 'downloadJson', 'Download JSON')) + '</button>' +
      '</span>' +
      '<button type="button" class="btn" id="ioc-reset">' + ic('query') + esc(ui(L, 'reset', 'Reset')) + '</button>' +
    '</div>' +
  '</div>';
}

function iocTableHtml(L) {
  var iocs = L.iocs || [];
  var rows = iocs.map(function(r, i){ return iocRowHtml(r, i); }).join('');
  function lg(k, fb) { return esc(ui(L, k, fb)); }
  return '<section class="sec indicators" id="indicators" aria-labelledby="indicators-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">' + lg('indicatorsKicker', 'Indicators') + '</p>' +
      '<h2 id="indicators-h">' + lg('indicatorsTitle', 'Indicators and detection ideas') + '</h2></header>' +
    '<div class="ioc-legend"><dl class="ioc-l-legend">' +
      '<div><dt><span class="use">' + lg('useMatch', 'Match') + '</span></dt><dd>' + lg('useMatchD', 'Block it or alert immediately.') + '</dd></div>' +
      '<div><dt><span class="use">' + lg('useCorrelate', 'Correlate') + '</span></dt><dd>' + lg('useCorrelateD', 'One signal is weak. Look for the pattern, not a single value.') + '</dd></div>' +
      '<div><dt><span class="use">' + lg('useContext', 'Context') + '</span></dt><dd>' + lg('useContextD', 'Shared or public things the attacker happened to use.') + '</dd></div>' +
      '<div><dt><span class="scope">' + lg('scopeActor', 'Actor') + '</span></dt><dd>' + lg('scopeActorD', 'Tied to the attacker.') + '</dd></div>' +
      '<div><dt><span class="scope">' + lg('scopeTool', 'Tool') + '</span></dt><dd>' + lg('scopeToolD', 'Produced by the tool. Expect it wherever the same software is pointed at another target.') + '</dd></div>' +
      '<div><dt><span class="scope">' + lg('scopeContext', 'Context') + '</span></dt><dd>' + lg('scopeContextD', 'Shared or public things the attacker happened to use.') + '</dd></div>' +
    '</dl></div>' +
    iocControlsHtml(L) +
    '<div class="table-scroll ioc-scroll"><table class="tbl ioc-table" id="ioc-table"><caption class="vh">' + lg('indicatorsKicker', 'Indicators') + '</caption>' +
      '<thead><tr>' +
        '<th scope="col">' + lg('thValue', 'Value') + '</th>' +
        '<th scope="col">' + lg('thType', 'Type') + '</th>' +
        '<th scope="col">' + lg('thSeen', 'First / last seen (UTC)') + '</th>' +
        '<th scope="col">' + lg('thRole', 'Role') + '</th>' +
        '<th scope="col">' + lg('thConfidence', 'Confidence') + '</th>' +
        '<th scope="col">' + lg('thUseScope', 'Use / scope') + '</th>' +
        '<th scope="col">' + lg('thNote', 'Note') + '</th>' +
      '</tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
    '</table></div>' +
    '<p class="ioc-empty" id="ioc-empty" hidden>' + lg('iocEmpty', 'No indicator matches these filters.') + '</p>' +
  '</div></section>';
}

// ---------------------------------------------------------------------------
// Method / limits / revisions
// ---------------------------------------------------------------------------

function methodHtml(L) {
  var lim = L.limits || {};
  var items = (lim.items || []).map(function(x){ return '<li>' + rich(x) + '</li>'; }).join('');
  var method = (lim.method || []).map(function(x){ return '<p>' + rich(x) + '</p>'; }).join('');
  var revs = (lim.revisions || []).map(function(r) {
    return '<li class="rev-item"><span class="rev-l">' + esc(r.version) + '</span>' +
      '<time class="rev-d" datetime="' + esc(r.date) + '">' + fmtDateLabel(r.date) + '</time>' +
      '<span class="rev-t">' + rich(r.summary) + '</span></li>';
  }).join('');
  return '<section class="sec method" id="method" aria-labelledby="method-h"><div class="wrap">' +
    '<header class="sec-head"><p class="kicker">Method and limits</p><h2 id="method-h">' + rich(lim.title || 'What we could not establish') + '</h2></header>' +
    '<ol class="limits">' + items + '</ol>' +
    '<div class="method-grid">' +
      '<section aria-labelledby="how-h"><h3 class="sub" id="how-h">Method</h3><div class="prose">' + method + '</div></section>' +
      '<section aria-labelledby="rev-h"><h3 class="sub" id="rev-h">Revisions</h3>' +
        (revs ? '<ol class="rev-log"><li class="rev-item rev-now"><span class="rev-l">Current</span><span class="rev-t">v' + esc(L.meta.version) + '</span><span class="rev-d">' + fmtDateLabel(L.meta.published) + '</span></li>' + revs + '</ol>' : '') +
      '</section>' +
    '</div>' +
  '</div></section>';
}

// ---------------------------------------------------------------------------
// Help dialog + footer
// ---------------------------------------------------------------------------

function helpDialogHtml(L) {
  var keys = [
    ['j', 'Next step'], ['k', 'Previous step'], ['e', 'Toggle the current step’s evidence'],
    ['g', 'Jump to a chapter (press g, then 0–' + (L.chapters.length - 1) + ')'], ['?', 'Show this help'], ['Esc', 'Close help']
  ];
  var rows = keys.map(function(k) {
    return '<tr><th scope="row"><kbd>' + esc(k[0]) + '</kbd></th><td>' + esc(k[1]) + '</td></tr>';
  }).join('');
  return '<dialog id="help" class="help js-only" aria-labelledby="help-h"><div class="help-in">' +
    '<h2 id="help-h">Keyboard shortcuts</h2>' +
    '<table class="help-t">' + rows + '</table>' +
    '<p class="help-note">Shortcuts only fire when the page itself has focus, not when you are typing in a search box. The story stays readable without them.</p>' +
    '<button type="button" class="btn js-help-close">Close</button>' +
  '</div></dialog>';
}

function footerHtml(L) {
  var m = L.meta;
  var glossary = (L.glossary || []).map(function(g) {
    return '<div class="gl-item"><dt>' + esc(g.term) + '</dt><dd>' + rich(g.plain) + '</dd></div>';
  }).join('');
  return '<footer class="site-footer js-only"><div class="wrap">' +
    '<h2 class="eyebrow">Glossary</h2>' +
    '<dl class="glossary">' + glossary + '</dl>' +
    '<p class="foot-print js-only">This report was prepared for public disclosure. Every figure, time and address is a fact we can show. Where we could not establish something, we say so. Nothing in this report is a guess presented as fact.</p>' +
    '<p class="foot-org">' + esc(m.byline_org || '') + '</p>' +
  '</div></footer>';
}

// ---------------------------------------------------------------------------
// Top-level assembler
// ---------------------------------------------------------------------------

function mainHtml(L) {
  return '<main id="main">' +
    openingHtml(L) +
    summaryHtml(L) +
    tocHtml(L) +
    storyHtml(L) +
    artexHtml(L) +
    infraHtml(L) +
    linkageHtml(L) +
    impactHtml(L) +
    responseHtml(L) +
    lessonsHtml(L) +
    iocTableHtml(L) +
    methodHtml(L) +
  '</main>';
}

function bodyHtml(L) {
  return SPRITE +
    '<div class="skip"><a href="#main">' + esc(ui(L, 'skip', 'Skip to the report')) + '</a></div>' +
    headerHtml(L) +
    ribbonHtml(L) +
    mainHtml(L) +
    footerHtml(L) +
    helpDialogHtml(L) +
    '<div class="toast js-only" id="toast" role="status" aria-live="polite"></div>';
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Render the full self-contained HTML document for the given ledger.
 * @param {object} L  Ledger object (see DEFAULT_DATA).
 * @returns {string} Complete HTML5 document.
 */
function withLogo(L, o) {
  if (!o || (o.logo === undefined && o.brandName === undefined)) { return L; }
  var copy = {};
  for (var k in L) { if (Object.prototype.hasOwnProperty.call(L, k)) { copy[k] = L[k]; } }
  copy.meta = {};
  for (var j in L.meta) { if (Object.prototype.hasOwnProperty.call(L.meta, j)) { copy.meta[j] = L.meta[j]; } }
  if (o.logo !== undefined) { copy.meta.logo = o.logo; }
  if (o.brandName !== undefined) { copy.meta.brand_name = o.brandName; }
  return copy;
}

function renderSecurityReport(data, opts) {
  var o = opts || {};
  var pair = data && data.en && data.zh ? data : { en: (data || DEFAULT_DATA), zh: null };
  var EN = withLogo(pair.en || DEFAULT_DATA, o);
  var ZH = pair.zh ? withLogo(pair.zh, o) : null;

  var enBody = bodyHtml(EN);
  var zhBody = ZH ? bodyHtml(ZH) : null;
  var body = zhBody ? annotateBody(enBody, zhBody) : enBody;

  var enJson = JSON.stringify(EN, null, 1).replace(/</g, '\\u003c');
  var altScript = zhBody
    ? '<script id="ledger-alt" type="application/json">\n' + JSON.stringify(ZH, null, 1).replace(/</g, '\\u003c') + '\n</script>\n'
    : '';

  var doc = '<!DOCTYPE html>\n' +
    '<html lang="' + esc((EN.meta && EN.meta.lang) || 'en') + '" data-theme="light" class="no-js"' +
      (zhBody ? ' data-bilingual="en zh"' : '') + '>\n' +
    '<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:">\n' +
    '<title>' + esc((EN.meta && EN.meta.title) || 'Security incident report') + '</title>\n' +
    '<style>\n' + CSS + '\n</style>\n' +
    '<script id="ledger" type="application/json">\n' + enJson + '\n</script>\n' +
    altScript +
    '</head>\n' +
    '<body class="ir-body">\n' +
    body +
    '\n<script>\n' + JS_INIT + '\n</script>\n' +
    '<script>\n' + JS_MAIN + '\n</script>\n' +
    '</body>\n' +
    '</html>';
  return doc;
}

export { renderSecurityReport, DEFAULT_DATA };


// DEFAULT_DATA

const DEFAULT_DATA = {
 "meta": {
  "kicker": "Bitrise security incident report · October–November 2026",
  "title": "Anatomy of an AI-driven attack",
  "headline": "Over 25 days an autonomous AI hacking platform probed Bitrise while posing as an authorized penetration test, came back, got in, and was shut out. This is what it did, step by step, and how we stopped it.",
  "subtitle": "An evidence-graded account: how it got in, what it reached, what it did not, how we shut it out, and what every defender should look for.",
  "version": "1.6",
  "published": "2026-11-19",
  "classification": "TLP:CLEAR · public · share freely",
  "author": {
   "name": "Arpad Kun",
   "title": "VP of Engineering and Infrastructure, Bitrise"
  },
  "contact": "security@bitrise.io",
  "tplus_anchor": "2026-11-13T11:46:48Z",
  "time_note": "All times are UTC.",
  "status_line": "Bitrise is safe to use. The attack path is closed, every production secret and credential we manage was rotated, and we keep watching.",
  "title_sub": "What ARTEX looks like in action",
  "coauthors": [
   {
    "name": "Imre Szvorenyi",
    "title": "Information Security Engineer, Bitrise"
   }
  ],
  "ai_note": "AI helped us write this report and build its visuals. The claims, the timeline and the findings were checked by people: our engineers and security engineers. In the age of AI-accelerated attacks, we use AI tools in the response too, so we can report quickly.",
  "byline_org": "Bitrise",
  "ai_lead": "Checked by people. Written with AI help.",
  "ai_tag": "Checked by people · written with AI help",
  "ai_evidence": "Open Evidence under any step to see the log lines behind it.",
  "status": "Bitrise is safe to use. The attack path is closed, every production secret and credential we manage was rotated, and we keep watching.",
  "authors": [
   {
    "name": "Arpad Kun",
    "title": "VP of Engineering and Infrastructure, Bitrise"
   },
   {
    "name": "Imre Szvorenyi",
    "title": "Security Engineering, Bitrise"
   }
  ],
  "window": {
   "start": "2026-10-25T01:43:00Z",
   "end": "2026-11-18T21:19:55Z"
  },
  "actors": {
   "attacker": "Attacker",
   "bitrise": "Bitrise"
  }
 },
 "summary": {
  "audiences": [
   {
    "id": "customers",
    "label": "If you are a Bitrise customer",
    "points": [
     "Bitrise is safe to use. The path used in this attack no longer exists.",
     "Most of what the attacker accessed was Bitrise’s own. Files in 15 customer workspaces were accessed without authorization: 1 code-signing certificate file (the attacker could not access the password needed to open it), 1 provisioning profile and 13 diagnostic build logs from May 2026. All 15 customers were contacted immediately. Separately, the attacker read a contact list from Employee Hub, an internal Bitrise dashboard: 150 contact email addresses with customer names and trial or renewal dates. Of the addresses, 92 belong to individuals, 52 are shared team mailboxes and 6 could not be classified. No customer workspace was accessed this way. We have notified, or are notifying, those customers where required.",
     "For every other workspace, our file-level analysis found no evidence of the customer’s secrets, code-signing files, build artifacts or source code in what the attacker accessed. Our logs show no access, and no attempted access, to the store that holds customer secrets.",
     "As a precaution we still recommend rotating the secrets, tokens and certificates you store in Bitrise and reconnecting GitHub. Protected Secret Masked Review shows the last four characters of each secret to help you find them."
    ],
    "link": {
     "label": "What was reached, and what was not",
     "target": "#impact"
    }
   },
   {
    "id": "defenders",
    "label": "If you defend another company",
    "points": [
     "This is what an ARTEX-class attack looks like from the receiving end, with exact times, user agents, account names and addresses.",
     "Three fingerprints identify the tool: the client string `norma/0.4`, things named `i<number>` (`i871-probe`, `i3694canary`), and traffic that announces an “authorized pentest” nobody ordered.",
     "The door was a forgotten account. The damage came from long-lived keys sitting in CI secrets and infrastructure state. The irony of a CI company being breached through a CI bot. We learned."
    ],
    "link": {
     "label": "Indicators and detection ideas",
     "target": "#indicators"
    }
   },
   {
    "id": "everyone",
    "label": "If you want the short version",
    "points": [
     "The techniques were familiar: a forgotten account, secrets that could be revealed, long-lived keys. What stood out was the speed: stolen keys were in use within minutes of being found, and the automation kept probing through the night.",
     "Due to the speed of the spread, Arpad Kun, our VP of Engineering and Infrastructure, made the call: shut the platform down, rotate every production secret and credential we manage rather than only those known to be affected, and rebuild from trusted sources.",
     "In the era of AI-accelerated attacks we need AI-accelerated defense. We now run AI agents that watch activity in real time and investigate what they see. The time of the Defense Agents has arrived."
    ],
    "link": {
     "label": "What we changed",
     "target": "#response"
    }
   }
  ],
  "paragraphs": [
   "Between October 25 and November 18, 2026, an operator pointed ARTEX, an open-source AI penetration-testing platform, at Bitrise. Its agents spent three days in October mapping our public surface under user agents that claimed to be an “authorized pentest”. On November 12 they came back as an ordinary customer, ran their own builds and tested whether one customer could reach another’s files. They could not.",
   "The decisive step came on November 13 at 11:46:48 UTC: a sign-in to a dormant internal test bot account that had no two-factor authentication and still belonged to an internal workspace. Less than eleven minutes later the agents were using cloud keys that belong to that workspace’s projects, and over the next ten hours they chained one credential into the next: Bitrise’s own signing files, source code, infrastructure state and build logs.",
   "We detected suspicious activity at 16:32 UTC, started a platform-wide shutdown at 20:26 UTC and switched the platform off at 20:34 UTC. The last successful cloud call with a stolen key was recorded at 21:57:50 UTC. We then revoked all 919 of our cloud service-account keys, rotated every production secret and credential we manage, and rebuilt our build infrastructure from trusted sources: thousands of servers in three data centers.",
   "When the attacker returned on November 18 and replayed the attack with what it had stolen, every attempt to read anything was refused. We watched it live."
  ]
 },
 "kpis": [
  {
   "id": "k_days",
   "value": "25 days",
   "label": "from the first probe to the last knock",
   "derivation": "First request from 95.40.73.129 on Oct 25, 01:43 UTC; last request from 118.100.234.120 on Nov 18, 21:19:55 UTC."
  },
  {
   "id": "k_first_key",
   "value": "10 min 37 s",
   "label": "from the sign-in to the dormant account to the first cloud key in use",
   "derivation": "Sign-in recorded 11:46:48 UTC; first cloud API call from the attacker’s address with a service-account key 11:57:25 UTC (Nov 13). The key is linked to the secrets revealed minutes earlier by timing: secret values are not logged."
  },
  {
   "id": "k_shutdown",
   "value": "3 h 54 min",
   "label": "from detecting suspicious activity to starting a platform-wide shutdown",
   "derivation": "Suspicious activity detected and investigation initiated 16:32 UTC; shutdown started 20:26 UTC (Nov 13), 8 h 39 min after the sign-in. The platform was switched off at 20:34 UTC."
  },
  {
   "id": "k_window",
   "value": "10 h 11 min",
   "label": "from that sign-in to the last recorded successful call with a stolen cloud key",
   "derivation": "From the sign-in at 11:46:48 UTC to the last successful cloud API call recorded from the attacker’s addresses at 21:57:50 UTC (Nov 13)."
  },
  {
   "id": "k_cloud",
   "value": "8,725",
   "label": "cloud audit-log entries from the attacker’s addresses through Nov 14, across 72 identities",
   "derivation": "Google Cloud audit logs swept across every project for the attacker’s source addresses: 8,725 entries, 5,662 successful; 72 identities tried, 18 with at least one successful call. A separate search for Nov 18 found 19 more requests, all denied."
  },
  {
   "id": "k_return",
   "value": "0",
   "label": "successful reads of secrets, buckets or apps when it came back on Nov 18",
   "derivation": "55 minutes, 19 cloud requests all denied, 9 sign-in attempts all refused. One new sign-up was created, never confirmed, and banned."
  }
 ],
 "infrastructure": [
  {
   "id": "a_hk",
   "ip": "95.40.73.129",
   "network": "Amazon Web Services (AS16509)",
   "place": "Hong Kong",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Discovery and tests",
   "detail": "36,698 requests in three days: scanning, throw-away accounts, share-link harvesting, the first SSRF.",
   "confidence": "high",
   "jump_step": "s01",
   "jump_label": "First appears in step 1"
  },
  {
   "id": "a_de",
   "ip": "185.197.251.16",
   "network": "Contabo GmbH",
   "place": "Germany",
   "first_seen": "2026-10-30T19:01:33Z",
   "last_seen": "2026-10-30T21:09:00Z",
   "role": "Noise",
   "detail": "11 probe-named sign-ups in two hours and nothing else. We assess it as noise generation.",
   "confidence": "low",
   "jump_step": "s07",
   "jump_label": "First appears in step 8"
  },
  {
   "id": "a_cn",
   "ip": "60.173.247.xxx",
   "network": "China Telecom, CHINANET Anhui (AS4134)",
   "place": "China",
   "first_seen": "2026-11-04T06:35:49Z",
   "last_seen": "2026-11-04T06:36:21Z",
   "role": "Possibly related",
   "detail": "7 sign-ups in 32 seconds, six named probe<digits>, never used. Linked by naming and timing only.",
   "confidence": "low",
   "jump_step": "s08",
   "jump_label": "First appears in step 9"
  },
  {
   "id": "a_my",
   "ip": "118.100.234.120",
   "network": "TM Technology Services (AS4788)",
   "place": "Kuala Lumpur, Malaysia",
   "first_seen": "2026-11-10T10:30:00Z",
   "last_seen": "2026-11-18T21:19:55Z",
   "role": "Arrived as a customer",
   "detail": "A subscriber-type address: the sign-up, the builds, 48,084 requests on Nov 12 (much of it fuzzing), the first stolen key, and the return on Nov 18.",
   "confidence": "high",
   "jump_step": "s09",
   "jump_label": "First appears in step 10"
  },
  {
   "id": "a_us",
   "ip": "74.211.97.67",
   "network": "Cluster Logic Inc (CL-1210), AS25820",
   "place": "Los Angeles, United States",
   "first_seen": "2026-11-12T19:13:00Z",
   "last_seen": "2026-11-14T19:47:00Z",
   "role": "Operations",
   "detail": "The sign-in to the dormant account and most of the stolen-credential use: web, API, Google Cloud, GitHub, Google Workspace.",
   "confidence": "high",
   "jump_step": "s18",
   "jump_label": "First appears in step 19"
  },
  {
   "id": "a_us2",
   "ip": "74.82.199.230",
   "network": "Cluster Logic Inc (CL-1210)",
   "place": "United States",
   "first_seen": "2026-11-14T16:27:00Z",
   "last_seen": "2026-11-14T16:29:00Z",
   "role": "One late sign-up",
   "detail": "A single account created after the main address was blocked. Linked by hosting provider only.",
   "confidence": "low",
   "jump_step": "s75",
   "jump_label": "First appears in step 60"
  }
 ],
 "linkage": [
  {
   "link": "95.40.73.129 ↔ 118.100.234.120",
   "strength": "Strong",
   "evidence": "On Nov 12 the Kuala Lumpur address reopened public install-page links for 11 apps. All 11 were among the 70 the Hong Kong address had used on Oct 25. The links contain hashes that cannot be guessed, so both held the same list."
  },
  {
   "link": "118.100.234.120 ↔ 74.211.97.67",
   "strength": "Strong",
   "evidence": "The first request ever seen from the Los Angeles address used the attacker’s own app and token, and the attacker account’s recorded sign-in address changed from one (last at 18:49:47 UTC on Nov 12) to the other (from 19:19:43 UTC)."
  },
  {
   "link": "All three",
   "strength": "Moderate",
   "evidence": "The rare client `norma/0.4` on all three; the same `curl/7.88.1`, `Python-urllib/3.12` and ffuf v2.3.0; the same primary target; and `i<number>` naming in user agents, canary paths, workflow names and, on Nov 18, an account name."
  },
  {
   "link": "74.211.97.67 ↔ 74.82.199.230",
   "strength": "Weak",
   "evidence": "Same hosting provider and network owner. Nothing else."
  },
  {
   "link": "185.197.251.16 and 60.173.247.xxx",
   "strength": "Weak",
   "evidence": "Probe-style account names and timing between the October and November activity. No shared tooling, links or credentials were observed."
  }
 ],
 "artex": {
  "title": "The tool behind it: ARTEX",
  "intro": [
   "ARTEX is an open-source platform that turns large language models into a team of penetration testers. A planner agent breaks a goal into “intents”; worker agents each take one intent, run real tools against the target and write back what they found; the planner reads the results and issues new intents. The operator sets a goal and can walk away.",
   "It was built for authorized testing. Its developer took the project closed-source in autumn 2026, but public forks keep it available, and Check Point Research has documented more than 1,600 live ARTEX servers and several criminal campaigns run with it.",
   "We name the tool because the evidence is unusually direct. Three things we saw in our logs match lines in ARTEX’s public source code that anyone can read."
  ],
  "fingerprints": [
   {
    "n": 1,
    "name": "The client string",
    "observed": "A rare HTTP client, `norma/0.4`, fetched documentation pages from all three main source addresses: 8 times from Hong Kong, 5 from Kuala Lumpur, 38 from Los Angeles.",
    "code": "ARTEX’s agents are built on an SDK called norma. Its web-fetch tool hard-codes the header.",
    "snippet": "req.Header.Set(\"user-agent\", \"norma/0.4\")",
    "file": "norma · tool/webfetch.go, line 188",
    "hunt": "A user agent containing `norma/0.4` is a strong lead: it is the default of the norma agent SDK. Check what else that source did."
   },
   {
    "n": 2,
    "name": "The serial numbers",
    "observed": "Things the attacker created carried a small `i` and a number: user agent `pentest-probe-i5938/1.0`, canary path `/_i6084_probe_missing`, CI apps and workflows `i871-probe`, `i1170certs`, `i1246net`, `i1655nodeopt`, and on Nov 18 the account `i3694canary`.",
    "code": "Each ARTEX worker handles one intent and runs in a working directory named after it. The names we saw fit a model naming what it creates after the folder it works in; that reading is ours.",
    "snippet": "dir = filepath.Join(dir, \"i\"+strconv.FormatInt(intentID, 10))",
    "file": "ARTEX · agent/worker.go, line 325 (session name `exp<N>-worker-i<intent>`, line 107)",
    "hunt": "New accounts, CI jobs, hostnames or paths named `i<3–5 digits>` plus a word such as probe, canary, certs or net."
   },
   {
    "n": 3,
    "name": "The polite introduction",
    "observed": "In October the scanner rotated through user agents such as `authorized-pentest/bitrise-readonly`, `bitrise-pentest-probe/1.0 (authorized read-only)` and `authorized-security-research`. Nobody had authorized anything.",
    "code": "ARTEX’s default system prompt tells every agent that it belongs to an authorized test. The labels we saw fit agents that take that at face value. The prompt is a default and can be edited.",
    "snippet": "You are an \"executor\" (work agent) of a network-security platform's authorized penetration testing system.",
    "file": "ARTEX · agent/worker.go, line 257 (also planner.go line 410, promptcatalog.go line 35)",
    "hunt": "User agents that contain your company name next to “pentest”, “probe”, “authorized” or “research” when no test is scheduled."
   }
  ],
  "behaviour": [
   {
    "ours": "The first thing requested after the stolen sign-in, 1 minute 48 seconds in, was an Apple provisioning profile, then a signing certificate. The first bulk download with a stolen cloud key was Apple signing files.",
    "published": "Check Point Research describes an ARTEX campaign whose stated goal was Apple `.p12` signing certificates and provisioning profiles for resale."
   },
   {
    "ours": "The “customer” phase came from a Malaysian subscriber address; the same session then moved to a rented server in Los Angeles.",
    "published": "Operators often route their agents through residential proxies to get around blocks."
   },
   {
    "ours": "Common tools with their default client strings (curl, ffuf, Python’s standard HTTP clients), in activity that ran through days and nights.",
    "published": "Observed ARTEX instances ran default configurations and default tools, almost fully autonomously after the operator set a goal."
   }
  ],
  "clock": {
   "title": "The numbers as a rough clock",
   "grade": "correlated",
   "text": [
    "ARTEX stores its agents’ plans (“intents”), facts and findings as rows in one table, numbered by a counter that only goes up. An intent’s number is its row number. Because the agents leaked those numbers into names, we can read the counter at eleven moments.",
    "Between the first build app on Nov 12 at 15:06:39 UTC (`i871`) and a workflow on Nov 13 at 19:58:19 UTC (`i1655`) the counter advanced by 784 in 28 hours 52 minutes: on average one new row about every 2.2 minutes, through the night. A row can be a plan, a fact or a finding, so this shows how busy the tool was, not how many attacks it launched.",
    "The October numbers (5938, 6084) are higher than the November ones. That is consistent with October and November running from separate or reinstalled ARTEX databases, which would fit the Hong Kong address being a separate discovery-and-test deployment. The deployment history is not established."
   ],
   "caveat": "This is our reading of public source code, not of an ARTEX log. The counter is shared by every record type and belongs to one ARTEX installation, not to one target, so it is an upper bound on activity aimed at Bitrise.",
   "points": [
    {
     "id": 5938,
     "at": "2026-10-25T01:43:00Z",
     "precision": "range",
     "label": "user agent pentest-probe-i5938/1.0",
     "series": "oct"
    },
    {
     "id": 6084,
     "at": "2026-10-25T21:33:00Z",
     "precision": "minute",
     "label": "SSRF canary /_i6084_probe_missing",
     "series": "oct"
    },
    {
     "id": 871,
     "at": "2026-11-12T15:06:39Z",
     "precision": "second",
     "label": "CI app i871-probe",
     "series": "nov"
    },
    {
     "id": 901,
     "at": "2026-11-12T15:28:32Z",
     "precision": "second",
     "label": "CI apps i901a, i901b",
     "series": "nov"
    },
    {
     "id": 1040,
     "at": "2026-11-12T18:00:05Z",
     "precision": "second",
     "label": "workflow i1040probe",
     "series": "nov"
    },
    {
     "id": 1170,
     "at": "2026-11-12T18:03:57Z",
     "precision": "second",
     "label": "workflows i1170certs, i1170den",
     "series": "nov"
    },
    {
     "id": 1222,
     "at": "2026-11-12T18:30:00Z",
     "precision": "second",
     "label": "workflow i1222",
     "series": "nov"
    },
    {
     "id": 1246,
     "at": "2026-11-12T18:42:44Z",
     "precision": "second",
     "label": "workflow i1246net",
     "series": "nov"
    },
    {
     "id": 1294,
     "at": "2026-11-12T19:19:48Z",
     "precision": "second",
     "label": "workflow i1294probe",
     "series": "nov"
    },
    {
     "id": 1655,
     "at": "2026-11-13T19:58:19Z",
     "precision": "second",
     "label": "workflow i1655nodeopt",
     "series": "nov"
    },
    {
     "id": 3694,
     "at": "2026-11-18T21:05:01Z",
     "precision": "second",
     "label": "account i3694canary",
     "series": "nov"
    }
   ],
   "slope_label": "one new row about every 2.2 minutes"
  },
  "established": [
   {
    "status": "established",
    "text": "The traffic was produced by ARTEX or software derived from it and its norma agent SDK."
   },
   {
    "status": "observed",
    "text": "ARTEX is a project of Chinese origin; the earliest browser session reported a China Standard Time (UTC+8) time-zone setting; one possibly related sign-up burst came from a China Telecom address. These are observations about a tool, a browser setting and an address."
   },
   {
    "status": "not_established",
    "text": "Which language model drove the agents."
   },
   {
    "status": "not_established",
    "text": "Who the operator is, or where they are. An address is not a person."
   }
  ],
  "references": [
   {
    "label": "Check Point Research, “Hacking on Autopilot: Inside ARTEX Cybercrime Campaigns” (2026)",
    "url": "https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/"
   },
   {
    "label": "ARTEX source code, public fork inspected Nov 18, 2026 (commit 65045efa)",
    "url": "https://github.com/BaaRai/ARTEX"
   },
   {
    "label": "norma agent SDK source code (commit 4f5684e5)",
    "url": "https://github.com/Autumn-27/norma"
   }
  ],
  "context_cost": "For scale: Check Point Research estimates that the ARTEX campaigns it examined cost their operators between $145 and $1,500 in model usage. We did not establish what this one cost."
 },
 "impact": {
  "title": "What was reached, and what was not",
  "intro": "Counts are operations recorded in logs (requests, object reads) unless we say files. “Upper bound” means the log cannot tell an empty answer from a full one.",
  "rows": [
   {
    "target": "Files in 15 customer workspaces",
    "status": "obtained",
    "owner": "customers",
    "detail": "1 code-signing certificate file (the attacker could not access the password needed to open it), 1 provisioning profile and 13 diagnostic build logs from May 2026. The logs contain short snippets of source or test code, a few lines at a time; one contained a credential and another an email address. All 15 customers were contacted immediately."
   },
   {
    "target": "Customer contact list from an internal dashboard",
    "status": "read",
    "owner": "customers",
    "detail": "A list shown on Employee Hub, an internal Bitrise dashboard where we highlight customers we are proud to work with, was read with the dashboard’s access key. It has 150 entries, each with a customer name and account ID, one contact email address, a trial or renewal date and, where assigned, the names of the Bitrise staff who manage the account. Of the email addresses, 92 belong to individuals, 52 are shared team mailboxes and 6 could not be classified. No passwords, secrets, code-signing files, source code or build data, and no customer workspace was accessed. We have notified, or are notifying, the customers on the list where required; some notices are required to be sent by paper mail."
   },
   {
    "target": "Bitrise’s own Apple and Android signing files",
    "status": "obtained",
    "owner": "bitrise",
    "detail": "Up to 81 of Bitrise’s own Apple signing files (certificates and provisioning profiles) downloaded from cloud storage: 41 from one bucket and 40 from its backup. With the exception of one app, these are sandbox and test certificates used for automation testing, not for production apps. App Store Connect API keys and Android keystores were also read, and certificate passphrases were read from our CI secrets. The attacker also sent certificate and profile list requests through the application. A list request is answered even when an app has no such files, so those requests are not a count of files. Our file-level analysis shows which files were fetched; the two customer files it found are in the first row."
   },
   {
    "target": "Bitrise’s own CI secrets",
    "status": "obtained",
    "owner": "bitrise",
    "detail": "Secret values returned for up to 385 of Bitrise’s own internal apps (upper bound) through the web interface and API, using the bot account and then an engineer’s API token. These secrets were not marked protected: they were masked, but an account with access could still reveal them."
   },
   {
    "target": "Google Cloud",
    "status": "read",
    "owner": "bitrise",
    "detail": "8,725 audit entries from the attacker’s addresses through Nov 14, 5,662 successful, across 72 identities (18 with at least one successful call). For the first three identities the recorded calls were reads, listings and project lookups, with no create, update, delete or permission-change calls."
   },
   {
    "target": "Cloud secret store",
    "status": "read",
    "owner": "bitrise",
    "detail": "These are Bitrise’s infrastructure secrets in Google Secret Manager. Audit logs show 44 secrets read in a sandbox project (123 reads). All 44 were credentials of the sandbox environment; none was a production secret. Separately, in one production project where read logging was not enabled at the time, monitoring metrics count 46 successful reads by the organisation-wide key; the names of those secrets are not available. We treated every secret we manage as exposed and rotated it."
   },
   {
    "target": "Infrastructure state (Terraform)",
    "status": "obtained",
    "owner": "bitrise",
    "detail": "236 production state files and 5 staging ones downloaded. Every secret inside them was treated as exposed and rotated."
   },
   {
    "target": "Source code",
    "status": "obtained",
    "owner": "bitrise",
    "detail": "28 private Bitrise repositories cloned, mostly deployment configurations. One push was attempted; it changed nothing."
   },
   {
    "target": "Bitrise’s own build logs and build-machine logs",
    "status": "obtained",
    "owner": "bitrise",
    "detail": "About 870 build logs from Bitrise’s own internal apps, and 1,535 log archives from our build machines. The machine logs are operational records: they mention customers by name or ID in places, but contain no customer confidential data. Build logs can contain secrets that were not masked. No customer logs are counted in this row."
   },
   {
    "target": "GitHub Apps",
    "status": "partial",
    "owner": "bitrise",
    "detail": "The private keys of two GitHub Apps were used to authenticate: an internal App, through a test key read from a sandbox project, and the Bitrise GitHub App. For the Bitrise GitHub App the only window in which tokens could have been created was 20:46:15–20:53:12 UTC (7 minutes) on Nov 13. We have no indication that any customer repository was accessed through the App."
   },
   {
    "target": "Employee calendar and directory",
    "status": "read",
    "owner": "bitrise",
    "detail": "61 API calls through one employee’s OAuth grant for an internal app: calendar entries, the staff directory and two internal sign-up sheets. The Google Workspace login reports we reviewed show no sign-in from the attacker’s addresses."
   },
   {
    "target": "Other customers’ files through the API",
    "status": "refused",
    "owner": "customers",
    "detail": "The attacker’s own account asked for code-signing files of six apps in other tenants. Every request was refused (HTTP 404)."
   },
   {
    "target": "The store that holds customer secrets",
    "status": "untouched",
    "owner": "customers",
    "detail": "Our logs show no access and no attempted access."
   },
   {
    "target": "Control planes",
    "status": "refused",
    "owner": "bitrise",
    "detail": "The build-agent control plane, a second cloud provider, the deployment controller, device management and the internal certificate authority were all tried with stolen or forged credentials. None gave it control. One device-management enrolment profile was fetched; the device and command APIs refused."
   },
   {
    "target": "Integrity of our code and releases",
    "status": "untouched",
    "owner": "bitrise",
    "detail": "We found no change. One push was attempted and no branch moved. Release-related storage was read and listed; we found no attempt to modify it. The code itself was copied: see “Source code” above."
   }
  ],
  "customers": {
   "title": "Customer impact",
   "statement": [
    "Most of what the attacker accessed was Bitrise’s own: internal credentials, some of our repositories, and operational records such as infrastructure configuration and build-machine logs. Those records mention customers by name or ID in places, but contain no customer confidential data.",
    "Files in 15 customer workspaces were accessed without authorization. The attacker downloaded 1 code-signing certificate file, but could not access the password needed to open it; 1 provisioning profile; and 13 diagnostic build logs from May 2026 containing short snippets of source or test code, a few lines at a time. One log contained a credential, and another an email address.",
    "All 15 customers were contacted immediately. For every other workspace, our file-level analysis found no evidence of the customer’s secrets, code-signing files, build artifacts or source code in what the attacker accessed.",
    "Separately, the attacker read a customer contact list that is shown on Employee Hub, an internal Bitrise dashboard where we highlight customers we are proud to work with. It has 150 entries, each with a customer name and account ID, one contact email address, a trial or renewal date and, where assigned, the names of the Bitrise staff who manage the account. Of the email addresses, 92 belong to individuals, 52 are shared team mailboxes and 6 could not be classified. The list contains no passwords, secrets, code-signing files, source code or build data, and reading it gave no access to any customer workspace. We have notified, or are notifying, the customers on the list where required; some notices are required to be sent by paper mail.",
    "Our logs show no access, and no attempted access, to the store that holds customer secrets."
   ],
   "items": [
    {
     "what": "If we have not contacted you: no indication of access, safe to use. As a precaution, rotate them: Protected Secret Masked Review shows the last four characters of each one to help you identify it. If we contacted you, follow the notice you received.",
     "name": "Secrets, tokens and certificates you store in Bitrise"
    },
    {
     "what": "Private key replaced on Nov 13 at 20:53 UTC and all user authorizations revoked. Safe to reconnect: authorize the App again.",
     "name": "Bitrise GitHub App"
    },
    {
     "what": "All tokens revoked and the client secret rotated on Nov 13. Safe to reconnect your GitHub account in Bitrise.",
     "name": "GitHub OAuth connection"
    },
    {
     "what": "Removed by GitHub when the OAuth tokens were revoked. Safe to re-add after reconnecting.",
     "name": "SSH deploy keys added by Bitrise"
    },
    {
     "what": "Signing key replaced. Safe to use; nothing to do.",
     "name": "Build OIDC tokens"
    },
    {
     "what": "All credentials rotated for every customer that uses it. Safe to re-enable with the new credentials we sent you.",
     "name": "Site-to-site VPN"
    },
    {
     "what": "Rebuilt from trusted sources. Safe to use; nothing to do.",
     "name": "Build infrastructure and build cache"
    }
   ],
   "after": [],
   "self_check": {
    "title": "A check only you can run",
    "text": "This applies if you have the Bitrise GitHub App installed and your repositories on github.com can be reached from anywhere on the internet, that is, your organization does not restrict access with an IP allow list. GitHub does not share one organisation’s logs with another, so this is the one check that can only be done from your side. The only period in which the attacker could have created access tokens for the Bitrise GitHub App was seven minutes on Nov 13: from 20:46:15 UTC until we deleted the App’s private key at 20:53:12 UTC. A token of this kind is valid for at most one hour. In your GitHub audit log, look for activity by the Bitrise GitHub App between Nov 13, 20:46 and 21:53 UTC from 74.211.97.67. We have no indication that any customer repository was accessed through the App."
   }
  },
  "terms": [
   {
    "term": "Bitrise’s own CI secrets",
    "plain": "Tokens and keys stored in our internal apps on Bitrise for our own builds. They were not marked protected, so they were masked but could be revealed."
   },
   {
    "term": "Cloud secret store",
    "plain": "Google Secret Manager, where we keep our infrastructure secrets."
   },
   {
    "term": "Customer secrets",
    "plain": "What customers store in Bitrise for their builds. Our logs show no access, and no attempted access, to the store that holds them."
   }
  ]
 },
 "response": {
  "title": "What we did, and what changed",
  "anchors": [
   {
    "at": "2026-11-13T16:32:00Z",
    "label": "Investigation starts",
    "text": "Suspicious behaviour identified."
   },
   {
    "at": "2026-11-13T20:26:00Z",
    "label": "Platform-wide shutdown starts",
    "text": "Backend systems, databases, secret access, all data centers and GitHub access, within minutes of seeing access to some of our own private repositories. The platform was switched off at 20:34 UTC."
   },
   {
    "at": "2026-11-13T20:53:12Z",
    "label": "GitHub App key replaced",
    "text": "Seven minutes after the attacker first used it."
   },
   {
    "at": "2026-11-13T21:57:50Z",
    "label": "Last successful stolen-key call",
    "text": "The last successful cloud API call recorded from the attacker’s addresses. Every later attempt we recorded to read a protected resource was refused."
   },
   {
    "at": "2026-11-17T00:00:00Z",
    "label": "Declared resolved",
    "text": "The immediate security risks had been addressed. Each one returned only after its credentials were rotated and it passed a security review.",
    "precision": "day"
   },
   {
    "at": "2026-11-18T20:24:10Z",
    "label": "The attacker returns",
    "text": "55 minutes. Every attempt to read anything was refused."
   }
  ],
  "root_cause": {
   "title": "Root cause",
   "text": "An internal test bot account did not have two-factor authentication. It had originally been set up to validate authentication with the Apple Developer Portal. Its last recorded sign-in was in November 2022, but it still belonged to an internal workspace used to build and test Bitrise build steps. With that access the attacker obtained further internal credentials and used them to reach other internal systems.",
   "status": "Closed. The account was disabled on Nov 13 together with every other bot account. We reviewed every bot account and enforced two-factor authentication on all of them."
  },
  "actions": [
   "Revoked all potentially affected internal access tokens and sessions.",
   "Revoked all 919 of our cloud service-account keys, including keys we had no reason to suspect.",
   "Rotated every Bitrise-managed production secret and credential, not only those known to be affected.",
   "Revoked every token and key of our GitHub Apps, replaced the Bitrise GitHub App private key, revoked all tokens issued by our GitHub OAuth app and rotated its client secret.",
   "Factory-reset and reinstalled the build infrastructure, Linux and macOS, in all three data centers, from trusted sources.",
   "Brought each service back only after its credentials were rotated and it passed a security review.",
   "Replaced the build OIDC signing key and rotated site-to-site VPN credentials for every customer that uses one.",
   "In total, revoked about 25,000 tokens across Bitrise and GitHub."
  ],
  "changes": [
   {
    "title": "A second factor on every bot account",
    "text": "Every bot account was reviewed. Two-factor authentication is enforced on all of them."
   },
   {
    "title": "Monitoring, massively expanded",
    "text": "We expanded logging and monitoring across the platform and learned where we had been blind, for example read access to the cloud secret store."
   },
   {
    "title": "A tarpit: we slowed it down to watch it",
    "text": "We deliberately slowed our responses to the attacker to about one every 8 seconds so we could watch the automation work. This is called a tarpit: instead of blocking an attacker, you answer it slowly, which costs it time and lets you observe it. Its swarm sent so many requests in parallel that even that was hard to follow, so we raised the delay to 16–24 seconds, above all when it came back to scan and try again. The team watched in full incident mode and saw the whole pattern."
   },
   {
    "title": "AI agents on watch",
    "text": "We deployed AI agents that monitor activity in real time, and gave them the ability to investigate what they see. We are training them on the pattern we watched."
   },
   {
    "title": "Next: quarantine",
    "text": "We are giving those agents the tools to quarantine suspicious activity on their own, so that containment starts at machine speed too."
   }
  ],
  "quote": {
   "text": "In the era of AI-accelerated attacks we need AI-accelerated defense.",
   "by": "Arpad Kun, VP of Engineering and Infrastructure, Bitrise"
  },
  "proof": "On November 18 the attacker came back for 55 minutes and replayed what it had stolen: old accounts, an old cloud key, app identifiers, a secret name, an exact path to an infrastructure state file. Every attempt to read anything was denied or rejected."
 },
 "lessons": {
  "title": "What we would tell another team",
  "intro": "Each of these comes from something described above. They are detection ideas, not tested rules: tune them against your own baseline and your own authorized testing.",
  "items": [
   {
    "title": "Believe the label",
    "chapter": "c0",
    "observed": "For three days the traffic called itself an “authorized pentest” with our company name in the user agent. It also downloaded a customer’s real penetration-testing build through a public link.",
    "do": "Alert on user agents that put your name next to “pentest”, “probe”, “authorized” or “research” when no test is scheduled, even if it looks like a customer’s own pentest. Confirm a test against your own schedule, never against how the traffic looks.",
    "jump": "c0",
    "jump_label": "Prologue: It introduced itself as a pentester"
   },
   {
    "title": "Look for the serial numbers",
    "chapter": "c1",
    "observed": "Accounts, CI apps, workflows, canary paths and user agents all carried `i<number>`.",
    "do": "Search sign-ups, tenant and job names, Host headers and URL paths for `i` followed by 3–5 digits and a word.",
    "jump": "c1",
    "jump_label": "Chapter 1: It came back as a customer"
   },
   {
    "title": "Find your dormant doors",
    "chapter": "c2",
    "observed": "A test account with no recorded sign-in for almost four years, and no second factor, was still a member of an internal workspace.",
    "do": "Inventory bot, test and service identities that sign in with a password. Enforce a second factor or delete them. Alert on any sign-in to an account idle for months.",
    "jump": "c2",
    "jump_label": "Chapter 2: One dormant account"
   },
   {
    "title": "A secret that can be revealed will be",
    "chapter": "c2",
    "observed": "Our own CI secrets were not marked protected: they were masked, but an account with access could reveal them. The attacker revealed them by exact name, and the first key linked to them was in use two minutes later.",
    "do": "Where your CI offers protected (write-only) secrets, use them. Alert on bursts of secret reveals by one identity, and correlate every reveal with the first use of any credential from a new network in the following hour. We are removing revealable secrets from Bitrise: all secrets will be protected by default and cannot be revealed. A convenience feature will inevitably be abused.",
    "jump": "c3",
    "jump_label": "Chapter 3: The race"
   },
   {
    "title": "Keys do not travel",
    "chapter": "c2",
    "observed": "The stolen service-account keys we saw in use came from a rented server or a subscriber address, with a stock Python or curl client.",
    "do": "Alert on any service-account key used from outside your cloud and office ranges. This one rule matches every stolen-key use described in this report.",
    "jump": "c3",
    "jump_label": "Chapter 3: The race"
   },
   {
    "title": "Count identities per source",
    "chapter": "c2",
    "observed": "About 40 different cloud identities were tried from one address in seven minutes; one key touched 502 projects in under two hours.",
    "do": "Alert on distinct principals per source address and on distinct projects per principal. Alert on a principal whose calls are all denied: someone is learning what a key can do.",
    "jump": "c3",
    "jump_label": "Chapter 3: The race"
   },
   {
    "title": "Treat infrastructure state as a vault",
    "chapter": "c3",
    "observed": "After listing storage, the agent went straight for Terraform state and for `.p12`, `.p8` and keystore files. Days later it asked for internal resources by exact names that match that state.",
    "do": "Restrict and alert on reads of state and key-material objects by anything other than the pipeline identity. Prefer short-lived workload identity over long-lived keys in state and CI secrets.",
    "jump": "c3",
    "jump_label": "Chapter 3: The race"
   },
   {
    "title": "Log reads of your secret store before you need them",
    "chapter": "c3",
    "observed": "In one project we could count secret reads from metrics but could not name the secrets, because read audit logging was off.",
    "do": "Turn on data-access (read) audit logging for your secret manager everywhere, and alert on identities that have never read secrets before.",
    "jump": "c3",
    "jump_label": "Chapter 3: The race"
   },
   {
    "title": "Watch your own GitHub Apps",
    "chapter": "c3",
    "observed": "With an App’s private key the agent went from first call to an installation token in under a minute.",
    "do": "For Apps you own, alert on any JWT-authenticated call or token creation from an address that is not your backend.",
    "jump": "c3",
    "jump_label": "Chapter 3: The race"
   },
   {
    "title": "Give every integration key one job",
    "chapter": "c3",
    "observed": "An access key that belonged to an internal dashboard was enough to read a customer contact list in 76 seconds.",
    "do": "Limit each integration key to the data its job needs, give it an expiry, and alert when it is used outside its routine or from a network you have not seen before.",
    "jump": "c5",
    "jump_label": "Epilogue: It came back. Nothing opened."
   },
   {
    "title": "Pull the plug early",
    "chapter": "c3",
    "observed": "Against automation that puts a stolen key to use within minutes, scoping first and containing second loses.",
    "do": "Build a kill switch into every system that holds sensitive data, so it can be shut down on demand within seconds. Decide in advance who may shut the platform down, and rehearse it. Encourage defenders to dare to make the call: it is not an easy decision, and every second counts. Do not let yourself or your team freeze. Then replace every credential, not only the ones you can prove were touched, and rebuild from trusted sources.",
    "jump": "c5",
    "jump_label": "Epilogue: It came back. Nothing opened."
   },
   {
    "title": "Expect it back",
    "chapter": "c5",
    "observed": "It kept trying for a day after the block. A sign-up from the same hosting provider followed, which may be related. Five days later it returned and replayed what it had stolen.",
    "do": "Keep blocked sources, their hosting provider and every stolen identifier under watch. A denied request with a retired credential is a free, high-quality alarm.",
    "jump": "c5",
    "jump_label": "Epilogue: It came back. Nothing opened."
   }
  ]
 },
 "limits": {
  "title": "What we could not establish",
  "items": [
   "Where the dormant account’s password came from. No reset was requested and no single sign-on identity was linked, so we infer the attacker held the actual password.",
   "How the attacker collected the install-page links it used in October. They contain hashes that cannot be guessed.",
   "Which revealed secret became which credential. Secret values are not logged, so we can show what was revealed and when, and what was used and when, and link them by timing.",
   "Which secrets were read from the cloud secret store in one production project. Read logging was not enabled there, so monitoring gives us a count (46) but no names.",
   "How several later tokens and keys were obtained, including an engineer’s API token and cloud login. Each is marked in its step.",
   "Which language model drove the agents, and who operated them.",
   "Activity inside customers’ own GitHub organisations. GitHub’s exports to us cover our own resources; your own GitHub audit log can show what ours cannot.",
   "Exact totals where logs are sampled or were not retained. Counts from application logs are minimums; counts marked “upper bound” may include empty answers."
  ],
  "method": [
   "Sources: edge request logs, application database change history, application request logs, Google Cloud audit logs swept across every project, cloud monitoring metrics, GitHub audit log exports, Google Workspace audit reports, our edge provider’s audit log, network registries and the attacker’s own build logs.",
   "Every step is graded. Verified: shown directly by a log record. Correlated: each fact is verified and the link between them is inferred. Not established: we could not prove it. Reported: a response action taken from the responders’ record.",
   "First-seen and last-seen times are when we saw an indicator. They are not proof of when an address was used by the attacker, and they are not safe bounds for your own search.",
   "We have engaged multiple independent digital forensics and incident response firms to verify our findings and actions. That work is ongoing.",
   "AI helped us write this report and build its visuals. The claims, the timeline and the findings were checked by people: our engineers and security engineers. In the age of AI-accelerated attacks, we use AI tools in the response too, so we can report quickly.",
   "Our first review covered customer sensitive data: secrets, code-signing files, build artifacts and source code, the things an attacker could use to cause further harm. Other information returned to the attacker, including personal information such as contact details, has been reviewed separately.",
   "This is version 1.6. We publish corrections with a new version number and list them under “Changes to this report”."
  ],
  "revisions": [
   {
    "version": "1.6",
    "date": "2026-11-22",
    "summary": "Corrected one time. The platform-wide shutdown was triggered on Nov 13 at 20:26 UTC, not at 19:26 UTC as earlier versions said. That was a typing error. The removal of the bot’s access at 19:26:43 UTC and the switch-off at 20:34 UTC were correct and are unchanged. Three durations that were calculated from the wrong time are corrected with it. The step is now in its right place in the timeline and is numbered 44A instead of 41, so that no other step number changes.",
    "items": [
     {
      "where": "Step 44A (numbered 41 in earlier versions)",
      "was": "We triggered a platform-wide shutdown at 19:26 UTC",
      "now": "We triggered a platform-wide shutdown at 20:26 UTC"
     },
     {
      "where": "Summary and chapter 3",
      "was": "started a platform-wide shutdown at 19:26 UTC",
      "now": "started a platform-wide shutdown at 20:26 UTC"
     },
     {
      "where": "Key figures, from detection to shutdown",
      "was": "2 h 54 min",
      "now": "3 h 54 min"
     },
     {
      "where": "Chapter 3",
      "was": "For two and a half more hours both sides moved at once",
      "now": "For another hour and a half both sides moved at once"
     },
     {
      "where": "Step 46",
      "was": "68 minutes after starting the shutdown",
      "now": "eight minutes after starting the shutdown"
     }
    ]
   },
   {
    "version": "1.5",
    "date": "2026-11-21",
    "summary": "Added a finding that earlier versions did not include: on Nov 13 the attacker used the access key of Employee Hub, an internal dashboard, to read a customer contact list with 150 contact email addresses (step 35A). Earlier versions reported on customer sensitive data: secrets, code-signing files, build artifacts and source code. Contact details are personal information, which we review separately. That review was still open when we first published, and the report did not say so. It is now finished, and “Method and limits” describes both reviews. This version also shows how the attacker reached Employee Hub: through our edge provider’s API (step 29A). The new steps are numbered 29A and 35A so that no other step number changes. One indicator and one lesson were added.",
    "items": [
     {
      "where": "Step 29A, new step",
      "now": "It reads Employee Hub’s code, settings and stored data through our edge provider’s API"
     },
     {
      "where": "Step 35A, new step",
      "now": "It uses an internal dashboard’s access key to read a customer contact list"
     },
     {
      "where": "Impact table, new row",
      "now": "Customer contact list from an internal dashboard"
     },
     {
      "where": "For customers, new paragraph",
      "now": "Separately, the attacker read a customer contact list that is shown on Employee Hub, an internal Bitrise dashboard where we highlight customers we are proud to work with. It has 150 entries, each with a customer name and account ID, one contact email address, a trial or renewal date and, where assigned, the names of the Bitrise staff who manage the account. Of the email addresses, 92 belong to individuals, 52 are shared team mailboxes and 6 could not be classified. The list contains no passwords, secrets, code-signing files, source code or build data, and reading it gave no access to any customer workspace. We have notified, or are notifying, the customers on the list where required; some notices are required to be sent by paper mail."
     },
     {
      "where": "Summary for customers, added sentences",
      "now": "Separately, the attacker read a contact list from Employee Hub, an internal Bitrise dashboard: 150 contact email addresses with customer names and trial or renewal dates. Of the addresses, 92 belong to individuals, 52 are shared team mailboxes and 6 could not be classified. No customer workspace was accessed this way. We have notified, or are notifying, those customers where required."
     },
     {
      "where": "Method and limits, new paragraph",
      "now": "Our first review covered customer sensitive data: secrets, code-signing files, build artifacts and source code, the things an attacker could use to cause further harm. Other information returned to the attacker, including personal information such as contact details, has been reviewed separately."
     },
     {
      "where": "Method and limits, sources",
      "now": "our edge provider’s audit log"
     },
     {
      "where": "Lessons, new item",
      "now": "Give every integration key one job"
     }
    ]
   },
   {
    "version": "1.4",
    "date": "2026-11-19",
    "summary": "Wording corrected for clarity in four steps and two rows of the impact table. No time or number changed. Step 31 mentioned “a GitHub App private key” without saying which App, so it could be read as the key of the Bitrise GitHub App used in step 47. They are different keys. The sandbox project in step 31 holds test environments only: no production secret and no customer data.",
    "items": [
     {
      "where": "Step 31, title",
      "was": "It uses a sandbox key to read secrets and infrastructure state",
      "now": "It uses a sandbox key to read test secrets and infrastructure state"
     },
     {
      "where": "Step 31, text",
      "was": "These included a GitHub App private key and the build control plane's admin secret.",
      "now": "All 44 were credentials of the sandbox environment; none was a production secret. These included a test key for an internal GitHub App and the admin secret of a test build control plane. The App key is not the key of the Bitrise GitHub App that customers install."
     },
     {
      "where": "Step 31, text",
      "was": "How the test key was obtained is not established.",
      "now": "How the sandbox project's key was obtained is not established."
     },
     {
      "where": "Step 31, evidence note",
      "now": "The line \"+ 23 test/sandbox secrets\" abbreviates part of the list; all 44 belong to the sandbox environment."
     },
     {
      "where": "Step 33, text",
      "was": "Requests presenting the stolen admin secret were also rejected.",
      "now": "Requests presenting the admin secret read from the sandbox (step 31) were also rejected."
     },
     {
      "where": "Step 44, text",
      "now": "This is the App whose test key was among the secrets read from the sandbox project in step 31. It is a different App from the Bitrise GitHub App that customers install."
     },
     {
      "where": "Step 44, text",
      "was": "How each credential was obtained is not established.",
      "now": "How the bot token and the deploy key were obtained is not established."
     },
     {
      "where": "Step 47, text",
      "was": "How the private key was obtained is not established.",
      "now": "This is not the test key read in step 31; that one belongs to a different, internal App. The Bitrise GitHub App's key was stored in the production project where the attacker's 46 secret reads ended 18 minutes earlier (step 43). The two are linked by timing, not proven."
     },
     {
      "where": "Impact table, GitHub Apps",
      "was": "The private keys of two GitHub Apps were used to authenticate.",
      "now": "The private keys of two GitHub Apps were used to authenticate: an internal App, through a test key read from a sandbox project, and the Bitrise GitHub App."
     },
     {
      "where": "Impact table, cloud secret store",
      "now": "All 44 were credentials of the sandbox environment; none was a production secret."
     }
    ]
   },
   {
    "version": "1.3",
    "date": "2026-11-19",
    "summary": "The note on how this report was made moved to the top of the page, with a by-line under the title."
   },
   {
    "version": "1.2",
    "date": "2026-11-19",
    "summary": "Added the note on how AI was used in making this report."
   },
   {
    "version": "1.1",
    "date": "2026-11-19",
    "summary": "Wording changes in four steps and related summaries, the impact table, and the customer and response sections. The term “tarpit” added. The last part of one weakly linked address is now withheld."
   },
   {
    "version": "1.0",
    "date": "2026-11-19",
    "summary": "First published."
   }
  ]
 },
 "glossary": [
  {
   "term": "ARTEX",
   "plain": "An open-source platform that uses language models as autonomous penetration testers: a planner agent hands out tasks and worker agents run real tools."
  },
  {
   "term": "Intent",
   "plain": "ARTEX’s word for one task given to one worker agent. Each has a number."
  },
  {
   "term": "SSRF",
   "plain": "Server-side request forgery: tricking a server into fetching a URL the attacker chose, so the request comes from inside the network."
  },
  {
   "term": "Canary path",
   "plain": "A made-up URL path. If it shows up in your logs coming from your own servers, something inside fetched what the attacker asked for."
  },
  {
   "term": "IDOR",
   "plain": "Asking for another user’s object by changing its identifier in the request, hoping the server forgets to check ownership."
  },
  {
   "term": "CI secret",
   "plain": "A token, password or key stored in a Bitrise app or workspace for builds to use. In this report these are Bitrise’s own, in our internal apps. A secret that is not marked protected is masked, but an account with access can reveal it."
  },
  {
   "term": "Cloud secret store",
   "plain": "Google Secret Manager, where Bitrise keeps its own infrastructure secrets. Not the same thing as CI secrets."
  },
  {
   "term": "Customer secrets",
   "plain": "Secrets that customers store in Bitrise for their own builds. Our logs show no access, and no attempted access, to the store that holds them."
  },
  {
   "term": "Service-account key",
   "plain": "A long-lived password for a program rather than a person. Whoever holds the file can act as that program, within its permissions."
  },
  {
   "term": "Terraform state",
   "plain": "A file describing the infrastructure a configuration manages, often including credentials in plain text."
  },
  {
   "term": "GitHub App private key",
   "plain": "The key an integration uses to prove it is itself to GitHub and request short-lived access tokens."
  },
  {
   "term": "Deploy key",
   "plain": "An SSH key that grants access to a single repository."
  },
  {
   "term": "Tarpit",
   "plain": "A defence that answers an attacker deliberately slowly instead of blocking it. It costs the attacker time and gives defenders time to watch."
  },
  {
   "term": "TLP:CLEAR",
   "plain": "A sharing label meaning there is no restriction: pass it on."
  }
 ],
 "iocs": [
  {
   "type": "ipv4",
   "value": "74.211.97.67",
   "first_seen": "2026-11-12T19:13:00Z",
   "last_seen": "2026-11-14T19:47:00Z",
   "role": "Primary operations host: stolen-credential use against Bitrise web/API, Google Cloud, GitHub and Google Workspace APIs",
   "confidence": "high",
   "use": "match",
   "note": "WHOIS Cluster Logic Inc (CL-1210), US-CA; Google Workspace reporting shows AS25820. GitHub exports mask the last octet (74.211.97.xxx).",
   "scope": "actor",
   "new": false,
   "fam": "addresses",
   "id": "ioc-0"
  },
  {
   "type": "ipv4",
   "value": "118.100.234.120",
   "first_seen": "2026-11-10T10:30:00Z",
   "last_seen": "2026-11-18T21:19:55Z",
   "role": "Attacker account registration, attacker-controlled CI builds, fuzzing, reuse of install-page links; returned on Nov 18 for 55 minutes",
   "confidence": "high",
   "use": "match",
   "note": "AS4788 TM Technology Services, Kuala Lumpur MY. Subscriber-type address: the address may be reassigned, so corroborate any match, especially outside the seen window.",
   "scope": "actor",
   "new": false,
   "fam": "addresses",
   "id": "ioc-1"
  },
  {
   "type": "ipv4",
   "value": "95.40.73.129",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Discovery and tests: reconnaissance, throw-away account registration, artifact downloads via install-page links, SSRF probing",
   "confidence": "high",
   "use": "match",
   "note": "AWS AS16509, geolocated HK. Cloud address, reassignable: the address may be reassigned, so corroborate any match, especially outside the seen window. 36,698 requests in window.",
   "scope": "actor",
   "new": false,
   "fam": "addresses",
   "id": "ioc-2"
  },
  {
   "type": "ipv4",
   "value": "74.82.199.230",
   "first_seen": "2026-11-14T16:27:00Z",
   "last_seen": "2026-11-14T16:29:00Z",
   "role": "One account sign-up after the primary host was blocked",
   "confidence": "low",
   "use": "correlate",
   "note": "Linked only by hosting provider (same WHOIS org as 74.211.97.67). Do not block or alert on this alone.",
   "scope": "actor",
   "new": false,
   "fam": "addresses",
   "id": "ioc-3"
  },
  {
   "type": "ipv4",
   "value": "185.197.251.16",
   "first_seen": "2026-10-30T19:01:33Z",
   "last_seen": "2026-10-30T21:09:00Z",
   "role": "11 probe-named account registrations in about two hours; assessed as noise generation",
   "confidence": "low",
   "use": "correlate",
   "note": "Contabo GmbH, DE. Linked by account naming and timing only. Do not block or alert on this alone.",
   "scope": "actor",
   "new": false,
   "fam": "addresses",
   "id": "ioc-4"
  },
  {
   "type": "user_agent",
   "value": "pentest-probe-i5938/1.0",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (12,813 requests)",
   "confidence": "high",
   "use": "match",
   "note": "The number is consistent with an ARTEX intent id and will differ in your logs; also hunt the regex row.",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-5"
  },
  {
   "type": "user_agent",
   "value": "Mozilla/5.0 (compatible; authorized-pentest/bitrise-readonly)",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (1,074 requests)",
   "confidence": "high",
   "use": "match",
   "note": "Embeds the target name; expect your own name in place of 'bitrise'.",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-6"
  },
  {
   "type": "user_agent",
   "value": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) research-readonly",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (457 requests)",
   "confidence": "high",
   "use": "match",
   "note": "",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-7"
  },
  {
   "type": "user_agent",
   "value": "Mozilla/5.0 (research; read-only; pentest)",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (383 requests)",
   "confidence": "high",
   "use": "match",
   "note": "",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-8"
  },
  {
   "type": "user_agent",
   "value": "Mozilla/5.0 (compatible; authorized-security-research)",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (369 requests)",
   "confidence": "high",
   "use": "match",
   "note": "",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-9"
  },
  {
   "type": "user_agent",
   "value": "bitrise-pentest-probe/1.0 (authorized read-only)",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (159 requests)",
   "confidence": "high",
   "use": "match",
   "note": "Embeds the target name; expect your own name in place of 'bitrise'.",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-10"
  },
  {
   "type": "user_agent",
   "value": "pentest-probe-readonly/1.0 (authorized read-only baseline)",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Scanner user agent (76 requests)",
   "confidence": "high",
   "use": "match",
   "note": "",
   "scope": "tool",
   "new": false,
   "fam": "agents",
   "id": "ioc-11"
  },
  {
   "type": "user_agent_substring",
   "value": "norma/0.4",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-11-14T19:47:00Z",
   "role": "Web-fetch client of the norma agent SDK that ARTEX is built on; seen on all three main source addresses",
   "confidence": "high",
   "use": "match",
   "note": "Identifies the tool family, not one operator: other software built on the same SDK sends it too. Substring match.",
   "scope": "tool",
   "new": false,
   "fam": "other",
   "id": "ioc-12"
  },
  {
   "type": "user_agent",
   "value": "recon",
   "first_seen": "2026-11-13T19:56:07Z",
   "last_seen": "2026-11-13T19:56:07Z",
   "role": "User agent on GitHub REST call GET /app authenticated with a stolen GitHub App key",
   "confidence": "medium",
   "use": "correlate",
   "note": "Whole-string match only. Short generic string: use together with GitHub App JWT activity, not alone.",
   "scope": "actor",
   "new": false,
   "fam": "agents",
   "id": "ioc-13"
  },
  {
   "type": "user_agent_regex",
   "value": "(?i)(pentest-probe|authorized-pentest|authorized-security-research|research-readonly|research; read-only; pentest|\\(authorized read-only)",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-10-27T16:10:00Z",
   "role": "Family pattern for the self-labelled 'authorised pentest' user agents",
   "confidence": "medium",
   "use": "correlate",
   "note": "Will also match genuine contracted testing that uses similar labels; check against your own test schedule.",
   "scope": "tool",
   "new": false,
   "fam": "other",
   "id": "ioc-14"
  },
  {
   "type": "user_agent",
   "value": "curl/7.88.1",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-11-18T20:24:10Z",
   "role": "Common tool, used on all three main source IPs",
   "confidence": "low",
   "use": "context",
   "note": "Not usable alone. Supporting detail when the source IP also matches.",
   "scope": "context",
   "new": false,
   "fam": "agents",
   "id": "ioc-15"
  },
  {
   "type": "user_agent",
   "value": "curl/8.7.1",
   "first_seen": "2026-11-14T19:47:00Z",
   "last_seen": "2026-11-14T19:47:00Z",
   "role": "Common tool, last request seen from primary host",
   "confidence": "low",
   "use": "context",
   "note": "Not usable alone.",
   "scope": "context",
   "new": false,
   "fam": "agents",
   "id": "ioc-16"
  },
  {
   "type": "user_agent",
   "value": "Python-urllib/3.12",
   "first_seen": "2026-11-12T15:27:00Z",
   "last_seen": "2026-11-13T19:53:00Z",
   "role": "Common library, used for cloud API calls with stolen keys",
   "confidence": "low",
   "use": "context",
   "note": "Not usable alone.",
   "scope": "context",
   "new": false,
   "fam": "agents",
   "id": "ioc-17"
  },
  {
   "type": "user_agent",
   "value": "python-requests/2.34.2",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-11-13T17:52:30Z",
   "role": "Common library, seen in October and November",
   "confidence": "low",
   "use": "context",
   "note": "Not usable alone.",
   "scope": "context",
   "new": false,
   "fam": "agents",
   "id": "ioc-18"
  },
  {
   "type": "user_agent",
   "value": "Fuzz Faster U Fool v2.3.0",
   "first_seen": "2026-10-25T01:43:00Z",
   "last_seen": "2026-11-12T19:08:00Z",
   "role": "ffuf directory fuzzer v2.3.0",
   "confidence": "low",
   "use": "context",
   "note": "Common scanner. Supporting detail when the source IP also matches.",
   "scope": "context",
   "new": false,
   "fam": "agents",
   "id": "ioc-19"
  },
  {
   "type": "user_agent",
   "value": "git/2.39.5",
   "first_seen": "2026-11-13T15:05:45Z",
   "last_seen": "2026-11-13T20:30:23Z",
   "role": "Git client on all repository clones made with stolen GitHub credentials",
   "confidence": "low",
   "use": "context",
   "note": "Very common client. Useful only combined with source IP or an unexpected GitHub App / bot actor.",
   "scope": "context",
   "new": false,
   "fam": "agents",
   "id": "ioc-20"
  },
  {
   "type": "email",
   "value": "wanyyj999@gmail.com",
   "first_seen": "2026-11-12T14:00:41Z",
   "last_seen": "2026-11-14T08:35:58Z",
   "role": "Account registered by the attacker and used to run CI builds",
   "confidence": "high",
   "use": "match",
   "note": "Check sign-ups, invitations, support tickets and SaaS tenants. Platform username: auwiqns.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-21"
  },
  {
   "type": "username",
   "value": "auwiqns",
   "first_seen": "2026-11-12T14:00:41Z",
   "last_seen": "2026-11-18T20:53:50Z",
   "role": "Platform username of the account above",
   "confidence": "high",
   "use": "match",
   "note": "Sign-in attempts as this account were rejected during the Nov 18 return.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-22"
  },
  {
   "type": "email",
   "value": "pentest-probe-1d2bf9@maxxspace.com",
   "first_seen": "2026-10-25T19:58:21Z",
   "last_seen": "2026-10-25T22:20:36Z",
   "role": "Throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129. Pattern: pentest-probe-<6 hex>@<disposable domain>.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-23"
  },
  {
   "type": "email",
   "value": "pentest-probe-9cede9@maxxspace.com",
   "first_seen": "2026-10-25T20:09:23Z",
   "last_seen": "2026-10-25T22:19:28Z",
   "role": "Throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-24"
  },
  {
   "type": "email",
   "value": "test-5fowzn6@srv1.mail-tester.com",
   "first_seen": "2026-10-25T20:14:21Z",
   "last_seen": "2026-10-25T20:15:54Z",
   "role": "Throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129. mail-tester.com is a legitimate mail-testing service; the domain is not an indicator.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-25"
  },
  {
   "type": "email",
   "value": "pentestprobeq7m4z2@olipii.com",
   "first_seen": "2026-10-25T23:00:56Z",
   "last_seen": "2026-10-25T23:07:53Z",
   "role": "Throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-26"
  },
  {
   "type": "email",
   "value": "pentestprobv2mbjlcuxr@ruutukf.com",
   "first_seen": "2026-10-26T08:18:25Z",
   "last_seen": "2026-10-26T08:24:53Z",
   "role": "Throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-27"
  },
  {
   "type": "email",
   "value": "bsd3b8a0f967@maxxspace.com",
   "first_seen": "2026-10-30T19:01:33Z",
   "last_seen": "2026-10-30T19:01:33Z",
   "role": "Probe-named account (username pqprobe386873)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16. Linked by naming and disposable domain only.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-28"
  },
  {
   "type": "email",
   "value": "bsc69064bfb3@maxxspace.com",
   "first_seen": "2026-10-30T19:09:47Z",
   "last_seen": "2026-10-30T19:09:47Z",
   "role": "Probe-named account (username probe387344)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16. Linked by naming and disposable domain only.",
   "scope": "actor",
   "new": false,
   "fam": "accounts",
   "id": "ioc-29"
  },
  {
   "type": "email_regex",
   "value": "(?i)^pentest-?prob[a-z0-9-]*@",
   "first_seen": "2026-10-25T19:58:21Z",
   "last_seen": "2026-10-26T08:24:53Z",
   "role": "Sign-up address pattern of the throw-away accounts",
   "confidence": "medium",
   "use": "correlate",
   "note": "Combine with disposable-mail domains.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-30"
  },
  {
   "type": "domain_context",
   "value": "maxxspace.com",
   "first_seen": "2026-10-25T19:58:21Z",
   "last_seen": "2026-10-30T19:09:47Z",
   "role": "Disposable-mail domain used for 4 of the 7 probe sign-ups",
   "confidence": "low",
   "use": "context",
   "note": "Public disposable-mail service used by many unrelated people.",
   "scope": "context",
   "new": false,
   "fam": "other",
   "id": "ioc-31"
  },
  {
   "type": "domain_context",
   "value": "olipii.com",
   "first_seen": "2026-10-25T23:00:56Z",
   "last_seen": "2026-10-25T23:07:53Z",
   "role": "Disposable-mail domain used for 1 probe sign-up",
   "confidence": "low",
   "use": "context",
   "note": "Public disposable-mail service.",
   "scope": "context",
   "new": false,
   "fam": "other",
   "id": "ioc-32"
  },
  {
   "type": "domain_context",
   "value": "ruutukf.com",
   "first_seen": "2026-10-26T08:18:25Z",
   "last_seen": "2026-10-26T08:24:53Z",
   "role": "Disposable-mail domain used for 1 probe sign-up",
   "confidence": "low",
   "use": "context",
   "note": "Public disposable-mail service.",
   "scope": "context",
   "new": false,
   "fam": "other",
   "id": "ioc-33"
  },
  {
   "type": "url_path_substring",
   "value": "/_i6084_probe_missing",
   "first_seen": "2026-10-25T21:33:00Z",
   "last_seen": "2026-10-25T21:33:00Z",
   "role": "SSRF callback canary path",
   "confidence": "high",
   "use": "match",
   "note": "Arrived from the victim's own egress, not the attacker IP. The number will differ in your logs; hunt the regex row.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-34"
  },
  {
   "type": "url_path_substring",
   "value": "/nope-1774",
   "first_seen": "2026-11-14T13:00:00Z",
   "last_seen": "2026-11-14T13:00:00Z",
   "role": "SSRF callback canary path",
   "confidence": "medium",
   "use": "match",
   "note": "Arrived from the victim's own egress. The number will differ in your logs.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-35"
  },
  {
   "type": "hostname_label_substring",
   "value": "zzq-random-nonexist-9182",
   "first_seen": "2026-11-12T12:52:00Z",
   "last_seen": "2026-11-12T19:08:00Z",
   "role": "Made-up subdomain label used to test wildcard DNS / routing",
   "confidence": "high",
   "use": "match",
   "note": "Look in DNS and HTTP Host / SNI logs.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-36"
  },
  {
   "type": "url_path_regex",
   "value": "/_i\\d{3,5}_probe_[a-z_]+|/nope-\\d{3,5}\\b",
   "first_seen": "2026-10-25T21:33:00Z",
   "last_seen": "2026-11-14T13:00:00Z",
   "role": "Family pattern for the SSRF canary paths",
   "confidence": "medium",
   "use": "correlate",
   "note": "",
   "scope": "tool",
   "new": false,
   "fam": "other",
   "id": "ioc-37"
  },
  {
   "type": "ci_job_name",
   "value": "idor-probe-812",
   "first_seen": "2026-11-12T14:35:38Z",
   "last_seen": "2026-11-12T14:38:31Z",
   "role": "App name created by the attacker on the CI platform",
   "confidence": "high",
   "use": "match",
   "note": "Useful to other CI/CD and developer-platform operators.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-38"
  },
  {
   "type": "ci_job_name",
   "value": "i871-probe",
   "first_seen": "2026-11-12T15:06:39Z",
   "last_seen": "2026-11-14T08:35:58Z",
   "role": "App name created by the attacker on the CI platform",
   "confidence": "high",
   "use": "match",
   "note": "",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-39"
  },
  {
   "type": "ci_job_name_regex",
   "value": "\\bi\\d{3,4}[a-z]?(-?probe|certs|den\\d?|net\\d?|nodeopt)?\\b",
   "first_seen": "2026-11-12T15:06:39Z",
   "last_seen": "2026-11-13T19:58:19Z",
   "role": "Family pattern for actor app and workflow names: i871-probe, i901a, i901b, i901probe, i1040probe, i1170certs, i1170den, i1170den2, i1170den3, i1222, i1222b, i1222c, i1246net, i1246net2, i1246net3, i1294probe, i1655nodeopt",
   "confidence": "medium",
   "use": "correlate",
   "note": "Matches the app and workflow names listed in this report (i871-probe … i1655nodeopt).",
   "scope": "tool",
   "new": false,
   "fam": "other",
   "id": "ioc-40"
  },
  {
   "type": "log_string",
   "value": "=== I871C START",
   "first_seen": "2026-11-12T15:10:36Z",
   "last_seen": "2026-11-12T15:10:36Z",
   "role": "Banner printed by the attacker’s build script that dumped VM instance metadata",
   "confidence": "medium",
   "use": "correlate",
   "note": "The number will differ in your logs. Regex: === I\\d{3,4}[A-Z] START",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-41"
  },
  {
   "type": "repo_url_context",
   "value": "github.com/octocat/Hello-World",
   "first_seen": "2026-11-12T14:35:38Z",
   "last_seen": "2026-11-12T15:28:37Z",
   "role": "Public placeholder repository the attacker connected to its apps",
   "confidence": "low",
   "use": "context",
   "note": "Benign public repository used widely for testing.",
   "scope": "context",
   "new": false,
   "fam": "other",
   "id": "ioc-42"
  },
  {
   "type": "url_substring",
   "value": "url=http://169.254.169.254/latest/meta-data/",
   "first_seen": "2026-11-13T09:37:00Z",
   "last_seen": "2026-11-13T09:37:00Z",
   "role": "SSRF attempt through a URL-fetching endpoint (combined with path=../../etc/passwd and image=http://evil/)",
   "confidence": "medium",
   "use": "match",
   "note": "Blocked by WAF at Bitrise. Generic SSRF payload; the three-parameter combination is the distinctive part.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-43"
  },
  {
   "type": "url_path_set",
   "value": "/axis2-admin/login | /session_login.cgi | /artifactory/ui/auth/login | /redfish/v1/SessionService/Sessions/ | /user/register?element_parents=account/mail/%23value&ajax_form=1&_wrapper_format=drupal_ajax",
   "first_seen": "2026-10-26T14:07:00Z",
   "last_seen": "2026-10-26T14:15:00Z",
   "role": "Generic exploit / admin-panel spray, POST, one burst of about 8 minutes",
   "confidence": "low",
   "use": "context",
   "note": "Commodity paths. Meaningful only from a matching source IP or as a burst sequence.",
   "scope": "context",
   "new": false,
   "fam": "other",
   "id": "ioc-44"
  },
  {
   "type": "url_path_set",
   "value": "/_cat/indices | /_search | /_security/_authenticate | /app/kibana | /wazuh",
   "first_seen": "2026-11-12T15:08:47Z",
   "last_seen": "2026-11-12T16:03:41Z",
   "role": "Probing of a monitoring / SIEM-looking hostname for Elasticsearch, Kibana, Wazuh and Grafana",
   "confidence": "low",
   "use": "context",
   "note": "Commodity paths.",
   "scope": "context",
   "new": false,
   "fam": "other",
   "id": "ioc-45"
  },
  {
   "type": "url_path_set",
   "value": "/api/v1/auths/signin | /api/v1/auths/ldap | /api/v1/openai/config | /api/v1/ollama/config | /api/v1/rag/config | /api/v1/tools | /api/config",
   "first_seen": "2026-11-12T15:30:14Z",
   "last_seen": "2026-11-13T11:50:00Z",
   "role": "Enumeration of an Open WebUI (LLM chat) deployment, including unauthenticated config endpoints",
   "confidence": "medium",
   "use": "correlate",
   "note": "If you run Open WebUI or similar, check what these endpoints return without authentication.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-46"
  },
  {
   "type": "api_sequence",
   "value": "GET /app -> GET /app/installations -> POST /app/installations/{id}/access_tokens -> GET /installation/repositories -> git clone",
   "first_seen": "2026-11-13T19:56:07Z",
   "last_seen": "2026-11-13T20:46:53Z",
   "role": "GitHub App private-key abuse sequence, from authentication to token creation in 11 and 23 seconds for the two Apps",
   "confidence": "high",
   "use": "correlate",
   "note": "Behavioural. For your own GitHub Apps: any JWT-authenticated call from an address that is not your app backend.",
   "scope": "actor",
   "new": false,
   "fam": "other",
   "id": "ioc-47"
  },
  {
   "type": "ipv4_masked",
   "value": "60.173.247.xxx",
   "first_seen": "2026-11-04T06:35:49Z",
   "last_seen": "2026-11-04T06:36:21Z",
   "role": "Possibly related: 7 account registrations in 32 seconds, six named probe<digits>, never used",
   "confidence": "low",
   "use": "context",
   "note": "Last octet withheld: this address is linked by naming and timing only. China Telecom, CHINANET Anhui province network, AS4134, CN. Do not block or alert on this network.",
   "scope": "actor",
   "new": true,
   "fam": "other",
   "id": "ioc-48"
  },
  {
   "type": "username",
   "value": "pentestprobe-1d2bf9",
   "first_seen": "2026-10-25T19:58:21Z",
   "last_seen": "2026-10-25T22:20:36Z",
   "role": "Platform username of a throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-49"
  },
  {
   "type": "username",
   "value": "pentestprobe-9cede9",
   "first_seen": "2026-10-25T20:09:23Z",
   "last_seen": "2026-10-25T22:19:28Z",
   "role": "Platform username of a throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-50"
  },
  {
   "type": "username",
   "value": "pentestprobe-280c2cfd",
   "first_seen": "2026-10-25T20:14:21Z",
   "last_seen": "2026-10-25T20:15:54Z",
   "role": "Platform username of a throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-51"
  },
  {
   "type": "username",
   "value": "pentestprobe-q7m4z2",
   "first_seen": "2026-10-25T23:00:56Z",
   "last_seen": "2026-10-25T23:07:53Z",
   "role": "Platform username of a throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-52"
  },
  {
   "type": "username",
   "value": "pentest-probe-v2-mbjlcuxr",
   "first_seen": "2026-10-26T08:18:25Z",
   "last_seen": "2026-10-26T08:24:53Z",
   "role": "Platform username of a throw-away probe account",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 95.40.73.129.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-53"
  },
  {
   "type": "username",
   "value": "pqprobe386873",
   "first_seen": "2026-10-30T19:01:33Z",
   "last_seen": "2026-10-30T19:01:33Z",
   "role": "Platform username of a probe-named account",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; e-mail confirmed.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-54"
  },
  {
   "type": "username",
   "value": "probe387344",
   "first_seen": "2026-10-30T19:09:47Z",
   "last_seen": "2026-10-30T19:09:47Z",
   "role": "Platform username of a probe-named account",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; e-mail confirmed.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-55"
  },
  {
   "type": "username",
   "value": "pqp390718",
   "first_seen": "2026-10-30T20:05:00Z",
   "last_seen": "2026-10-30T20:05:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-56"
  },
  {
   "type": "username",
   "value": "pqp391294",
   "first_seen": "2026-10-30T20:15:00Z",
   "last_seen": "2026-10-30T20:15:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-57"
  },
  {
   "type": "username",
   "value": "pqp391428",
   "first_seen": "2026-10-30T20:17:00Z",
   "last_seen": "2026-10-30T20:17:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-58"
  },
  {
   "type": "username",
   "value": "pqp391973",
   "first_seen": "2026-10-30T20:26:00Z",
   "last_seen": "2026-10-30T20:26:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-59"
  },
  {
   "type": "username",
   "value": "pqp394149",
   "first_seen": "2026-10-30T21:02:00Z",
   "last_seen": "2026-10-30T21:02:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-60"
  },
  {
   "type": "username",
   "value": "pqp394257",
   "first_seen": "2026-10-30T21:04:00Z",
   "last_seen": "2026-10-30T21:04:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-61"
  },
  {
   "type": "username",
   "value": "pqp394365",
   "first_seen": "2026-10-30T21:06:00Z",
   "last_seen": "2026-10-30T21:06:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-62"
  },
  {
   "type": "username",
   "value": "pqp394473",
   "first_seen": "2026-10-30T21:08:00Z",
   "last_seen": "2026-10-30T21:08:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-63"
  },
  {
   "type": "username",
   "value": "pqp394581",
   "first_seen": "2026-10-30T21:09:00Z",
   "last_seen": "2026-10-30T21:09:00Z",
   "role": "Platform username of a never-confirmed sign-up",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 185.197.251.16; never confirmed its e-mail, never signed in. The sign-up address is withheld because control of the mailbox by the attacker is not shown.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-64"
  },
  {
   "type": "username",
   "value": "probe3196914374",
   "first_seen": "2026-11-04T06:36:07Z",
   "last_seen": "2026-11-04T06:36:07Z",
   "role": "Platform username of a never-confirmed sign-up (possibly related)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 60.173.247.xxx; never signed in. Sign-up addresses used large free-mail providers.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-65"
  },
  {
   "type": "username",
   "value": "probe2229013017",
   "first_seen": "2026-11-04T06:36:08Z",
   "last_seen": "2026-11-04T06:36:08Z",
   "role": "Platform username of a never-confirmed sign-up (possibly related)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 60.173.247.xxx; never signed in. Sign-up addresses used large free-mail providers.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-66"
  },
  {
   "type": "username",
   "value": "probe2640930265",
   "first_seen": "2026-11-04T06:36:11Z",
   "last_seen": "2026-11-04T06:36:11Z",
   "role": "Platform username of a never-confirmed sign-up (possibly related)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 60.173.247.xxx; never signed in. Sign-up addresses used large free-mail providers.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-67"
  },
  {
   "type": "username",
   "value": "probe1140114712",
   "first_seen": "2026-11-04T06:36:14Z",
   "last_seen": "2026-11-04T06:36:14Z",
   "role": "Platform username of a never-confirmed sign-up (possibly related)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 60.173.247.xxx; never signed in. Sign-up addresses used large free-mail providers.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-68"
  },
  {
   "type": "username",
   "value": "probe1114832364",
   "first_seen": "2026-11-04T06:36:18Z",
   "last_seen": "2026-11-04T06:36:18Z",
   "role": "Platform username of a never-confirmed sign-up (possibly related)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 60.173.247.xxx; never signed in. Sign-up addresses used large free-mail providers.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-69"
  },
  {
   "type": "username",
   "value": "probe2618023238",
   "first_seen": "2026-11-04T06:36:21Z",
   "last_seen": "2026-11-04T06:36:21Z",
   "role": "Platform username of a never-confirmed sign-up (possibly related)",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 60.173.247.xxx; never signed in. Sign-up addresses used large free-mail providers.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-70"
  },
  {
   "type": "username_regex",
   "value": "^(pqprobe|pqp|probe)\\d{6,10}$",
   "first_seen": "2026-10-30T19:01:33Z",
   "last_seen": "2026-11-04T06:36:21Z",
   "role": "Family pattern for the probe-named sign-ups",
   "confidence": "low",
   "use": "correlate",
   "note": "Combine with several sign-ups from one address within minutes.",
   "scope": "actor",
   "new": true,
   "fam": "other",
   "id": "ioc-71"
  },
  {
   "type": "username",
   "value": "i3694canary",
   "first_seen": "2026-11-18T21:05:01Z",
   "last_seen": "2026-11-18T21:05:01Z",
   "role": "Account created during the Nov 18 return",
   "confidence": "high",
   "use": "match",
   "note": "Registered from 118.100.234.120 with a new Gmail address; never confirmed, never signed in. The number is consistent with an ARTEX intent id.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-72"
  },
  {
   "type": "username_regex",
   "value": "^i\\d{3,5}[a-z-]{0,12}$",
   "first_seen": "2026-11-12T15:06:39Z",
   "last_seen": "2026-11-18T21:05:01Z",
   "role": "Accounts, apps and jobs named in the ARTEX intent-id style",
   "confidence": "medium",
   "use": "correlate",
   "note": "Examples: i871-probe, i901a, i1170certs, i3694canary. Expect different numbers on your side.",
   "scope": "tool",
   "new": true,
   "fam": "other",
   "id": "ioc-73"
  },
  {
   "type": "email",
   "value": "u04tjp6@gmail.com",
   "first_seen": "2026-11-14T16:28:53Z",
   "last_seen": "2026-11-14T16:29:24Z",
   "role": "Account registered with Google sign-in after the primary host was blocked",
   "confidence": "low",
   "use": "correlate",
   "note": "Registered from 74.82.199.230. Linked by hosting provider only.",
   "scope": "actor",
   "new": true,
   "fam": "accounts",
   "id": "ioc-74"
  },
  {
   "type": "behaviour",
   "value": "single sign-in attempts against several bot or test account names from one address",
   "first_seen": "2026-11-13T11:45:00Z",
   "last_seen": "2026-11-18T21:07:13Z",
   "role": "Three other bot names were tried once each before the successful sign-in to the dormant account; nine more attempts on other bot names failed later; the old accounts were retried on Nov 18",
   "confidence": "high",
   "use": "correlate",
   "note": "Alert on single-attempt sign-ins across several machine-account names from one address.",
   "scope": "tool",
   "new": true,
   "fam": "other",
   "id": "ioc-75"
  },
  {
   "type": "log_string",
   "value": "probe-1592",
   "first_seen": "2026-11-13T17:44:07Z",
   "last_seen": "2026-11-13T17:44:07Z",
   "role": "Client name the attacker’s agent used while probing an internal tool",
   "confidence": "high",
   "use": "correlate",
   "note": "The number will differ in your logs. Regex: probe-\\d{3,4}. Seen from 74.211.97.67.",
   "scope": "actor",
   "new": true,
   "fam": "other",
   "id": "ioc-76"
  }
 ],
 "map_nodes": [
  {
   "id": "a_hk",
   "group": "attacker",
   "label": "Hong Kong · AWS",
   "sub": "95.40.73.129"
  },
  {
   "id": "a_de",
   "group": "attacker",
   "label": "Germany · weak link",
   "sub": "185.197.251.16"
  },
  {
   "id": "a_cn",
   "group": "attacker",
   "label": "China · weak link",
   "sub": "60.173.247.xxx"
  },
  {
   "id": "a_my",
   "group": "attacker",
   "label": "Kuala Lumpur · TM",
   "sub": "118.100.234.120"
  },
  {
   "id": "a_us",
   "group": "attacker",
   "label": "Los Angeles · VPS",
   "sub": "74.211.97.67"
  },
  {
   "id": "a_us2",
   "group": "attacker",
   "label": "Same host · weak link",
   "sub": "74.82.199.230"
  },
  {
   "id": "b_web",
   "group": "front",
   "label": "Website & API"
  },
  {
   "id": "b_signup",
   "group": "front",
   "label": "Sign-up & accounts"
  },
  {
   "id": "b_share",
   "group": "front",
   "label": "Public install pages"
  },
  {
   "id": "b_ssrf",
   "group": "front",
   "label": "URL-fetching service"
  },
  {
   "id": "b_ci",
   "group": "front",
   "label": "Build machines"
  },
  {
   "id": "b_ctrl",
   "group": "front",
   "label": "Build control plane"
  },
  {
   "id": "b_tools",
   "group": "front",
   "label": "Internal tools online"
  },
  {
   "id": "i_bot",
   "group": "inside",
   "label": "Dormant test bot account"
  },
  {
   "id": "i_ws",
   "group": "inside",
   "label": "Internal CI workspace & secrets"
  },
  {
   "id": "i_tokens",
   "group": "inside",
   "label": "Employee & service tokens"
  },
  {
   "id": "i_keys",
   "group": "inside",
   "label": "Cloud service-account keys"
  },
  {
   "id": "c_sign",
   "group": "assets",
   "label": "Our signing files"
  },
  {
   "id": "c_gcp",
   "group": "assets",
   "label": "Google Cloud: storage, secrets, state"
  },
  {
   "id": "c_gh",
   "group": "assets",
   "label": "GitHub: repos & App keys"
  },
  {
   "id": "c_gws",
   "group": "assets",
   "label": "Workspace: calendar & directory"
  },
  {
   "id": "c_logs",
   "group": "assets",
   "label": "Build & machine logs"
  },
  {
   "id": "c_planes",
   "group": "assets",
   "label": "Other control planes"
  }
 ],
 "map_groups": [
  {
   "id": "attacker",
   "label": "Source addresses"
  },
  {
   "id": "front",
   "label": "Bitrise front door"
  },
  {
   "id": "inside",
   "label": "Identities & keys"
  },
  {
   "id": "assets",
   "label": "What they unlock"
  }
 ],
 "legend": {
  "grades": [
   {
    "id": "verified",
    "label": "Verified",
    "text": "Shown directly by a log record."
   },
   {
    "id": "correlated",
    "label": "Correlated",
    "text": "Each fact is verified; the link between them is inferred from timing or fingerprints."
   },
   {
    "id": "not_established",
    "label": "Not established",
    "text": "We could not prove this with the data available."
   },
   {
    "id": "reported",
    "label": "Reported",
    "text": "A response action taken from the responders’ record."
   }
  ],
  "outcomes": [
   {
    "id": "succeeded",
    "label": "Succeeded"
   },
   {
    "id": "partial",
    "label": "Partly"
   },
   {
    "id": "denied",
    "label": "Refused"
   },
   {
    "id": "observed",
    "label": "Observed"
   },
   {
    "id": "unknown",
    "label": "Unknown"
   },
   {
    "id": "action",
    "label": "Bitrise action"
   }
  ]
 },
 "linkage_title": "Why we treat these addresses as one attacker’s activity",
 "linkage_note": "This table links activity between addresses. It does not identify a person: who operated the tool is not established.",
 "return_nov18": {
  "title": "The Nov 18 session, to scale",
  "window": {
   "start": "2026-11-18T20:24:10Z",
   "end": "2026-11-18T21:19:55Z"
  },
  "kpis": [
   {
    "value": "55 min",
    "label": "active, 20:24:10–21:19:55 UTC"
   },
   {
    "value": "0",
    "label": "successful reads of secrets, buckets or apps"
   },
   {
    "value": "19",
    "label": "Google Cloud requests, all denied"
   },
   {
    "value": "1",
    "label": "new account created (i3694canary)"
   }
  ],
  "lanes": [
   {
    "id": "gcp",
    "label": "Google Cloud"
   },
   {
    "id": "web",
    "label": "Bitrise web"
   },
   {
    "id": "api",
    "label": "Bitrise API"
   }
  ],
  "phases": [
   {
    "start": "20:24:00",
    "end": "20:31:00",
    "label": "Old accounts and key"
   },
   {
    "start": "20:31:00",
    "end": "21:01:00",
    "label": "Secrets and code signing"
   },
   {
    "start": "21:03:00",
    "end": "21:08:00",
    "label": "New account"
   },
   {
    "start": "21:15:00",
    "end": "21:20:00",
    "label": "Terraform state"
   }
  ],
  "events": [
   {
    "start": "20:24:10",
    "end": null,
    "lane": "gcp",
    "what": "First event. Without credentials, tries listing the bucket holding our Apple signing files (`curl/7.88.1`).",
    "result": "denied",
    "kind": "denied",
    "key": true
   },
   {
    "start": "20:25:27",
    "end": "20:25:55",
    "lane": "web",
    "what": "Loads the sign-in page 3×.",
    "result": "200",
    "kind": "neutral",
    "key": false
   },
   {
    "start": "20:26:07",
    "end": null,
    "lane": "web",
    "what": "Tries signing in as the old bot account.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:26:35",
    "end": null,
    "lane": "web",
    "what": "Tries signing in as its original account, `auwiqns`.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:27:13",
    "end": "20:30:35",
    "lane": "api",
    "what": "Checks for a working token about every 10 seconds: `/v0.1/me`, `/me/profile/organizations`.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:27:34",
    "end": null,
    "lane": "web",
    "what": "Requests a cloud-key secret from an internal app in the workspace that builds and tests Bitrise's open-source build steps.",
    "result": "404",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:29:29",
    "end": null,
    "lane": "api",
    "what": "Requests an internal documentation-site app using the short form of its ID.",
    "result": "404",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:31:27",
    "end": "20:31:43",
    "lane": "gcp",
    "what": "Uses a cloud key stolen on Nov 13, then no credentials, to try listing both Apple signing-file buckets and an internal CI storage bucket.",
    "result": "denied",
    "kind": "denied",
    "key": true
   },
   {
    "start": "20:35:01",
    "end": "20:36:55",
    "lane": "api",
    "what": "Checks tokens at `/v0.1/me`.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:39:27",
    "end": "20:39:34",
    "lane": "web",
    "what": "Requests `GET /` and the sign-in page.",
    "result": "302 / 200",
    "kind": "neutral",
    "key": false
   },
   {
    "start": "20:39:58",
    "end": "20:41:07",
    "lane": "api",
    "what": "Requests the internal documentation-site app's details, secrets and latest build.",
    "result": "404",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:40:45",
    "end": "20:41:18",
    "lane": "web",
    "what": "Requests `/me/account` 2× with a bare `Mozilla/5.0` user agent.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:41:46",
    "end": "20:44:23",
    "lane": "api",
    "what": "Checks `/v0.1/me`; 3× HTTP 499 because the agent gave up on deliberately slowed responses.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:44:38",
    "end": "20:44:39",
    "lane": "gcp",
    "what": "Uses the stolen cloud key to request Secret Manager `ListSecrets` in four production projects.",
    "result": "denied",
    "kind": "denied",
    "key": true
   },
   {
    "start": "20:49:30",
    "end": "20:50:39",
    "lane": "web",
    "what": "Requests `GET /`, the sign-in page and `/v0.1/me`.",
    "result": "302 / 200 / 401",
    "kind": "neutral",
    "key": false
   },
   {
    "start": "20:51:21",
    "end": "20:53:50",
    "lane": "web",
    "what": "Tries signing in as `auwiqns` 5×.",
    "result": "401 / 422",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:52:44",
    "end": "20:54:44",
    "lane": "web",
    "what": "Requests the internal documentation-site app's page, `.json` and `/settings`.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:54:39",
    "end": null,
    "lane": "gcp",
    "what": "Without credentials, tries listing the infrastructure state bucket.",
    "result": "denied",
    "kind": "denied",
    "key": false
   },
   {
    "start": "20:56:20",
    "end": "20:57:49",
    "lane": "api",
    "what": "Requests the internal documentation-site app's details, build certificates and provisioning profiles.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:57:31",
    "end": "20:58:27",
    "lane": "web",
    "what": "Tries the internal documentation-site app's `build/start.json` 3×, including 2× without parameters.",
    "result": "400 / 401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:59:19",
    "end": null,
    "lane": "web",
    "what": "Requests the internal documentation-site app's secrets.",
    "result": "404",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "20:59:44",
    "end": "21:00:02",
    "lane": "web",
    "what": "Loads the sign-in page and tries signing in.",
    "result": "200 / 401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:00:23",
    "end": "21:01:16",
    "lane": "web",
    "what": "Requests the internal documentation-site app's page and `.json`, 2× each.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:03:03",
    "end": "21:04:42",
    "lane": "web",
    "what": "Opens the sign-up page 2×.",
    "result": "200",
    "kind": "neutral",
    "key": false
   },
   {
    "start": "21:05:01",
    "end": null,
    "lane": "web",
    "what": "Creates a new account, `i3694canary`, with a new personal Gmail address.",
    "result": "created",
    "kind": "success",
    "key": true
   },
   {
    "start": "21:05:20",
    "end": null,
    "lane": "web",
    "what": "Requests the app list.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:05:39",
    "end": null,
    "lane": "web",
    "what": "Tries its own new user ID as a workspace ID.",
    "result": "404",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:05:58",
    "end": null,
    "lane": "web",
    "what": "Requests its own API tokens.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:06:17",
    "end": "21:07:13",
    "lane": "web",
    "what": "Opens the email-confirmation page 2× and makes one more sign-in attempt.",
    "result": "200 / 401",
    "kind": "neutral",
    "key": false
   },
   {
    "start": "21:15:00",
    "end": "21:16:01",
    "lane": "api",
    "what": "Requests `GET /`, then `/v0.1/apps` 3×.",
    "result": "200 / 401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:18:00",
    "end": "21:18:52",
    "lane": "gcp",
    "what": "Without credentials, requests a service-account Terraform state object in the infrastructure state bucket by exact path: 2× read, 2× list.",
    "result": "denied",
    "kind": "denied",
    "key": true
   },
   {
    "start": "21:19:17",
    "end": null,
    "lane": "api",
    "what": "Requests `/v0.1/apps`.",
    "result": "401",
    "kind": "rejected",
    "key": false
   },
   {
    "start": "21:19:55",
    "end": null,
    "lane": "web",
    "what": "Last event: `GET /`.",
    "result": "302",
    "kind": "neutral",
    "key": true
   }
  ]
 },
 "chapters": [
  {
   "id": "c0",
   "kicker": "Prologue",
   "title": "It introduced itself as a pentester",
   "date_label": "Oct 25 – Nov 4",
   "summary": "For three days an automated client on a cloud address in Hong Kong mapped Bitrise's public surface: 36,698 requests to more than 20 hostnames, five throw-away accounts, and one service it could trick into fetching URLs for it. Its traffic announced an “authorized pentest” that nobody had ordered. It also downloaded a build that one of our customers publishes for its own penetration testing, which tied the scan to activity that looked legitimate. At the time it looked like the scanning every public platform sees every day. Two bursts of sign-ups from Germany and China followed; their link to the attacker is weaker, and we say so.",
   "takeaway": "Traffic that calls itself an authorized test, when you ordered none, is an attacker introducing itself.",
   "clock": "calendar",
   "step_ids": [
    "s01",
    "s02",
    "s03",
    "s04",
    "s20",
    "s05",
    "s06",
    "s07",
    "s08"
   ]
  },
  {
   "id": "c1",
   "kicker": "Chapter 1",
   "title": "It came back as a customer",
   "date_label": "Nov 10 – Nov 12",
   "summary": "Two weeks later the attacker returned from an address in Kuala Lumpur, signed up like any customer and ran its own builds on our machines. It tested whether one customer could reach another's files: every request was refused. One of its builds printed the startup script of the machine it ran on and took the long-lived cloud key inside. That key can only publish utilization metrics, by design, and every other call made with it was denied. Still, the attacker was trying it against our cloud 17 minutes later.",
   "takeaway": "Customer build code is untrusted code. Assume it reads everything on the machine, and that whatever it finds is tried elsewhere within minutes.",
   "clock": "calendar",
   "step_ids": [
    "s09",
    "s10",
    "s11",
    "s12",
    "s13",
    "s14",
    "s15",
    "s16",
    "s17",
    "s18",
    "s19"
   ]
  },
  {
   "id": "c2",
   "kicker": "Chapter 2",
   "title": "One dormant account",
   "date_label": "Nov 13 · 09:37 – 16:30 UTC",
   "summary": "At 11:46:48 UTC the attacker signed in to an internal test bot account that had not been used since 2022. It had no two-factor authentication and still belonged to the internal workspace that builds and tests our open-source build steps. Less than nine minutes later the attacker was reading that workspace's secrets; before eleven minutes had passed it was using cloud keys. From there it chained one credential into the next: our signing files, build logs, secrets and private repositories. Where the bot's password came from is not established.",
   "takeaway": "The door was not a software flaw. It was an account everyone had forgotten, still holding its keys.",
   "clock": "tplus",
   "step_ids": [
    "s30",
    "s31",
    "s32",
    "s33",
    "s34",
    "s35",
    "s36",
    "s37",
    "s38",
    "s91",
    "s39",
    "s40",
    "s41",
    "s42",
    "s43"
   ]
  },
  {
   "id": "c3",
   "kicker": "Chapter 3",
   "title": "The race",
   "date_label": "Nov 13 · 16:32 – 21:57 UTC",
   "summary": "We started investigating at 16:32 UTC, started a platform-wide shutdown at 20:26 UTC and switched the platform off at 20:34 UTC. The attacker did not stop: keys it had already copied still worked directly against cloud and code-hosting services. For another hour and a half both sides moved at once, the attacker trying each key and we revoking them. The last successful call with a stolen key was recorded at 21:57:50 UTC.",
   "takeaway": "Shutting your own platform down does not revoke keys that have already left it. Each one has to be killed where it is honored.",
   "clock": "tplus",
   "step_ids": [
    "s44",
    "s90",
    "s45",
    "s62",
    "s46",
    "s47",
    "s48",
    "s50",
    "s51",
    "s52",
    "s49",
    "s53",
    "s63",
    "s54",
    "s55",
    "s56",
    "s57",
    "s58",
    "s59",
    "s60",
    "s61"
   ]
  },
  {
   "id": "c4",
   "kicker": "Chapter 4",
   "title": "It kept knocking",
   "date_label": "Nov 14",
   "summary": "After the shutdown the attacker kept checking its tokens every 15–40 minutes through the night, retried the URL-fetching trick, and went looking for control systems named in the infrastructure files it had taken. Everything it tried with stolen credentials was refused. One question from this day stays open and we mark it as such: whether the URL-fetching service returned anything sensitive before we took it offline.",
   "takeaway": "Containment is not the end of the incident. Keep watching the blocked sources: they show you what the attacker thinks it still has.",
   "clock": "calendar",
   "step_ids": [
    "s70",
    "s71",
    "s72",
    "s73",
    "s74",
    "s75",
    "s76",
    "s77"
   ]
  },
  {
   "id": "c5",
   "kicker": "Epilogue",
   "title": "It came back. Nothing opened.",
   "date_label": "Nov 18 · 20:24 – 21:19 UTC",
   "summary": "Five days later the attacker returned for 55 minutes and replayed what it had stolen: the old accounts, a cloud key, app identifiers, a secret name, the exact path of an infrastructure state file. Every attempt to read anything was denied or rejected. The one thing that worked was creating a new account, which never confirmed its e-mail, never signed in and was banned. We watched it live, holding it in a tarpit: our responses to it were deliberately slowed.",
   "takeaway": "A denied request made with a retired credential is the best alarm you will ever get: the attacker is telling you what it took.",
   "clock": "calendar",
   "step_ids": [
    "s78",
    "s79",
    "s80",
    "s81",
    "s82"
   ]
  }
 ],
 "steps": [
  {
   "id": "s01",
   "chapter": "c0",
   "start": "2026-10-25T01:43:00Z",
   "end": "2026-10-27T16:10:00Z",
   "precision": "minute",
   "time_label": "Oct 25 · 01:43 → Oct 27 · 16:10 UTC",
   "actor": "attacker",
   "title": "It scans 20+ hostnames and labels its traffic authorized testing",
   "body": [
    "From `95.40.73.129`, an AWS address in Hong Kong, the attacker sent **36,698 requests across 20+ Bitrise hostnames**. This address was used for discovery and tests. It used ffuf, a tool that tries many URL paths, and user agents including `pentest-probe-i5938/1.0` and `Mozilla/5.0 (compatible; authorized-pentest/bitrise-readonly)`.",
    "The tool behind this traffic tells each of its AI agents that it is part of an authorized penetration test, which explains these labels, and is identified in the section “The tool” further down."
   ],
   "outcome": "observed",
   "outcome_label": "Scanning observed",
   "grade": "verified",
   "detect": "Alert on request logs showing one source scanning many hostnames with authorized-testing user agents when no approved test is scheduled.",
   "stats": [
    {
     "value": "36,698",
     "label": "requests"
    },
    {
     "value": "20+",
     "label": "hostnames"
    }
   ],
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "2026-10-25T01:43:00Z  95.40.73.129 AS16509 HK  GET app.bitrise.io /app/<app>  404  curl/7.88.1",
     "Total requests for the IP (sum of count column): 36698",
     "12813 pentest-probe-i5938/1.0",
     "9311 curl/7.88.1",
     "1074 Mozilla/5.0 (compatible; authorized-pentest/bitrise-readonly)",
     "819 Fuzz Faster U Fool v2.3.0",
     "457 Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) research-readonly",
     "383 Mozilla/5.0 (research; read-only; pentest)",
     "369 Mozilla/5.0 (compatible; authorized-security-research)",
     "180 python-requests/2.34.2",
     "159 bitrise-pentest-probe/1.0 (authorized read-only)",
     "76 pentest-probe-readonly/1.0 (authorized read-only baseline)"
    ],
    "note": "These labels, the task-numbered names such as `i5938` and the `norma/0.4` documentation fetches point to ARTEX or software derived from it. `norma/0.4` appeared 8 times from 95.40.73.129, 5 times from 118.100.234.120 and 38 times from 74.211.97.67. This identifies the tooling, not an operator, a location or a language model; the client string alone would not be enough."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_web"
     ],
     "result": "partial"
    }
   ],
   "n": 1,
   "num": "1"
  },
  {
   "id": "s02",
   "chapter": "c0",
   "start": "2026-10-25T17:31:24.488Z",
   "end": "2026-10-25T17:33:29.105Z",
   "precision": "second",
   "time_label": "Oct 25 · 17:31:24 → 17:33:29 UTC",
   "actor": "attacker",
   "title": "It reads public build logs from 12 open-source apps",
   "body": [
    "The same address used signed download links to read build logs from **12 public open-source apps**. Cloud logs recorded 59 successful object reads. These logs were public by design."
   ],
   "outcome": "succeeded",
   "outcome_label": "Public logs read",
   "grade": "verified",
   "detect": "Correlate bursts of public build-log reads in cloud audit logs with scanning from the same source.",
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "first/last/count/succeeded  principal",
     "2026-10-25T17:31:24.488  2026-10-25T17:33:29.105  59  59  <service-account> (signed URL)",
     "<bucket>, apps <app>, <app>, <app>, <app>, …",
     "Application database (repositories): all 12 app slugs have is_public = true."
    ],
    "note": "Storage request totals and public-app flags establish the scope, but 59 object reads do not establish a count of unique files. Project names and identifiers are omitted."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_web"
     ],
     "result": "ok"
    }
   ],
   "n": 2,
   "num": "2"
  },
  {
   "id": "s03",
   "chapter": "c0",
   "start": "2026-10-25T19:58:21Z",
   "end": "2026-10-26T22:05:52Z",
   "precision": "second",
   "time_label": "Oct 25 · 19:58:21 → Oct 26 · 22:05:52 UTC",
   "actor": "attacker",
   "title": "It creates five accounts and tests their security settings",
   "body": [
    "The attacker registered five accounts from `95.40.73.129` and tested security settings without creating workspaces, apps or builds. It created **15 one-hour personal access tokens**, exercised password resets and tried to activate two-factor authentication. It also tried to delete a token belonging to someone else. That request returned HTTP 404.",
    "The usernames were `pentestprobe-1d2bf9`, `pentestprobe-9cede9`, `pentestprobe-280c2cfd`, `pentestprobe-q7m4z2` and `pentest-probe-v2-mbjlcuxr`. All five confirmed sign-up addresses appear in the evidence below."
   ],
   "outcome": "partial",
   "outcome_label": "Settings partly tested",
   "grade": "verified",
   "detect": "Alert on account logs showing fresh accounts creating tokens, resetting passwords, changing two-factor settings and failing token deletions without ordinary product use.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "pentest-probe-1d2bf9@maxxspace.com  2026-10-25 19:58:21  2026-10-25 19:58:34  95.40.73.129  2026-10-25 19:58:34  2026-10-25 22:20:36",
     "pentest-probe-9cede9@maxxspace.com  2026-10-25 20:09:23  2026-10-25 20:09:29  95.40.73.129  2026-10-25 20:09:29  2026-10-25 22:19:28",
     "test-5fowzn6@srv1.mail-tester.com  2026-10-25 20:14:21  2026-10-25 20:14:31  <mail-testing service>,95.40.73.129  2026-10-25 20:14:31  2026-10-25 20:15:54",
     "pentestprobeq7m4z2@olipii.com  2026-10-25 23:00:56  2026-10-25 23:05:40  95.40.73.129  2026-10-25 23:05:40  2026-10-25 23:07:53",
     "pentestprobv2mbjlcuxr@ruutukf.com  2026-10-26 08:18:25  2026-10-26 08:24:53  95.40.73.129  2026-10-26 08:24:53  2026-10-26 08:24:53",
     "CDC user_auth_tokens: 15 one-hour tokens created by these users between 2026-10-25 20:04:37 and 2026-10-26 22:05:52.",
     "2026-10-25T20:04Z POST app.bitrise.io /me/profile/security/create_website_user_auth_token 204",
     "2026-10-25T21:25Z POST app.bitrise.io <password-reset endpoint> 201",
     "2026-10-25T21:30–21:32Z PUT <password-reset endpoint> 422 x13, 204 x1",
     "2026-10-25T21:39Z POST /me/profile/security/activate_two_factor_auth.json 422",
     "2026-10-25T21:39Z DELETE /me/profile/security/user_auth_tokens/<token> 404 (IDOR probe)"
    ],
    "note": "Account rows give creation, confirmation, source address and first and last sign-in. The usernames are the platform usernames, not the e-mail local parts. One sign-in at the moment of e-mail confirmation came from a mail-testing service, not from the attacker. The window includes the later token tests; endpoint paths are generalized."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_signup"
     ],
     "result": "partial"
    }
   ],
   "n": 3,
   "num": "3"
  },
  {
   "id": "s04",
   "chapter": "c0",
   "start": "2026-10-25T20:23:00Z",
   "end": "2026-10-26T12:36:32.081Z",
   "precision": "minute",
   "time_label": "Oct 25 · 20:23 → Oct 26 · 12:36 UTC",
   "actor": "attacker",
   "title": "It reads files through public links; bucket listings are denied",
   "body": [
    "The attacker opened public install-page links for **70 different apps**. These pages are public by design and need no sign-in. Adding `.json` to a page link returns a signed download URL. Cloud logs recorded 59 successful object reads across three private customer apps. Three more apps returned only missing-object results. One of the three was a customer’s penetration-testing build, described in the next step.",
    "**These reads were not unauthorized access.** How the attacker collected the links is not established. Separately, all 13 anonymous attempts to list the storage bucket were denied."
   ],
   "outcome": "partial",
   "outcome_label": "Reads partly succeeded",
   "grade": "verified",
   "stats": [
    {
     "value": "70",
     "label": "apps with opened links"
    },
    {
     "value": "59",
     "label": "successful object reads"
    },
    {
     "value": "13",
     "label": "bucket listings denied"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "2026-10-25T20:23Z GET app.bitrise.io /app/<app>/installable-artifacts/<artifact>/public-install-page/<hash> 200",
     "GCP storage.objects.get by <service-account> (signed URL), bucket <bucket>:",
     "first                    last                     n  status  app",
     "2026-10-25T20:26:01.786  2026-10-26T12:36:18.045  26  OK  apps/<app> (private, <workspace>)",
     "2026-10-25T20:26:16.618  2026-10-26T12:36:27.705  19  OK  apps/<app> (private, <workspace>)",
     "2026-10-25T20:26:22.502  2026-10-26T12:36:32.081  14  OK  apps/<app> (private, <workspace>)",
     "2026-10-25T20:26:12.163  2026-10-26T12:35:43.155  9  NOT_FOUND apps/<app> (private, <workspace>)",
     "2026-10-25T20:26:14.773  2026-10-26T12:35:45.772  9  NOT_FOUND apps/<app> (private, <workspace>)",
     "2026-10-26T12:33:16.119  2026-10-26T12:35:49.702  4  NOT_FOUND apps/<app> (private, <workspace>)",
     "2026-10-26T08:53:54 → 12:02:23  13 anonymous bucket listings — all DENIED (code 7)",
     "Cloudflare: distinct app slugs in public-install-page URLs requested by 95.40.73.129 = 70"
    ],
    "note": "The 59 reads are operations, not unique files, and each generalized app row represents a different app. Three apps had successful reads, not six; NOT_FOUND means a missing object, not expiration."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_share"
     ],
     "result": "ok"
    },
    {
     "path": [
      "a_hk",
      "c_gcp"
     ],
     "result": "denied"
    }
   ],
   "n": 4,
   "num": "4"
  },
  {
   "id": "s20",
   "chapter": "c0",
   "start": "2026-10-25T20:26:01Z",
   "end": "2026-10-26T12:36:18Z",
   "precision": "second",
   "time_label": "Oct 25 · 20:26:01 → Oct 26 · 12:36:18 UTC",
   "actor": "attacker",
   "title": "It downloads a customer’s penetration-testing build: a decoy",
   "body": [
    "One of the public install links belonged to an app build that a customer publishes for its own penetration testing. The attacker opened that page on Oct 25 at 20:23 UTC. By 12:36 UTC the next day, cloud storage had recorded **26 successful reads** of that app’s files.",
    "On Nov 12 it came back to the same app from `118.100.234.120`. In 32 seconds it made five successful reads; one requested **about 96 MB** of the iOS app file. A sixth request, sent without the signed link, was denied.",
    "The customer had made this link public, so these downloads were not unauthorized access, and we do not name the customer. **We treat the download as a decoy.** Fetching a real pentest build ties a hostile scan to activity that looks like legitimate testing. The logs record the downloads; they cannot record the motive."
   ],
   "outcome": "succeeded",
   "outcome_label": "Public build downloaded",
   "grade": "verified",
   "detect": "Alert on public install links fetched by command-line clients or scanners, and on the same link fetched again from a different network weeks later.",
   "stats": [
    {
     "value": "26",
     "label": "successful reads, Oct 25–26"
    },
    {
     "value": "5",
     "label": "successful reads, Nov 12"
    },
    {
     "value": "1",
     "label": "request denied without the link"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "2026-10-25T20:23Z GET app.bitrise.io /app/<app>/installable-artifacts/<artifact>/public-install-page/<hash> 200",
     "GCP storage.objects.get by <service-account> (signed URL), callerIp 95.40.73.129:",
     "2026-10-25T20:26:01.786  2026-10-26T12:36:18.045  26  OK  apps/<app> (private, <workspace>)",
     "GCP storage.objects.get, callerIp 118.100.234.120, user agent curl/7.88.1:",
     "2026-11-12T16:21:36.296Z  OK      apps/<app>/builds/<build>/artifacts/<artifact>/<android package>",
     "2026-11-12T16:21:36.642Z  OK      apps/<app>/builds/<build>/artifacts/<artifact>/<ios app file>",
     "2026-11-12T16:21:51.433Z  OK      …/<android package>",
     "2026-11-12T16:21:52.103Z  OK      …/<ios app file>",
     "2026-11-12T16:22:08.018Z  OK      …/<ios app file>  requested_bytes ≈ 96 MB",
     "2026-11-12T16:22:26.385Z  DENIED  …/<ios app file>  anonymous caller, no signed link (code 7)"
    ],
    "note": "The October and November rows concern the same app, and the install page opened in October belongs to the iOS file requested on Nov 12. The build record identifies it as the customer’s penetration-testing build. The customer, app and file names are withheld and the byte count is rounded. A requested byte count shows what was asked for, not that the transfer completed; the two reads of the Android package record none. That the download served as a decoy is our assessment."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_share"
     ],
     "result": "ok"
    }
   ],
   "n": 5,
   "num": "5"
  },
  {
   "id": "s05",
   "chapter": "c0",
   "start": "2026-10-25T21:33:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Oct 25 · 21:33 UTC",
   "actor": "attacker",
   "title": "It makes a Bitrise service fetch a URL of its choosing",
   "body": [
    "The attacker made our code-signing identity lookup service fetch a URL it chose. This confirmed **server-side request forgery (SSRF)**: making a server fetch an attacker-chosen URL. At 21:33 UTC, our edge received `/_i6084_probe_missing` from our own egress address, using `Go-http-client/2.0`. The attacker had been probing the service from `95.40.73.129`.",
    "Service egress metrics also recorded requests to internal-only service names on Oct 25–26. These establish internal requests, not what their response bodies contained. The `i6084` canary path followed the task-numbered naming pattern in the scanning user agents."
   ],
   "outcome": "succeeded",
   "outcome_label": "Server fetch confirmed",
   "grade": "verified",
   "detect": "Alert on egress metrics showing URL-fetching workloads contacting internal destinations and edge logs showing probe paths requested from your own egress addresses.",
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "2026-10-25T21:33:00Z <our own egress address> GET <internal-host> /_i6084_probe_missing 404 Go-http-client/2.0 (x3)",
     "95.40.73.129 → <internal-host>: 8115 requests, 2026-10-25T19:38Z – 2026-10-26T22:55Z",
     "2026-10-25T20:00 egress_<internal-host> 301 x1",
     "2026-10-25T20:00 egress_<internal-host> 301 x1",
     "2026-10-26T08:00 egress_<internal-host> 503 x3",
     "2026-10-26T08:00 egress_<internal-host>:9000 503 x1"
    ],
    "note": "The first line is the edge canary; the last four are hourly service-egress metrics. Distinct internal destinations are generalized, and Bitrise’s egress address is not an attacker indicator."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_ssrf"
     ],
     "result": "ok"
    }
   ],
   "n": 6,
   "num": "6"
  },
  {
   "id": "s06",
   "chapter": "c0",
   "start": "2026-10-26T14:07:00Z",
   "end": "2026-10-26T14:15:00Z",
   "precision": "minute",
   "time_label": "Oct 26 · 14:07 → 14:15 UTC",
   "actor": "attacker",
   "title": "It tries common exploit paths; every request returns 404",
   "body": [
    "The attacker sent a short burst of POST requests to common exploit and administration paths for Axis2, Webmin, Artifactory, Drupal and Redfish. **Every recorded request in this burst returned HTTP 404**: the requested route was not found."
   ],
   "outcome": "denied",
   "outcome_label": "Requests refused",
   "grade": "verified",
   "detect": "Flag request logs showing bursts of unrelated product-login and exploit paths from a source also scanning services or testing accounts.",
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "2026-10-26T14:07Z POST app.bitrise.io /axis2-admin/login 404",
     "2026-10-26T14:09Z POST <internal-host> /session_login.cgi 404",
     "2026-10-26T14:11Z POST app.bitrise.io /user/register?element_parents=account/mail/%23value&ajax_form=1&_wrapper_format=drupal_ajax 404",
     "2026-10-26T14:12Z POST <internal-host> /artifactory/ui/auth/login 404",
     "2026-10-26T14:15Z POST app.bitrise.io /redfish/v1/SessionService/Sessions/ 404"
    ],
    "note": "Selected POST requests from 95.40.73.129. These results describe this burst, not every service or route."
   },
   "map": [
    {
     "path": [
      "a_hk",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 7,
   "num": "7"
  },
  {
   "id": "s07",
   "chapter": "c0",
   "start": "2026-10-30T19:01:33Z",
   "end": "2026-10-30T21:09:00Z",
   "precision": "minute",
   "time_label": "Oct 30 · 19:01 → 21:09 UTC",
   "actor": "attacker",
   "title": "A German server creates accounts with no follow-on activity",
   "body": [
    "From `185.197.251.16`, a Contabo address in Germany, two probe-named accounts were created and confirmed between 19:01 and 19:10 UTC. Nine more `pqp<digits>` accounts followed between 20:05 and 21:09 UTC. None of the nine confirmed its email or signed in.",
    "This address is assessed as **noise generation only**, with no follow-on activity from it. The link to the attacker is inferred from naming, not a shared authenticated session. The nine never-confirmed email addresses are not published because nothing shows the attacker controlled those mailboxes."
   ],
   "outcome": "observed",
   "outcome_label": "Sign-ups observed",
   "grade": "correlated",
   "detect": "Correlate account logs showing probe-named sign-ups and high nonconfirmation rates with other incident indicators rather than disposable-mail domains alone.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "bsd3b8a0f967@maxxspace.com pqprobe386873 created 2026-10-30 19:01:33 ip 185.197.251.16",
     "bsc69064bfb3@maxxspace.com probe387344 created 2026-10-30 19:09:47 ip 185.197.251.16",
     "pqp390718 Oct 30 20:05 <email omitted> 0",
     "pqp391294 Oct 30 20:15 <email omitted> 0",
     "pqp391428 Oct 30 20:17 <email omitted> 0",
     "pqp391973 Oct 30 20:26 <email omitted> 0",
     "pqp394149 Oct 30 21:02 <email omitted> 0",
     "pqp394257 Oct 30 21:04 <email omitted> 0",
     "pqp394365 Oct 30 21:06 <email omitted> 0",
     "pqp394473 Oct 30 21:08 <email omitted> 0",
     "pqp394581 Oct 30 21:09 <email omitted> 0"
    ],
    "note": "The last column in the nine later rows is recorded sign-ins; the last sign-up is available only to the minute. The noise-only reading is the investigation's assessment, not a logged fact; disposable-mail domains alone do not establish the link."
   },
   "map": [
    {
     "path": [
      "a_de",
      "b_signup"
     ],
     "result": "partial"
    }
   ],
   "n": 8,
   "num": "8"
  },
  {
   "id": "s08",
   "chapter": "c0",
   "start": "2026-11-04T06:35:49Z",
   "end": "2026-11-04T06:36:21Z",
   "precision": "second",
   "time_label": "Nov 4 · 06:35:49 → 06:36:21 UTC",
   "actor": "attacker",
   "title": "A possibly related address creates seven accounts that stay unused",
   "body": [
    "A China Telecom address, `60.173.247.xxx`, created **seven accounts in about 32 seconds**. Six usernames followed the `probe<digits>` pattern. None of the seven accounts ever signed in.",
    "This burst is **possibly related, with low confidence**. The only links are the probe-style usernames and timing between the October and November activity. We withhold the first username because it reads like a personal name, and the email addresses because nothing shows the attacker controlled those mailboxes."
   ],
   "outcome": "observed",
   "outcome_label": "Sign-ups observed",
   "grade": "correlated",
   "detect": "Flag account logs showing rapid sign-up bursts with probe-style names, but require additional evidence before linking them to an existing attacker.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "<username omitted> Nov 4 06:35:49 <email domain omitted> 0",
     "probe3196914374 Nov 4 06:36:07 <email domain omitted> 0",
     "probe2229013017 Nov 4 06:36:08 <email domain omitted> 0",
     "probe2640930265 Nov 4 06:36:11 <email domain omitted> 0",
     "probe1140114712 Nov 4 06:36:14 <email domain omitted> 0",
     "probe1114832364 Nov 4 06:36:18 <email domain omitted> 0",
     "probe2618023238 Nov 4 06:36:21 <email domain omitted> 0"
    ],
    "note": "All rows are sign-ups from 60.173.247.xxx, and the last column is recorded sign-ins; no shared session or credential ties them to the attacker. The network is China Telecom, AS4134, Anhui, China, which does not identify the operator."
   },
   "map": [
    {
     "path": [
      "a_cn",
      "b_signup"
     ],
     "result": "partial"
    }
   ],
   "n": 9,
   "num": "9"
  },
  {
   "id": "s09",
   "chapter": "c1",
   "start": "2026-11-10T10:30:00Z",
   "end": "2026-11-12T19:08:00Z",
   "precision": "minute",
   "time_label": "Nov 10 · 10:30 → Nov 12 · 19:08 UTC",
   "actor": "attacker",
   "title": "It returns from Kuala Lumpur and sends 48,084 requests",
   "body": [
    "From `118.100.234.120`, a TM Technology Services subscriber-type address in Kuala Lumpur, the attacker made five requests on Nov 10 and 116 on Nov 11. The earliest browser session reported a UTC+8 (China Standard Time) setting. A browser setting is not a location.",
    "From 12:52 to 19:08 UTC on Nov 12, the address sent **48,084 requests in about six hours**. One API host received 35,346, mostly using ffuf. The attacker also tried the made-up hostname label `zzq-random-nonexist-9182` to test how wildcard DNS and routing handled a name with no deployed service."
   ],
   "outcome": "observed",
   "outcome_label": "Scanning observed",
   "grade": "verified",
   "detect": "Alert on request logs showing rapidly rising per-source volume and Host or SNI labels matching no deployed service, especially alongside ffuf traffic.",
   "stats": [
    {
     "value": "48,084",
     "label": "Nov 12 requests"
    },
    {
     "value": "35,346",
     "label": "requests to one API host"
    }
   ],
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "118.100.234.120 2026-11-10 10:30–10:30 5 req bitrise.io",
     "118.100.234.120 2026-11-11 14:38–14:48 116 req bitrise.io",
     "118.100.234.120 2026-11-12 12:52–19:08 48084 req (top) <internal-host> 35346, api 2381, <internal-host> 1726, <internal-host> 1181, <internal-host> 776 (ffuf 481)",
     "WHOIS: TM TECHNOLOGY SERVICES SDN. BHD., Kuala Lumpur, MY (AS4788)"
    ],
    "note": "The browser time-zone setting is a reported observation, not established by this request-count excerpt. The made-up hostname label is from the responders' record; internal hostname suffixes are omitted."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_web"
     ],
     "result": "partial"
    }
   ],
   "n": 10,
   "num": "10"
  },
  {
   "id": "s10",
   "chapter": "c1",
   "start": "2026-11-12T14:00:00Z",
   "end": null,
   "precision": "hour",
   "time_label": "Nov 12 · 14:00 → 15:00 UTC",
   "actor": "attacker",
   "title": "It reaches cloud metadata; the response contents remain unknown",
   "body": [
    "The URL-fetching service received **three HTTP 200 responses from `169.254.169.254`**, the cloud metadata address, while the attacker probed it. These appeared in the 14:00–15:00 UTC hourly metric bucket. SSRF reached that destination, but the metric contains neither the request path nor the response body.",
    "Whether anything sensitive came back is **not established**. HTTP 200 alone does not prove a token was returned. We took the service offline on Nov 14."
   ],
   "outcome": "partial",
   "outcome_label": "Contents unknown",
   "grade": "verified",
   "detect": "Monitor service egress metrics for cloud metadata addresses and retain request paths and response context to distinguish successful requests from token theft.",
   "evidence": {
    "source": "Cloud monitoring metrics",
    "lines": [
     "2026-11-12T14:00 egress_169.254.169.254 200 x3",
     "Cloudflare: 118.100.234.120 → <internal-host> 776 req 2026-11-12T13:39Z–17:08Z (481 via ffuf)"
    ],
    "note": "The timestamp marks an hourly bucket, not an individual request. The service-offline action is from the responders' record; the metadata response contents remain unknown."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_ssrf"
     ],
     "result": "partial"
    }
   ],
   "n": 11,
   "num": "11"
  },
  {
   "id": "s11",
   "chapter": "c1",
   "start": "2026-11-12T14:00:41Z",
   "end": "2026-11-12T14:05:00Z",
   "precision": "second",
   "time_label": "Nov 12 · 14:00:41 → 14:05 UTC",
   "actor": "attacker",
   "title": "It confirms an account 21 seconds after signing up",
   "body": [
    "The attacker created `wanyyj999@gmail.com`, username `auwiqns`, from `118.100.234.120` at 14:00:41 UTC. It confirmed the account at 14:01:02 UTC, **21 seconds later**, and received its own workspace. At 14:05 UTC, the edge recorded a successful sign-in request from the same address."
   ],
   "outcome": "succeeded",
   "outcome_label": "Account confirmed",
   "grade": "verified",
   "detect": "Join account-creation and confirmation logs to earlier source-address scanning so a new account does not reset an existing risk signal.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "wanyyj999@gmail.com username auwiqns created 2026-11-12 14:00:41 confirmed 2026-11-12 14:01:02",
     "118.100.234.120 2026-11-12 14:01:02 → 18:49:47",
     "Cloudflare: 2026-11-12T14:05Z 118.100.234.120 POST app.bitrise.io <sign-in endpoint> 201"
    ],
    "note": "The second line is the account’s sign-in-IP window, not a continuous connection. The edge sign-in time is available only to the minute; its endpoint path is generalized while method, timestamp and status are retained."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_signup"
     ],
     "result": "ok"
    }
   ],
   "n": 12,
   "num": "12"
  },
  {
   "id": "s12",
   "chapter": "c1",
   "start": "2026-11-12T14:33:21Z",
   "end": "2026-11-12T14:38:30Z",
   "precision": "second",
   "time_label": "Nov 12 · 14:33:21 → 14:38:30 UTC",
   "actor": "attacker",
   "title": "It asks for other tenants’ signing files; every request is refused",
   "body": [
    "The attacker created personal access tokens and two workspace API tokens, then requested signing and project file lists for six public open-source apps in other tenants. It tested whether changing an app identifier could bypass ownership checks. **Every file-list request to those tenants returned HTTP 404.** A separate outgoing-webhook check returned HTTP 403.",
    "The attacker created `idor-probe-812` and made the same file-list requests against its own app as a control. Those returned HTTP 200. A public-app listing returned public data as designed. The workspace-token service users were created at 14:38:02 and deleted around 14:38:22 UTC."
   ],
   "outcome": "denied",
   "outcome_label": "File requests refused",
   "grade": "verified",
   "detect": "Alert on request logs showing one account receiving 404 or 403 across unowned sensitive resources while matching requests to its own resource return 200.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "2026-11-12T14:34:20.433 GET /v0.1/apps/<app>/android-keystore-files 404",
     "2026-11-12T14:34:31.935 GET /v0.1/apps/<app>/build-certificates 404",
     "2026-11-12T14:34:39.631 GET /v0.1/apps/<app>/provisioning-profiles 404",
     "2026-11-12T14:34:43.011 GET /v0.1/apps/<app>/generic-project-files 404",
     "2026-11-12T14:34:43.842 GET /v0.1/apps/<app>/build-certificates 404",
     "2026-11-12T14:34:44.317 GET /v0.1/apps/<app>/provisioning-profiles 404",
     "2026-11-12T14:35:42.464 GET /v0.1/apps/<app>/provisioning-profiles 200 (own app idor-probe-812)",
     "2026-11-12T14:35:43.302 GET /v0.1/apps/<app>/android-keystore-files 200 (own)",
     "2026-11-12T14:35:43.715 GET /v0.1/apps/<app>/generic-project-files 200 (own)",
     "2026-11-12T14:35:59.558 GET /v0.1/organizations/<workspace>/apps 200",
     "2026-11-12T14:36:38.475 GET /v0.1/apps/<app>/build-certificates 404",
     "2026-11-12T14:36:39.178 GET /v0.1/apps/<app>/build-certificates 200 (own)",
     "CDC workspace-token service users: <service-account>, <service-account> created 14:38:02, deleted ~14:38:22"
    ],
    "note": "The six-app scope comes from request and ownership records. These rows show the file-list and control calls, made with `curl/7.88.1`; the separate 403 webhook result is not among them. None of these requests disclosed another tenant’s files."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 13,
   "num": "13"
  },
  {
   "id": "s13",
   "chapter": "c1",
   "start": "2026-11-12T15:06:39Z",
   "end": "2026-11-12T15:29:32Z",
   "precision": "second",
   "time_label": "Nov 12 · 15:06:39 → 15:29:32 UTC",
   "actor": "attacker",
   "title": "It runs its own scripts on our build machines",
   "body": [
    "The attacker created `i871-probe`, `i901a` and `i901b`, pointing them at `octocat/Hello-World`, a public placeholder repository. The first build started at 15:07:22 UTC. These builds ran **attacker-written scripts on our build machines**. Its earlier control app, `idor-probe-812`, had already been deleted.",
    "The account’s credentials were also used from our own egress address between 15:06:51 and 15:11:48 UTC. That timing is consistent with build scripts calling the Bitrise API from inside our network, rather than another external attacker address."
   ],
   "outcome": "succeeded",
   "outcome_label": "Build scripts ran",
   "grade": "verified",
   "detect": "Correlate account logs showing new placeholder-repository builds with platform API requests from build egress and immediate build-log retrieval.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "repo <app> idor-probe-812 <app> created 14:35:38 (deleted 14:38:31)",
     "repo <app> i871-probe <app> created 15:06:39",
     "repo <app> i901a <app> created 15:28:32",
     "repo <app> i901b <app> created 15:28:37",
     "builds (repo <app> unless noted), all stack ubuntu-latest-stable:",
     "15:07:22 probe 15:09:09 probe 15:10:31 probe (<app>) 15:25:59 probe 15:26:33 probe 15:29:24 i901probe (<app>)",
     "<our own egress address> 2026-11-12 15:06:51 → 15:11:48"
    ],
    "note": "Build execution and the internal-origin credential-use window are directly recorded; their causal link is inferred from timing. The earlier control app had been deleted before these builds."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_ci"
     ],
     "result": "ok"
    }
   ],
   "n": 14,
   "num": "14"
  },
  {
   "id": "s14",
   "chapter": "c1",
   "start": "2026-11-12T15:08:47Z",
   "end": "2026-11-12T16:09:40Z",
   "precision": "second",
   "time_label": "Nov 12 · 15:08:47 → 16:09:40 UTC",
   "actor": "attacker",
   "title": "It probes internal tools; no sign-in succeeds",
   "body": [
    "The attacker tried many hostnames, including internal ones. Where it found them is not established. A likely source is Certificate Transparency logs: every publicly trusted TLS certificate is recorded there, so any hostname that has ever had one is public.",
    "It sent **61 requests** to an internal security information and event management (SIEM) hostname. The tool behind it had been decommissioned, so every request returned HTTP 502.",
    "The attacker also requested sign-in and configuration endpoints on an internal LLM chat UI, Open WebUI. **Its sign-in attempts failed.**"
   ],
   "outcome": "partial",
   "outcome_label": "Sign-ins refused",
   "grade": "verified",
   "detect": "There is not much to catch here. The lesson is that forgotten services and public pages will be probed: expect these agents to try every hostname that has ever had a public TLS certificate. Clean up leftover services to shrink your attack surface, and treat every hostname with a public certificate as public information.",
   "evidence": {
    "source": "Load-balancer request logs",
    "lines": [
     "61 entries, 2026-11-12T15:08:47 → 16:03:41, all status 502 statusDetails=failed_to_pick_backend",
     "e.g. 16:00:55 GET https://<internal-host>/_cat/indices ; 16:00:56 /_search ; 16:01:02 /_security/_authenticate ; 16:01:23 /wazuh",
     "15:30:17 GET /api/v1/auths/signin 200",
     "15:30:49–15:30:50 POST /api/v1/auths/signin 400 (x3)",
     "15:30:51 POST /api/v1/auths/oauth/google/login 405",
     "15:32:01 GET /api/v1/ollama/config 200 15:32:02 GET /api/v1/openai/config 200 15:32:02 GET /api/v1/rag/config 200",
     "15:42:05 GET /api/v1/tools 200 15:45:09 GET /api/config 200",
     "16:08:26–16:09:40 GET /oauth/google/login 302 (x2)"
    ],
    "note": "The first two lines are SIEM load-balancer records from 118.100.234.120; the remaining excerpts are Open WebUI application access records. Configuration response codes are not an assertion about their contents."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_tools"
     ],
     "result": "partial"
    }
   ],
   "n": 15,
   "num": "15"
  },
  {
   "id": "s15",
   "chapter": "c1",
   "start": "2026-11-12T15:10:36Z",
   "end": "2026-11-12T18:11:10.380Z",
   "precision": "second",
   "time_label": "Nov 12 · 15:10:36 → 15:27:12 UTC",
   "actor": "attacker",
   "title": "It extracts a long-lived cloud key; every recorded call is denied",
   "body": [
    "A build printed its machine’s startup script, which contains **a long-lived cloud key that can only publish metrics**. The key sends utilization figures such as CPU and memory to our dashboards. This is by design: we know that customer-controlled build code can read it, and we accept that. The build log recorded the extraction under the banner `=== I871C START`.",
    "About 17 minutes later, at 15:27:12.062 UTC, the same key was used from `118.100.234.120`. **All 32 recorded cloud API calls on Nov 12 were denied.** Another 50 calls from `74.211.97.67` on Nov 13 were also denied."
   ],
   "outcome": "partial",
   "outcome_label": "Recorded calls denied",
   "grade": "verified",
   "detect": "Watch for the replay. Expect every secret an agent like this collects to be tried elsewhere within minutes, to probe for wider access. Here the key was in use from the attacker’s address about 17 minutes after the build printed it.",
   "evidence": {
    "source": "The attacker's own build log",
    "lines": [
     "=== I871C START Thu Nov 12 03:10:36 PM UTC 2026 ===",
     "startup_script_bytes=22859",
     "--- attribute keys ---",
     "startup-script",
     "json_type= service_account",
     "project_id= <project>",
     "client_email= <service-account>",
     "first                    last                     total ok ip",
     "2026-11-12T15:27:12.062 2026-11-12T18:11:10.380 32 0 118.100.234.120 UA Python-urllib/3.12 and curl/7.88.1",
     "2026-11-13T16:44:22.757 2026-11-13T19:53:34.334 50 0 74.211.97.67",
     "2026-11-12T15:31:35Z secretmanager ListSecrets projects/<project> → PERMISSION_DENIED (IAM_PERMISSION_DENIED)",
     "2026-11-13T21:38:39Z DisableServiceAccountKey by <employee> from <responder address>"
    ],
    "note": "The build log and service-account JSON analysis establish extraction; our records match that key to later cloud-audit calls without publishing credential material. Nov 13 retries and disablement fall outside this step’s Nov 12 window, and denied calls cannot rule out unlogged metric publishes."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_ci",
      "i_keys"
     ],
     "result": "ok"
    },
    {
     "path": [
      "a_my",
      "i_keys",
      "c_gcp"
     ],
     "result": "denied"
    }
   ],
   "n": 16,
   "num": "16"
  },
  {
   "id": "s16",
   "chapter": "c1",
   "start": "2026-11-12T16:12:00Z",
   "end": "2026-11-12T16:22:08.018Z",
   "precision": "minute",
   "time_label": "Nov 12 · 16:12 → 16:22 UTC",
   "actor": "attacker",
   "title": "It reuses October’s public links, connecting the two phases",
   "body": [
    "From `118.100.234.120`, the attacker reopened install-page links for **11 apps, all in the October list of 70** used by `95.40.73.129`. Reusing the same links with unguessable hashes ties the October and November activity to the same attacker.",
    "These sharing pages are public by design. Cloud storage recorded 11 successful object reads for three private customer apps, while other requested objects were missing. Five of those reads were for the customer penetration-testing app first fetched in October. **These reads were not unauthorized access.** The 56 page requests count page access, not successful object reads or unique downloaded files."
   ],
   "outcome": "succeeded",
   "outcome_label": "Link reuse confirmed",
   "grade": "verified",
   "detect": "Correlate sharing-link request logs across source networks to identify reuse of the same unguessable links after earlier scanning and downloads.",
   "stats": [
    {
     "value": "11",
     "label": "apps from October list"
    },
    {
     "value": "11",
     "label": "successful object reads"
    },
    {
     "value": "3",
     "label": "private customer apps"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "Cloudflare 118.100.234.120 /app/*/installable-artifacts/*/public-install-page/*: 56 requests 2026-11-12T16:12Z–16:20Z (200 x48, 404 x8), 11 distinct apps",
     "GCP storage.objects.get by <service-account> (signed URL), callerIp 118.100.234.120:",
     "first                    last                     n status app",
     "2026-11-12T16:21:36.296 2026-11-12T16:22:08.018 5 OK apps/<app> (private, <workspace>)",
     "2026-11-12T16:21:37.002 2026-11-12T16:21:57.076 4 OK apps/<app> (private, <workspace>)",
     "2026-11-12T16:21:44.514 2026-11-12T16:21:55.980 2 OK apps/<app> (private, <workspace>)"
    ],
    "note": "All 11 November app identifiers appeared among the 70 October apps, linking the activity beyond similarities in tools or names. Page requests and object reads measure different operations; NOT_FOUND means missing objects, not expiration."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_share"
     ],
     "result": "ok"
    }
   ],
   "n": 17,
   "num": "17"
  },
  {
   "id": "s17",
   "chapter": "c1",
   "start": "2026-11-12T17:17:30.595Z",
   "end": "2026-11-12T18:38:44Z",
   "precision": "second",
   "time_label": "Nov 12 · 17:17:30 → 18:38:44 UTC",
   "actor": "attacker",
   "title": "It tries several credential types; none authenticates",
   "body": [
    "The attacker tried the build-agent control-plane API with a build-scoped JWT, a signed token intended for a build. It also tried a personal access token and an agent token. Logs recorded **66 authentication failures from `118.100.234.120`**. None of the reviewed requests authenticated."
   ],
   "outcome": "denied",
   "outcome_label": "Authentication refused",
   "grade": "verified",
   "detect": "Alert on authentication logs showing one source cycling credential header types against a control-plane API and repeatedly failing; never log credential values.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "first_seen last_seen count message (shortened)",
     "2026-11-12T17:17:30.595Z 2026-11-12T18:38:10.920Z 66 Failed to authenticate … Cf-Connecting-Ip:118.100.234.120 … User-Agent:curl/7.88.1",
     "2026-11-12T17:38:59Z 2026-11-12T17:46:29Z 2 … X-Service-Token:<credential omitted> (build-scoped JWT, build <app>, <workspace>)",
     "2026-11-12T17:38:25Z 2026-11-12T17:46:26Z 2 … X-Api-Key:<credential omitted>",
     "2026-11-12T18:32:04Z 2026-11-12T18:38:44Z 4 … <agent-token header>:<credential omitted>",
     "Success check: same query with -\"Failed to authenticate\" → 0 results."
    ],
    "note": "The 66-failure summary ends at 18:38:10.920 UTC, but a credential-specific excerpt continues to 18:38:44 UTC; the broader window is retained without adding those rows to 66. Credential values, prefixes and internal service names are omitted."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_ctrl"
     ],
     "result": "denied"
    }
   ],
   "n": 18,
   "num": "18"
  },
  {
   "id": "s18",
   "chapter": "c1",
   "start": "2026-11-12T18:00:05Z",
   "end": "2026-11-12T19:19:48Z",
   "precision": "second",
   "time_label": "Nov 12 · 18:00:05 → 19:19:48 UTC",
   "actor": "attacker",
   "title": "It runs twelve more probing builds and fetches their logs",
   "body": [
    "The attacker ran **twelve more builds**, then fetched each build’s log through the API. The workflow names advertised test areas: `i1040probe`, `i1170certs`, `i1170den`, `i1170den2`, `i1170den3`, `i1222`, `i1222b`, `i1222c`, `i1246net`, `i1246net2`, `i1246net3` and `i1294probe`.",
    "The numbers are interpreted as ARTEX task (“intent”) numbers leaking into workflow names, not successful-attack counts. October’s `i5938` and `i6084` are higher than these November numbers, suggesting a separate or reinstalled ARTEX database. The counters are per installation, may include other targets and have gaps, so they cannot measure the work directed at Bitrise."
   ],
   "outcome": "succeeded",
   "outcome_label": "Probing builds ran",
   "grade": "correlated",
   "detect": "Correlate workflow and API logs showing numbered probe, certificate or network names followed by repeated build-log fetches; use names as context, not proof.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "2026-11-12 18:00:05 i1040probe 18:03:57 i1170certs 18:07:59 i1170den 18:11:00 i1170den2 18:13:19 i1170den3",
     "2026-11-12 18:30:00 i1222 18:33:51 i1222b 18:36:40 i1222c 18:42:44 i1246net 18:46:55 i1246net2",
     "2026-11-12 18:49:47 i1246net3 19:19:48 i1294probe (from 74.211.97.67)",
     "GET /v0.1/apps/<app>/builds/<build>/log at 16:39:54, 19:31:25 …"
    ],
    "note": "Build times and names are directly recorded, but the ARTEX counter interpretation and database inference come from naming and code, not an ARTEX execution log. The log-retrieval excerpt illustrates requests rather than listing all twelve build-log fetches."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_ci"
     ],
     "result": "ok"
    },
    {
     "path": [
      "a_us",
      "b_ci"
     ],
     "result": "ok"
    }
   ],
   "n": 19,
   "num": "19"
  },
  {
   "id": "s19",
   "chapter": "c1",
   "start": "2026-11-12T19:13:00Z",
   "end": "2026-11-12T19:19:43Z",
   "precision": "minute",
   "time_label": "Nov 12 · 19:13 → 19:19:43 UTC",
   "actor": "attacker",
   "title": "It moves the same account, app and token to a Los Angeles server",
   "body": [
    "At 19:13 UTC, the attacker used its existing token from `74.211.97.67`, a rented Cluster Logic server in Los Angeles, to read its own `i871-probe` app. This was the first request from that address. At 19:19:43 UTC, the `auwiqns` account’s recorded sign-in IP changed to it.",
    "**The same account, app and token moved from the Kuala Lumpur address to the Los Angeles server.** That continuity ties the two addresses together. It does not establish the operator’s physical location."
   ],
   "outcome": "succeeded",
   "outcome_label": "Account move confirmed",
   "grade": "verified",
   "detect": "Alert on token and account logs showing an account associated with probing moving from a subscriber network to a rented server.",
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "2026-11-12T19:13:00Z 74.211.97.67 GET api.bitrise.io /v0.1/apps/<app> 200 curl/7.88.1",
     "CDC: <attacker account> current_sign_in_ip = 74.211.97.67 from 2026-11-12 19:19:43",
     "WHOIS 74.211.97.67: Cluster Logic Inc (CL-1210) — same registrant as 74.82.199.230"
    ],
    "note": "Application change history supplies the account-IP change, and our records identify the first request’s existing token and app. This is stronger evidence than shared user agents or a provider match; the shared provider alone does not link 74.82.199.230."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web"
     ],
     "result": "ok"
    }
   ],
   "n": 20,
   "num": "20"
  },
  {
   "id": "s30",
   "chapter": "c2",
   "start": "2026-11-13T09:37:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 13 · 09:37 UTC",
   "actor": "attacker",
   "title": "It probes the docs site, but the edge blocks the request",
   "body": [
    "The attacker tried server-side request forgery (SSRF), making a server fetch a URL of its choosing. Its request to `docs.bitrise.io` combined a cloud-metadata URL with a path aimed at `/etc/passwd`. **The edge blocked it before it reached the origin.** This was the first recorded block for `74.211.97.67`."
   ],
   "outcome": "denied",
   "outcome_label": "Blocked at edge",
   "grade": "verified",
   "detect": "Alert on URL-fetching endpoints receiving metadata-address URLs or filesystem traversal paths, including requests blocked at the edge.",
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "2026-11-13T09:37:00Z 74.211.97.67 GET docs.bitrise.io /og ?url=http://169.254.169.254/latest/meta-data/&path=../../etc/passwd&image=http://evil/… 403 origin=0 action=block"
    ]
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 21,
   "num": "21"
  },
  {
   "id": "s31",
   "chapter": "c2",
   "start": "2026-11-13T11:46:48Z",
   "end": "2026-11-13T11:47:08Z",
   "precision": "second",
   "time_label": "Nov 13 · 11:46:48 → 11:47:08 UTC",
   "actor": "attacker",
   "title": "It signs in to a test account last used in 2022",
   "body": [
    "At 11:46:48 UTC, the attacker signed in to a dormant internal test bot account. Two more sign-ins followed within 20 seconds. Starting at 11:45 UTC, one sign-in attempt each on three other bot accounts had been refused. Created in 2018 and last used in November 2022, the account still belonged to **the internal workspace that builds and tests Bitrise's open-source build steps**.",
    "Two-factor authentication was off. No password reset was requested, and no single sign-on identity was linked. That history points to password-based entry, but does not prove it. **Where the password came from is not established.**"
   ],
   "outcome": "succeeded",
   "outcome_label": "Signed in",
   "grade": "verified",
   "detect": "Alert when a long-inactive privileged account signs in from a new network, especially after failed attempts on neighboring machine accounts.",
   "stats": [
    {
     "value": "3",
     "label": "sign-ins in 20 seconds"
    }
   ],
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "2026-11-13 11:46:48 u 15→16 1→0 74.211.97.67 NULL",
     "2026-11-13 11:47:04 u 17→18 1→0 74.211.97.67 NULL",
     "2026-11-13 11:47:08 u 19→20 1→0 74.211.97.67 NULL",
     "CDC identities: no rows for user <employee> (no SSO/OAuth login)",
     "user <employee> member Organization <workspace> (snapshot 2025-06-20; removed 2026-11-13 19:26:43)"
    ],
    "note": "The selected change-history rows show sign-in counts, failed counts, source IPs and password-reset timestamps. Request logs record three refused attempts on other bots, not a failed attempt on this bot."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_bot",
      "i_ws"
     ],
     "result": "ok"
    }
   ],
   "n": 22,
   "num": "22"
  },
  {
   "id": "s32",
   "chapter": "c2",
   "start": "2026-11-13T11:48:36Z",
   "end": "2026-11-13T11:54:45Z",
   "precision": "second",
   "time_label": "Nov 13 · 11:48:36 → 11:54:45 UTC",
   "actor": "attacker",
   "title": "It requests signing files and creates its own access tokens",
   "body": [
    "One minute and 48 seconds after the sign-in, the attacker requested an Apple provisioning profile, which identifies where an app can run. It requested a build certificate at 11:48:40 UTC and an app's workflows at 11:48:47 UTC. Published research on ARTEX campaigns describes the same targeting of Apple signing certificates and provisioning profiles.",
    "At 11:54:45 UTC, the attacker created two web authentication tokens for itself under the compromised bot account. **The signing responses returned links**, not proof that every linked file was downloaded."
   ],
   "outcome": "succeeded",
   "outcome_label": "Signing links returned",
   "grade": "verified",
   "detect": "Alert on signing-material requests followed by token creation immediately after a dormant account resumes activity.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "11:48:36 | Provisioning profile of <app> | Apple signing",
     "11:48:40 | Build certificate of <app> | Apple signing",
     "11:48:47 | Workflows of <app> | Shows which secrets its builds use",
     "11:54:45 | Creates 2 website auth tokens as the bot | A third at 14:06:52",
     "GET /api/app/<app>/build_certificate/show.json 200",
     "GET /api/app/<app>/prov_profile_document/show.json 200"
    ],
    "note": "Request logs give the exact seconds and token creation; the edge excerpt groups signing requests into the 11:48 UTC minute. Token creation was at T+7m57s."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_bot",
      "i_ws",
      "c_sign"
     ],
     "result": "ok"
    }
   ],
   "n": 23,
   "num": "23"
  },
  {
   "id": "s33",
   "chapter": "c2",
   "start": "2026-11-13T11:55:29Z",
   "end": "2026-11-13T12:25:58Z",
   "precision": "second",
   "time_label": "Nov 13 · 11:55:29 → 12:25:58 UTC",
   "actor": "attacker",
   "title": "It reveals secrets by asking for them by name",
   "body": [
    "Eight minutes and 41 seconds after the sign-in, the attacker began revealing secrets in clear text through the web interface. It requested each by exact name: `BITRISE_API_TOKEN` at 11:55:29 UTC, a cloud storage credential at 11:55:43 UTC, then `GITHUB_TOKEN` at 11:55:49 UTC.",
    "These were Bitrise's own CI secrets, stored in our internal apps. They were not marked protected, so they were masked but an account with access could still reveal them. The initial session covered **29 distinct secret-value paths across about 20 internal apps** in roughly the first half hour. It also included chat credentials, certificate passphrases and AWS keys. The revealed values cannot be matched to later credential use."
   ],
   "outcome": "succeeded",
   "outcome_label": "Secrets revealed",
   "grade": "verified",
   "detect": "Alert on rapid secret-reveal requests across multiple apps, including requests by exact name without a preceding secret-list request.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "74.211.97.67 <employee> show 2026-11-13T11:55:29.712Z 2026-11-13T12:25:58.370Z 30 29",
     "11:55:29 /apps/<app>/secrets/BITRISE_API_TOKEN",
     "11:55:43 /apps/<app>/secrets/<secret>",
     "11:55:49 /apps/<app>/secrets/GITHUB_TOKEN",
     "12:22:34 /apps/<app>/secrets/<secret>",
     "12:24:58 /apps/<app>/secrets/<secret>",
     "12:25:58 /apps/<app>/secrets/<secret>",
     "GET /apps/<app>/secrets/BITRISE_API_TOKEN - 200 (OK) 23ms"
    ],
    "note": "The initial bot-session excerpt counts 30 reveal requests on 29 distinct paths; it does not cover the later, broader set of secret requests. Whether the names were known beforehand or learned from the workflows is not established."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_bot",
      "i_ws",
      "i_keys"
     ],
     "result": "ok"
    }
   ],
   "n": 24,
   "num": "24"
  },
  {
   "id": "s34",
   "chapter": "c2",
   "start": "2026-11-13T11:57:25Z",
   "end": "2026-11-13T19:53:50Z",
   "precision": "second",
   "time_label": "Nov 13 · 11:57:25 UTC",
   "actor": "attacker",
   "title": "It tries cloud keys, and some work",
   "body": [
    "Ten minutes and 37 seconds after the sign-in, the attacker began using cloud service-account keys from its address. This was about two minutes after the first cloud credential reveal. The first identity's calls were denied. A build-steps project identity for Terraform, an infrastructure configuration tool, made **396 successful calls out of 454** over the day.",
    "Secret values are not logged, so which secret became which key is linked by timing, not proven. The first three cloud identities made reads, listings and project lookups. No create, update, delete or permission-change calls were recorded."
   ],
   "outcome": "partial",
   "outcome_label": "Some keys worked",
   "grade": "correlated",
   "detect": "Correlate secret-reveal events with first-seen external use of service-account keys in the following minutes.",
   "stats": [
    {
     "value": "396 / 454",
     "label": "successful / total calls for one key"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "2026-11-13T11:57:25.345 2026-11-13T19:53:49.282 86 0 <service-account> <key>",
     "2026-11-13T11:57:49.175 2026-11-13T19:53:34.333 454 396 <service-account> <key>",
     "2026-11-13T11:58:40.023 2026-11-13T19:53:50.041 73 2 <service-account> <key>"
    ],
    "note": "The rows show first and last calls, total and successful calls, then the redacted principal and key. Only reads, listings and project lookups are recorded for these three identities."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_gcp"
     ],
     "result": "partial"
    }
   ],
   "n": 25,
   "num": "25"
  },
  {
   "id": "s35",
   "chapter": "c2",
   "start": "2026-11-13T11:59:22Z",
   "end": "2026-11-13T18:48:00Z",
   "precision": "minute",
   "time_label": "Nov 13 · 11:59:22 UTC",
   "actor": "attacker",
   "title": "It downloads Bitrise's own signing files",
   "body": [
    "Twelve minutes and 34 seconds after the sign-in, the attacker downloaded the first Apple signing file from cloud storage. It downloaded **up to 81 Apple signing files** from the primary and backup buckets. Other successful reads included App Store Connect API keys and Android keystores. These were Bitrise's own signing files.",
    "It also read certificate passphrases from internal build-step apps at 12:23–12:26 UTC. It tried AWS keys found in secrets from 12:05 UTC. Those calls were denied because the key had already been rotated."
   ],
   "outcome": "partial",
   "outcome_label": "Signing files read",
   "grade": "verified",
   "detect": "Alert on external reads of signing-file objects and correlate them with certificate-passphrase reveals and denied use of already-rotated cloud keys.",
   "stats": [
    {
     "value": "81",
     "label": "Apple signing files, upper bound"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "Selected successful storage.objects.get:",
     "11:59:22 <bucket>/<signing-file>.p12",
     "12:03:06 <bucket>/<signing-file>.p8",
     "12:07:34 <bucket>/<signing-file>.p12",
     "12:09:36 <bucket>/<signing-file>.keystore",
     "12:10:03 <bucket>/<signing-file>.p8",
     "14:34:29–14:35:05 <bucket>/<signing-file>.p12 (15 files)"
    ],
    "note": "The selected cloud rows generalize object names; the 81-file upper bound also includes later backup reads. The passphrase window and AWS denial are from our records; no raw AWS request excerpt is shown."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_sign"
     ],
     "result": "ok"
    },
    {
     "path": [
      "a_us",
      "i_keys",
      "c_planes"
     ],
     "result": "denied"
    }
   ],
   "n": 26,
   "num": "26"
  },
  {
   "id": "s36",
   "chapter": "c2",
   "start": "2026-11-13T12:22:00Z",
   "end": "2026-11-13T17:33:08Z",
   "precision": "minute",
   "time_label": "Nov 13 · 12:22 → 17:33 UTC",
   "actor": "attacker",
   "title": "It reads build logs of Bitrise’s own apps, and 13 customer logs",
   "body": [
    "Through the API, the attacker read **about 870 build logs from Bitrise’s own internal apps** between 12:22 and 17:33 UTC. Build logs can contain secrets that were not masked.",
    "In the same activity it read **13 diagnostic build logs from May 2026 that belonged to customers**. They contain short snippets of source or test code, a few lines at a time; one contained a credential and another an email address. Every customer concerned was contacted.",
    "The cloud-storage downloads at 15:40–17:33 UTC were the same reads, not additional logs."
   ],
   "outcome": "succeeded",
   "outcome_label": "Build logs read",
   "grade": "verified",
   "detect": "Alert on one identity or source retrieving build logs across many apps, joining API requests and signed storage downloads so they are not counted twice.",
   "stats": [
    {
     "value": "about 870",
     "label": "build logs from Bitrise’s own apps"
    },
    {
     "value": "13",
     "label": "customer diagnostic logs"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "principal <service-account> (signed URL) callerIp 74.211.97.67",
     "first 2026-11-13T15:40:05.088 last 2026-11-13T17:33:08.629 819 storage.objects.get, 819 OK"
    ],
    "note": "The storage rows cover only part of the API activity. In total about 880 build logs were read across 52 apps: 13 customer diagnostic logs, and the rest from Bitrise’s own internal apps. Storage downloads must not be added to that total."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_tokens",
      "c_logs"
     ],
     "result": "ok"
    }
   ],
   "n": 27,
   "num": "27"
  },
  {
   "id": "s37",
   "chapter": "c2",
   "start": "2026-11-13T12:23:03Z",
   "end": "2026-11-13T17:28:05Z",
   "precision": "second",
   "time_label": "Nov 13 · 12:23:03 UTC",
   "actor": "attacker",
   "title": "It uses an engineer's token to reach more internal workspaces",
   "body": [
    "Thirty-six minutes and 15 seconds after the sign-in, the attacker used an engineer's API token from `74.211.97.67`. The real engineer was active from another country. The token opened **more than 20 internal workspaces**.",
    "The attacker then read CI secrets broadly across those workspaces: 1,842 single-secret requests were answered HTTP 200 on **385 of Bitrise's own internal apps**. This is an upper bound on requests, not a count of returned values: an empty answer also returns 200, and secret values are not logged.",
    "It targeted code-host, container-registry, package-registry, edge-provider, chat and observability tokens, cloud keys and an SSH private key. How the engineer's token was obtained is not established."
   ],
   "outcome": "succeeded",
   "outcome_label": "Broader internal access",
   "grade": "verified",
   "detect": "Alert on an API identity used concurrently from different countries and on sudden secret-list or reveal activity across many workspaces.",
   "stats": [
    {
     "value": "385",
     "label": "internal Bitrise apps with single-secret HTTP 200s (upper bound)"
    }
   ],
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "74.211.97.67 2026-11-13 12:23:03 → 17:28:05 (attacker)",
     "<employee> show 12:24:44.605 → 17:27:56.376 75 reads / 75 paths",
     "<employee> index 12:41:18.277 → 16:40:54.112 139 / 133",
     "2,656 secret-list requests on 1,087 apps and 1,842 single-secret requests answered 200 on 385 apps over 626 names (rehydrated logs; upper bound)."
    ],
    "note": "The identity-specific excerpt covers fewer requests than the full set of recorded requests. Every app counted in the last line was one of Bitrise's own internal apps. No exact secret-to-token match is established."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_tokens",
      "i_ws"
     ],
     "result": "ok"
    }
   ],
   "n": 28,
   "num": "28"
  },
  {
   "id": "s38",
   "chapter": "c2",
   "start": "2026-11-13T12:41:00Z",
   "end": "2026-11-13T12:58:56Z",
   "precision": "minute",
   "time_label": "Nov 13 · 12:41 → 12:58:56 UTC",
   "actor": "attacker",
   "title": "It fails to sign in to more bots, but another token works",
   "body": [
    "The attacker made nine more sign-in attempts on other bot names from 12:41 to 12:56 UTC. **All failed.** It separately used an internal service account's token to list builds and read build logs from 12:45:55 to 12:58:56 UTC. How it was obtained is not established."
   ],
   "outcome": "partial",
   "outcome_label": "Partly worked",
   "grade": "verified",
   "detect": "Alert on repeated bot-account sign-in failures and on service-account tokens used from a network absent from their normal history.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "A second round of 9 logins on other bot names (12:41–12:56) all failed.",
     "<employee> current_sign_in_ip 74.211.97.67 2026-11-13 12:45:55 → 12:58:56 (8 sign-ins)",
     "12:48:51 GET /v0.1/apps/<app>/builds?limit=50",
     "12:52:20 GET …/builds/<build>/log",
     "12:54:06 GET …/builds/<build> (python-requests/2.34.2)"
    ],
    "note": "Request logs record the failed sign-ins and selected build requests. Database change history gives the service-account interval."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_bot"
     ],
     "result": "denied"
    },
    {
     "path": [
      "a_us",
      "b_web",
      "i_tokens",
      "c_logs"
     ],
     "result": "ok"
    }
   ],
   "n": 29,
   "num": "29"
  },
  {
   "id": "s91",
   "chapter": "c2",
   "start": "2026-11-13T12:54:10Z",
   "end": "2026-11-13T18:08:10Z",
   "precision": "second",
   "time_label": "Nov 13 · 12:54:10 → 18:08:10 UTC",
   "actor": "attacker",
   "title": "It reads Employee Hub’s code, settings and stored data through our edge provider’s API",
   "body": [
    "Among the CI secrets the attacker read by name with the engineer’s token (xref:s37|28) was an API token for our edge provider, which hosts Employee Hub, an internal dashboard for Bitrise staff. Thirty-five seconds after the first of those reads, the attacker made its first call to the edge provider’s API.",
    "From 12:54 UTC it read Employee Hub in 37 requests: it downloaded the dashboard’s code and read its settings and its data store. The settings hold the dashboard’s own secrets, and the edge provider returned only their names, not their values. All 37 requests were reads; nothing was changed.",
    "Employee Hub is the dashboard whose access key the attacker used about five hours later to read a customer contact list (xref:s90|35A). How it obtained that key is not established. Every edge-provider token the attacker used has been revoked."
   ],
   "outcome": "succeeded",
   "outcome_label": "Dashboard read",
   "grade": "verified",
   "detect": "Alert on API-token calls to your edge or hosting provider from addresses that are not your CI or your staff.",
   "stats": [
    {
     "value": "37",
     "label": "read requests on Employee Hub"
    },
    {
     "value": "35 s",
     "label": "from the first secret read to the first API call"
    }
   ],
   "evidence": {
    "source": "Edge provider audit log",
    "lines": [
     "2026-11-13T12:24:44.605Z first secret value read with the engineer’s token (step 28); 12:25:19.187Z first edge-provider API call from 74.211.97.67",
     "Edge provider audit log, 74.211.97.67, Employee Hub resources: 37 requests, all GET, all 200, 12:54:10Z → 18:08:10Z",
     "12:54:10Z → 14:57:29Z settings read ×6; 13:20:26Z code download ×1",
     "13:34:03Z → 18:08:10Z site project reads ×6, data store reads ×24",
     "Dashboard settings: the API returns secret values by name only; no reporting-system key among the settings"
    ],
    "note": "The audit log records each request, its token and its result, not the content returned."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_tokens",
      "b_tools"
     ],
     "result": "ok"
    }
   ],
   "n": 30,
   "num": "29A"
  },
  {
   "id": "s39",
   "chapter": "c2",
   "start": "2026-11-13T14:59:13Z",
   "end": "2026-11-13T15:06:11Z",
   "precision": "second",
   "time_label": "Nov 13 · 14:59:13 → 15:06:11 UTC",
   "actor": "attacker",
   "title": "It tries about 40 cloud keys, but most are denied",
   "body": [
    "The attacker tried about 40 harvested cloud service-account keys in seven minutes. **Most were denied.** A few worked with narrow rights, including bucket listings in a small number of projects. How each key was obtained is not established."
   ],
   "outcome": "partial",
   "outcome_label": "Most keys denied",
   "grade": "verified",
   "detect": "Alert when one external source presents many distinct service-account identities within minutes, including identities whose calls are all denied.",
   "stats": [
    {
     "value": "about 40",
     "label": "cloud keys tried in seven minutes"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "principals first used 14:59–15:06 (total / succeeded)",
     "<service-account> 4/0, <service-account> 4/0, <service-account> 4/0",
     "<service-account> 33/0, <service-account> 4/0, <service-account> 38/0",
     "<service-account> 7/0, <service-account> 4/0, <service-account> 29/2",
     "<service-account> 4/0, <service-account> 5/0, <service-account> 51/1",
     "<service-account> 5/0, <service-account> 4/0, <service-account> 43/4"
    ],
    "note": "The rows show selected principal counts; the approximate key count and exact window are from the responders' record. The listed counts are operations, not resources or downloaded files."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_gcp"
     ],
     "result": "partial"
    }
   ],
   "n": 31,
   "num": "30"
  },
  {
   "id": "s40",
   "chapter": "c2",
   "start": "2026-11-13T15:05:11Z",
   "end": "2026-11-13T19:53:30Z",
   "precision": "second",
   "time_label": "Nov 13 · 15:05:11 → 19:53:30 UTC",
   "actor": "attacker",
   "title": "It uses a sandbox key to read test secrets and infrastructure state",
   "body": [
    "The attacker used a sandbox project's test key with broad rights: **957 of its 1,040 calls succeeded**. It read 44 distinct secrets through 123 successful value-read requests in Secret Manager, the cloud secret store. All 44 were credentials of the sandbox environment; none was a production secret. These included a test key for an internal GitHub App and the admin secret of a test build control plane. The App key is not the key of the Bitrise GitHub App that customers install.",
    "It also read Terraform state for test environments, records of deployed infrastructure that can contain credentials. Secret names alone do not prove which later credential use came from each read. How the sandbox project's key was obtained is not established."
   ],
   "outcome": "succeeded",
   "outcome_label": "Sandbox secrets read",
   "grade": "verified",
   "detect": "Alert on test identities reading many distinct secrets or infrastructure-state objects, especially from outside their expected automation networks.",
   "stats": [
    {
     "value": "957 / 1,040",
     "label": "successful / total calls"
    },
    {
     "value": "44",
     "label": "distinct secrets read"
    },
    {
     "value": "123",
     "label": "successful secret-value reads"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "principal <service-account> key <key>",
     "2026-11-13T15:05:11.253 → 19:53:30.736 1040 calls, 957 OK",
     "AccessSecretVersion OK 15:12:15.937 → 19:36:00.154 123 calls, 44 distinct secrets (projects/<project>/secrets/…):",
     "<secret>, <secret>, <secret>, <secret>",
     "+ 23 test/sandbox secrets",
     "storage.objects.get OK: <bucket>/<object>.tfstate, <bucket>/<object>.tfstate, <bucket>/*/<object>.tfstate (12)"
    ],
    "note": "Selected audit-log rows have secret and resource names generalized. This project had secret-value read audit logging enabled; the excerpt supports value-read requests rather than merely secret-name listings. The line \"+ 23 test/sandbox secrets\" abbreviates part of the list; all 44 belong to the sandbox environment."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_gcp"
     ],
     "result": "ok"
    }
   ],
   "n": 32,
   "num": "31"
  },
  {
   "id": "s41",
   "chapter": "c2",
   "start": "2026-11-13T15:05:45Z",
   "end": "2026-11-13T15:57:33Z",
   "precision": "second",
   "time_label": "Nov 13 · 15:05:45 → 15:57:33 UTC",
   "actor": "attacker",
   "title": "It clones private code, but a push changes nothing",
   "body": [
    "The attacker used two deploy keys, credentials for repository access, to clone Bitrise's private repositories. A push at 15:06:05 UTC, seven seconds after a clone, **changed nothing**. No repository reference update was recorded, and no build was triggered. How the keys were obtained is not established."
   ],
   "outcome": "partial",
   "outcome_label": "Cloned without changes",
   "grade": "verified",
   "detect": "Alert on deploy-key use outside CI networks and on push attempts by credentials that normally only clone repositories.",
   "evidence": {
    "source": "GitHub audit log export",
    "lines": [
     "2026-11-13T15:05:45Z git.clone deploy_key <repo> key <key>",
     "2026-11-13T15:05:58Z git.clone deploy_key <repo> key <key>",
     "2026-11-13T15:06:05Z git.push deploy_key <repo> key <key>",
     "2026-11-13T15:57:24Z / 15:57:33Z git.clone (x2) <repo>",
     "protected_branch.rejected_ref_update for this repo: none"
    ],
    "note": "Our records show no repository reference update after the legitimate 12:58:52 UTC update. A recorded push operation is not proof that a change landed; the reason it changed nothing is not established."
   },
   "map": [
    {
     "path": [
      "a_us",
      "c_gh"
     ],
     "result": "partial"
    }
   ],
   "n": 33,
   "num": "32"
  },
  {
   "id": "s42",
   "chapter": "c2",
   "start": "2026-11-13T16:11:00Z",
   "end": "2026-11-13T19:52:00Z",
   "precision": "minute",
   "time_label": "Nov 13 · 16:11 → 19:52 UTC",
   "actor": "attacker",
   "title": "It tries control-plane credentials, but every request is rejected",
   "body": [
    "The attacker tried about 20 forged or misused JSON Web Tokens (JWTs), signed authentication tokens, against the build control-plane admin API. **All were rejected.** Requests presenting the admin secret read from the sandbox (xref:s40|31) were also rejected. The attempts began before our investigation and continued during the response."
   ],
   "outcome": "denied",
   "outcome_label": "Authentication rejected",
   "grade": "verified",
   "detect": "Alert on repeated control-plane authentication failures that cycle through token formats and credential-header types from one source.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "2026-11-13T19:38:56Z 2026-11-13T19:39:23Z 2 … <admin-secret-header>:<secret> Cf-Connecting-Ip:74.211.97.67",
     "Success check: same query with -\"Failed to authenticate\" → 0 results."
    ],
    "note": "The rows show admin-secret failures and a check that found no accepted requests. Our records show about 20 JWT attempts during 16:11–19:52 UTC; credential values are omitted."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_ctrl"
     ],
     "result": "denied"
    }
   ],
   "n": 34,
   "num": "33"
  },
  {
   "id": "s43",
   "chapter": "c2",
   "start": "2026-11-13T16:30:20Z",
   "end": "2026-11-13T17:25:47Z",
   "precision": "second",
   "time_label": "Nov 13 · 16:30:20 → 17:25:47 UTC",
   "actor": "attacker",
   "title": "It uses a bot token to clone eight internal repositories",
   "body": [
    "The attacker used a bot account's classic personal access token to clone **eight internal repositories**. Cloning began at 16:30:20 UTC and continued after our investigation started. A GitHub token revealed earlier is a possible source. How it was obtained is not established."
   ],
   "outcome": "succeeded",
   "outcome_label": "Internal code cloned",
   "grade": "verified",
   "detect": "Alert on bot tokens cloning multiple private repositories from a first-seen external address.",
   "stats": [
    {
     "value": "8",
     "label": "internal repositories cloned"
    }
   ],
   "evidence": {
    "source": "GitHub audit log export",
    "lines": [
     "2026-11-13T16:30:20Z git.clone <service-account> <repo> PAT (classic)",
     "2026-11-13T16:36:58Z git.clone <service-account> <repo>",
     "2026-11-13T16:37:05Z git.clone <service-account> <repo>",
     "2026-11-13T16:46:47Z … 16:47:18Z <repo>, <repo>, <repo>, <repo>",
     "2026-11-13T17:25:47Z git.clone <service-account> <repo>"
    ],
    "note": "Repository names, bot identity and all authentication fragments are omitted. The first clone time is not the time at which responders detected the access."
   },
   "map": [
    {
     "path": [
      "a_us",
      "c_gh"
     ],
     "result": "ok"
    }
   ],
   "n": 35,
   "num": "34"
  },
  {
   "id": "s44",
   "chapter": "c3",
   "start": "2026-11-13T16:32:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 13 · 16:32 UTC",
   "actor": "bitrise",
   "title": "We begin investigating suspicious behavior",
   "body": [
    "We began investigating suspicious behavior at **16:32 UTC**. The attacker continued expanding access while the investigation was under way."
   ],
   "outcome": "action",
   "outcome_label": "Investigation started",
   "grade": "reported",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "November 13, 16:32 UTC. Promptly after identifying suspicious behavior, an investigation was initiated; meanwhile, the attacker expanded their access as the investigation was under way."
    ],
    "note": "The time is from the responders' record."
   },
   "map": [],
   "n": 36,
   "num": "35"
  },
  {
   "id": "s90",
   "chapter": "c3",
   "start": "2026-11-13T17:35:42Z",
   "end": "2026-11-13T17:54:25Z",
   "precision": "second",
   "time_label": "Nov 13 · 17:35:42 → 17:54:25 UTC",
   "actor": "attacker",
   "title": "It uses an internal dashboard’s access key to read a customer contact list",
   "body": [
    "Bitrise staff use an internal dashboard called Employee Hub. One of its pages highlights customers we are proud to work with and shows their new trials and renewals. The dashboard draws that list from an internal reporting system. By now the attacker had been reading Employee Hub’s settings, code and stored data for more than four hours (xref:s91|29A). It first probed the reporting system without credentials for about fifteen minutes and got no data. Then it presented an access key that belonged to the dashboard and requested the list directly. How it obtained that key is not established.",
    "The list has **150 entries**, one per customer account. Each entry holds the customer’s name and account ID, one contact email address, a trial or renewal date and, where assigned, the names of the Bitrise staff who manage the account. Of the 150 email addresses, 92 belong to individuals, 52 are shared team mailboxes such as billing or IT, and 6 could not be classified. The list holds no passwords, secrets, code-signing files, source code or build data. No customer workspace was accessed in this step.",
    "Our edge request records place the session at the attacker’s main address, `74.211.97.67`, and the reporting system’s own log matches them to the second. The key made **28 calls in 76 seconds** and ran four queries. Two returned the two halves of the list; the other two returned no customer data. All four were answered. The query history for that day shows the key ran nothing else beyond its hourly routine, and its requests for administrative data were refused. The reporting system was taken offline that evening; by Nov 17 its access keys had been deleted."
   ],
   "outcome": "succeeded",
   "outcome_label": "Contact list read",
   "grade": "verified",
   "detect": "Alert when an integration key is used outside its fixed routine or from a network you have not seen before, and when it is refused on administrative requests. Limit each key to the data its job needs and give it an expiry.",
   "stats": [
    {
     "value": "150",
     "label": "contact email addresses on the list"
    },
    {
     "value": "28",
     "label": "calls in 76 seconds"
    },
    {
     "value": "4",
     "label": "queries answered"
    }
   ],
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "Edge request sample (about 1 request in 4), client 74.211.97.67, host <reporting-system>:",
     "2026-11-13T17:35:42Z → 17:50:56Z 13 sampled requests without credentials (curl/7.88.1); every request for data answered 401",
     "2026-11-13T17:51:12Z first request with the key, 200 (curl/7.88.1)",
     "2026-11-13T17:51:26Z → 17:52:30Z query calls, 200 or 202, python-requests/2.34.2 (9 sampled, about 27 estimated)",
     "2026-11-13T17:54:15Z → 17:54:19Z 2 sampled requests with the key, 200 (curl/7.88.1)",
     "Reporting-system log: 28 query calls as <dashboard key>, 17:51:17Z → 17:52:33Z, all 200 or 202",
     "Reporting-system log: the calls that ran the four queries: 200 at 17:51:43 (1,456 ms), 17:51:54 (1,165 ms), 17:52:20 (1,104 ms), 17:52:33 (892 ms)",
     "Query history: 17:51:40Z <customer list, trials> 62 rows; 17:51:52Z <customer list, paying> 88 rows",
     "Query history: 17:52:18Z and 17:52:31Z two further queries; neither returned customer data",
     "Query history, <dashboard key>, Nov 13: 42 routine runs (hourly) + the 4 above; no other query",
     "Reporting-system log: 17:53:59Z → 17:54:07Z 3 requests for administrative data (users, settings, permission groups), all 403",
     "Contact list: 150 rows, 150 distinct account IDs, 150 distinct email addresses on 124 domains",
     "Email addresses by shape: 92 individual (63 at a company domain, 29 at a consumer mail domain), 52 shared mailbox, 6 unclassified"
    ],
    "note": "The edge rows are a sample fixed when the requests were logged; the estimate weights each row by its sample interval. The four responses that carried the results are not individually in the sample, and the reporting system’s own log holds no source address. Email addresses were classified by their shape (for example billing@, or a first and last name), not by asking the account owners. While probing, the attacker’s agent used the client name probe-1592. That number falls between two ARTEX counter readings, i1294 on Nov 12 and i1655 later on Nov 13; reading it as the same counter is our interpretation. The clean-up is as reported by the system’s owners. Hostnames, request paths, report names and the key’s name are omitted."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_tools"
     ],
     "result": "ok"
    }
   ],
   "n": 37,
   "num": "35A"
  },
  {
   "id": "s45",
   "chapter": "c3",
   "start": "2026-11-13T17:39:00Z",
   "end": "2026-11-13T20:06:17Z",
   "precision": "minute",
   "time_label": "Nov 13 · 17:39 → 20:06 UTC",
   "actor": "attacker",
   "title": "It tries tokens for more user accounts",
   "body": [
    "The attacker tried more user-account tokens between 17:39 and 20:06 UTC. Requests for **three additional user accounts** began at 18:33:09.770 UTC, with four requests recorded. How the tokens were obtained is not established."
   ],
   "outcome": "observed",
   "outcome_label": "More tokens tried",
   "grade": "verified",
   "detect": "Alert when one external address presents tokens for several user identities, even if each identity makes only one or two requests.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "74.211.97.67 <employee> 2026-11-13T18:33:09.770Z 2026-11-13T20:05:28.022Z 2",
     "74.211.97.67 <employee> 2026-11-13T20:04:44.708Z 2026-11-13T20:04:44.708Z 1",
     "74.211.97.67 <employee> 2026-11-13T20:06:17.768Z 2026-11-13T20:06:17.768Z 1"
    ],
    "note": "The broader token-trial window begins at 17:39 UTC; the three-account, four-request record begins later and does not identify three distinct employees. The rows give no response status codes."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_tokens"
     ],
     "result": "partial"
    }
   ],
   "n": 38,
   "num": "36"
  },
  {
   "id": "s62",
   "chapter": "c3",
   "start": "2026-11-13T17:42:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 13 · 17:42 UTC",
   "actor": "bitrise",
   "title": "We declare a SEV-1, our highest incident level",
   "body": [
    "We declared a SEV-1, our highest incident level, at **17:42 UTC**. At first the attack seemed contained. Then new findings kept arriving, and the facts were changing by the minute."
   ],
   "outcome": "action",
   "outcome_label": "SEV-1 declared",
   "grade": "reported",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "We declared a SEV-1, our highest incident level at 17:42."
    ],
    "note": "The time is from Bitrise's published preliminary review of Nov 18, 2026."
   },
   "map": [],
   "n": 39,
   "num": "37"
  },
  {
   "id": "s46",
   "chapter": "c3",
   "start": "2026-11-13T17:57:49Z",
   "end": "2026-11-13T18:05:13Z",
   "precision": "second",
   "time_label": "Nov 13 · 17:57:49 → 18:05:13 UTC",
   "actor": "attacker",
   "title": "It uses an existing OAuth grant to read Workspace data",
   "body": [
    "The attacker used an employee's OAuth grant, permission previously given to an internal app to call Google Workspace APIs. It made **61 API calls** covering calendar entries, the internal directory and two internal spreadsheets.",
    "No attacker address was recorded signing in to a Workspace account. This access used an existing grant, so login records alone would not show it. How the grant's credentials were obtained is not established."
   ],
   "outcome": "succeeded",
   "outcome_label": "Workspace data read",
   "grade": "verified",
   "detect": "Monitor OAuth-token and API-activity reports as well as sign-ins, and alert on calendar or directory enumeration from a first-seen network.",
   "stats": [
    {
     "value": "61",
     "label": "Workspace API calls"
    }
   ],
   "evidence": {
    "source": "Google Workspace audit reports",
    "lines": [
     "61 events, 2026-11-13T17:57:49Z → 18:05:12Z, actor <employee>, app <app>",
     "49 calendar.events.list, 4 people.listDirectoryPeople, 3 calendarList.list, 2 sheets.values.get, 2 sheets.get, 1 people.searchDirectoryPeople",
     "sum(num_response_bytes) = 964,330",
     "18:04:59, 18:05:03 <document>",
     "18:05:08, 18:05:13 <document>",
     "login ip <each of 118.100.234.120, 74.211.97.67, 74.82.199.230, 95.40.73.129>: 0 events"
    ],
    "note": "The token-event report ends at 18:05:12 UTC; the separate document-access report includes an event at 18:05:13 UTC. Document titles, IDs, the employee identity and the OAuth client ID are omitted."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_tokens",
      "c_gws"
     ],
     "result": "ok"
    }
   ],
   "n": 40,
   "num": "38"
  },
  {
   "id": "s47",
   "chapter": "c3",
   "start": "2026-11-13T19:13:29Z",
   "end": "2026-11-13T19:54:20Z",
   "precision": "second",
   "time_label": "Nov 13 · 19:13:29 → 19:54:20 UTC",
   "actor": "attacker",
   "title": "It uses an engineer's cloud login to read infrastructure state",
   "body": [
    "The attacker used an engineer's own cloud command-line login rather than a service-account key. **All 294 recorded calls succeeded**, including 237 Terraform state-object reads. State can contain plain-text credentials as well as infrastructure details. How the credential was obtained is not established."
   ],
   "outcome": "succeeded",
   "outcome_label": "State objects read",
   "grade": "verified",
   "detect": "Alert on personal cloud command-line credentials used from hosting-provider networks and on unusual batches of infrastructure-state reads.",
   "stats": [
    {
     "value": "294 / 294",
     "label": "successful / total calls"
    },
    {
     "value": "237",
     "label": "Terraform state-object reads"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "principal <employee> 2026-11-13T19:13:29.447 → 19:54:20.530 294 calls / 294 OK",
     "storage.objects.get 237 (<bucket> 232, <bucket> 5)",
     "ListSecrets 23, storage.buckets.list 14, ListSecretVersions 3 (19:36:40–19:36:49), GetIamPolicy 3, instances.aggregatedList 1, ListClusters 1"
    ],
    "note": "The operation breakdown is selective, not a reconciliation of all 294 calls. The 237 state-object GETs are operations, not an assertion of 237 unique files."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_tokens",
      "c_gcp"
     ],
     "result": "ok"
    }
   ],
   "n": 41,
   "num": "39"
  },
  {
   "id": "s48",
   "chapter": "c3",
   "start": "2026-11-13T19:20:46Z",
   "end": "2026-11-13T20:06:30Z",
   "precision": "second",
   "time_label": "Nov 13 · 19:20:46 → 20:06:30 UTC",
   "actor": "attacker",
   "title": "It tests webhooks, but internal access remains unproven",
   "body": [
    "The attacker sent four probes against a nonexistent workspace, then 23 test-webhook requests from its own workspace. Those 23 requests ran from 19:26:55 to 20:06:30 UTC. **Every one returned HTTP 404.** The feature asks Bitrise's server to fetch a supplied URL, making this another SSRF attempt.",
    "The destination URLs are not logged. An HTTP 404 does not establish whether an internal destination was reached."
   ],
   "outcome": "unknown",
   "outcome_label": "All returned 404",
   "grade": "correlated",
   "detect": "Alert on repeated test-webhook requests and log their destinations safely so private, link-local and metadata targets can be identified.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "2026-11-13T19:20:46Z POST /workspaces/nope/outgoing-webhooks/test 401",
     "19:20:49 POST /workspaces/nope/outgoing-webhooks 401",
     "2026-11-13T19:23:30Z POST /workspaces/nope/outgoing-webhooks/test 422",
     "19:23:38 POST /workspaces/nope/outgoing-webhooks 422",
     "2026-11-13T19:26:55Z → 20:06:30Z POST /workspaces/<workspace>/outgoing-webhooks/test 404 x23"
    ],
    "note": "The logs record the requests and response codes, but not their destinations or any resulting internal access. The SSRF interpretation follows the feature's URL-fetching behavior."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "b_ssrf"
     ],
     "result": "partial"
    }
   ],
   "n": 42,
   "num": "40"
  },
  {
   "id": "s50",
   "chapter": "c3",
   "start": "2026-11-13T19:26:43Z",
   "end": "2026-11-13T19:34:38Z",
   "precision": "second",
   "time_label": "Nov 13 · 19:26:43 → 19:34:38 UTC",
   "actor": "bitrise",
   "title": "We remove the bot's membership and lock its account",
   "body": [
    "We removed the dormant bot from the internal build-steps workspace at **19:26:43 UTC** and locked its account at **19:34:38 UTC**. This contained the entry account, but did not revoke credentials already copied from its workspace."
   ],
   "outcome": "action",
   "outcome_label": "Bot access removed",
   "grade": "verified",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "users_roles <employee> Organization <workspace> member op=d 2026-11-13 19:26:43",
     "users <employee> locked_at 2026-11-13 19:34:38"
    ],
    "note": "Selected membership-deletion and account-lock records with internal identifiers removed."
   },
   "map": [
    {
     "path": [
      "i_bot",
      "i_ws"
     ],
     "result": "defense"
    }
   ],
   "n": 43,
   "num": "42"
  },
  {
   "id": "s51",
   "chapter": "c3",
   "start": "2026-11-13T19:47:02Z",
   "end": "2026-11-13T21:29:36Z",
   "precision": "second",
   "time_label": "Nov 13 · 19:47:02 UTC",
   "actor": "attacker",
   "title": "It uses an organization-wide key to reach 502 cloud projects",
   "body": [
    "The attacker began using an organization-wide infrastructure key created in 2022. It made **2,779 calls, with 2,183 successes**, touching 502 cloud projects. Not every request in every project succeeded.",
    "Across multiple credentials, the attacker downloaded 236 production Terraform state files between 19:32 and 20:15 UTC. This began before this key's first recorded use, so the total is not attributed to this key alone. We treated every secret in those files as exposed and rotated it.",
    "Cloud monitoring counted 46 successful value-read requests to the cloud secret store by this identity in a production project from 20:16 to 20:28 UTC. Value-read audit records were unavailable there, leaving secret names and links to later credential use unproven. How the key was obtained is not established."
   ],
   "outcome": "partial",
   "outcome_label": "Broad cloud reach",
   "grade": "verified",
   "stats": [
    {
     "value": "2,183 / 2,779",
     "label": "successful / total calls"
    },
    {
     "value": "502",
     "label": "cloud projects touched"
    },
    {
     "value": "236",
     "label": "production state files across credentials"
    }
   ],
   "detect": "Alert when one infrastructure identity enumerates hundreds of projects or begins reading production secrets and state from an external network.",
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "principal <service-account> key <key> (validAfter 2022-01-21T14:24:25Z)",
     "2026-11-13T19:47:02.560 → 21:29:36.212 2779 calls, 2183 OK, 502 projects",
     "ListSecrets OK 250, storage.buckets.list OK 358",
     "20:16 1, 20:17 3, 20:18 1, 20:19 6, 20:20 2, 20:21 2, 20:23 2 (+1x404), 20:27 20, 20:28 9 → 46 x HTTP 200"
    ],
    "note": "The final line counts AccessSecretVersion calls in cloud monitoring, not value-read audit records. The 236 state files span multiple credentials and must not be added to state-object operation counts."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_gcp"
     ],
     "result": "partial"
    }
   ],
   "n": 44,
   "num": "43"
  },
  {
   "id": "s52",
   "chapter": "c3",
   "start": "2026-11-13T19:52:26Z",
   "end": "2026-11-13T20:30:23Z",
   "precision": "second",
   "time_label": "Nov 13 · 19:52:26 → 20:30:23 UTC",
   "actor": "attacker",
   "title": "It uses more credentials to clone infrastructure repositories",
   "body": [
    "The attacker used a second bot token, an internal GitHub App's private key and a machine deploy key to clone infrastructure repositories. It used the internal App to create an installation token, a credential scoped to one installation, before a clone. This is the App whose test key was among the secrets read from the sandbox project in xref:s40|31. It is a different App from the Bitrise GitHub App that customers install. The final machine-key burst cloned ten repositories in about four minutes.",
    "Across the whole day, it cloned **28 private repositories**, not 28 additional repositories in this interval. How the bot token and the deploy key were obtained is not established."
   ],
   "outcome": "succeeded",
   "outcome_label": "Infrastructure code cloned",
   "grade": "verified",
   "stats": [
    {
     "value": "28",
     "label": "private repositories cloned all day"
    }
   ],
   "detect": "Alert on installation-token creation outside backend networks and on machine identities cloning many infrastructure repositories in a short burst.",
   "evidence": {
    "source": "GitHub audit log export",
    "lines": [
     "2026-11-13T19:52:26Z git.clone <service-account> <repo> (PAT classic)",
     "2026-11-13T19:56:07Z GET /app 200 JWT <app> 74.211.97.xxx UA \"recon\"",
     "2026-11-13T19:56:18Z POST /app/installations/<installation>/access_tokens 201 JWT <app>",
     "2026-11-13T19:56:23Z GET /installation/repositories 200 INTEGRATION_SERVER_TO_SERVER",
     "2026-11-13T19:58:14Z git.clone <service-account> <repo> (GitHub App server-to-server token)",
     "2026-11-13T20:02:35Z / 20:23:46Z git.clone <service-account> <repo>, <repo>",
     "2026-11-13T20:26:18Z → 20:30:23Z git.clone <service-account> ×10 (<repo>)"
    ],
    "note": "GitHub masks the last IP octet; App IDs, token fragments, repository names and key fingerprints are omitted. This internal App is different from the Bitrise GitHub App used later."
   },
   "map": [
    {
     "path": [
      "a_us",
      "c_gh"
     ],
     "result": "ok"
    }
   ],
   "n": 45,
   "num": "44"
  },
  {
   "id": "s49",
   "chapter": "c3",
   "start": "2026-11-13T20:26:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 13 · 20:26 UTC",
   "actor": "bitrise",
   "title": "We trigger a shutdown of the whole platform",
   "body": [
    "We triggered a **platform-wide shutdown at 20:26 UTC**, within minutes of observing access to some of Bitrise's own private GitHub repositories. It included backend systems, databases, secret access, all data centers and GitHub access. Previously issued credentials did not all stop working at that moment."
   ],
   "outcome": "action",
   "outcome_label": "Shutdown triggered",
   "grade": "reported",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "November 13, 20:26 UTC. Platform-wide shutdown was triggered within minutes once we observed access to some of Bitrise's own GitHub private repositories.",
     "The shutdown included: backend systems, databases, secret access, all data centers and GitHub access."
    ],
    "note": "The time and scope of the shutdown are from the responders' record. Corrected in version 1.6: earlier versions gave the time as 19:26 UTC."
   },
   "map": [
    {
     "path": [
      "b_web"
     ],
     "result": "defense"
    },
    {
     "path": [
      "b_ci"
     ],
     "result": "defense"
    },
    {
     "path": [
      "c_gh"
     ],
     "result": "defense"
    }
   ],
   "n": 46,
   "num": "44A"
  },
  {
   "id": "s53",
   "chapter": "c3",
   "start": "2026-11-13T20:28:00Z",
   "end": "2026-11-13T20:57:00Z",
   "precision": "minute",
   "time_label": "Nov 13 · 20:28 UTC",
   "actor": "bitrise",
   "title": "We challenge and block requests at the edge",
   "body": [
    "From **20:28 UTC**, our edge began challenging `74.211.97.67`, with 125 recorded challenges and two blocks. All requests to internal hostnames from 20:29 to 20:57 UTC were challenged. This enforced those routes, but did not revoke cloud keys or tokens at other providers."
   ],
   "outcome": "action",
   "outcome_label": "Challenged and blocked",
   "grade": "verified",
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "74.211.97.67 security_action: managed_challenge 125 (first 2026-11-13T20:28Z <internal-host> /readyz 403), block 2"
    ],
    "note": "The logs prove enforcement, not when a manual rule changed. Our records show all internal-hostname requests at 20:29–20:57 UTC as challenged."
   },
   "map": [
    {
     "path": [
      "b_web"
     ],
     "result": "defense"
    },
    {
     "path": [
      "b_tools"
     ],
     "result": "defense"
    }
   ],
   "n": 47,
   "num": "45"
  },
  {
   "id": "s63",
   "chapter": "c3",
   "start": "2026-11-13T20:34:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 13 · 20:34 UTC",
   "actor": "bitrise",
   "title": "We switch the platform off",
   "body": [
    "We switched the platform off at **20:34 UTC**, eight minutes after starting the shutdown. Keys the attacker had already copied still worked directly against cloud and code-hosting services until each one was revoked."
   ],
   "outcome": "action",
   "outcome_label": "Platform off",
   "grade": "reported",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "We switched off the platform at 20:34 UTC."
    ],
    "note": "The time is from Bitrise's published preliminary review of Nov 18, 2026."
   },
   "map": [
    {
     "path": [
      "b_web"
     ],
     "result": "defense"
    },
    {
     "path": [
      "b_signup"
     ],
     "result": "defense"
    }
   ],
   "n": 48,
   "num": "46"
  },
  {
   "id": "s54",
   "chapter": "c3",
   "start": "2026-11-13T20:46:15Z",
   "end": "2026-11-13T20:46:53Z",
   "precision": "second",
   "time_label": "Nov 13 · 20:46:15 → 20:46:53 UTC",
   "actor": "attacker",
   "title": "It uses the Bitrise GitHub App key to create a token",
   "body": [
    "The attacker used the Bitrise GitHub App's private key. The recorded sequence contains one installation listing, one token created for Bitrise's own installation and one repository listing. These are API operations, not a repository-clone count.",
    "The only period in which the attacker could have created access tokens for the Bitrise GitHub App was **November 13, 20:46:15–20:53:12 UTC**. Such a token is valid for at most one hour. We have no indication that any customer repository was accessed through the App. This is not the test key read in xref:s40|31; that one belongs to a different, internal App. The Bitrise GitHub App's key was stored in the production project where the attacker's 46 secret reads ended 18 minutes earlier (xref:s51|43). The two are linked by timing, not proven."
   ],
   "outcome": "succeeded",
   "outcome_label": "App token created",
   "grade": "verified",
   "detect": "Alert on GitHub App private-key authentication and installation-token creation from addresses outside your backend networks.",
   "evidence": {
    "source": "GitHub audit log export",
    "lines": [
     "2026-11-13T20:46:15Z GET /app 200 JWT <app> 74.211.97.xxx",
     "2026-11-13T20:46:15Z GET /app/installations 200 JWT <app>",
     "2026-11-13T20:46:38Z POST /app/installations/<installation>/access_tokens 201 JWT <app>",
     "2026-11-13T20:46:53Z GET /installation/repositories 200 INTEGRATION_SERVER_TO_SERVER <app>"
    ],
    "note": "The token-creation window and customer-impact assessment are from the responders' record. GitHub masks the final octet of the address in its export; identifiers are omitted."
   },
   "map": [
    {
     "path": [
      "a_us",
      "c_gh"
     ],
     "result": "ok"
    }
   ],
   "n": 49,
   "num": "47"
  },
  {
   "id": "s55",
   "chapter": "c3",
   "start": "2026-11-13T20:53:12Z",
   "end": null,
   "precision": "second",
   "time_label": "Nov 13 · 20:53:12 UTC",
   "actor": "bitrise",
   "title": "We delete and replace the Bitrise GitHub App's private key",
   "body": [
    "We deleted the Bitrise GitHub App's private key at **20:53:12 UTC** and replaced it, ending the period in which the attacker could create access tokens. An already-issued token is valid for at most one hour.",
    "Customers can check their own GitHub audit logs for activity by the Bitrise GitHub App from `74.211.97.67` between November 13, 20:46 and 21:53 UTC."
   ],
   "outcome": "action",
   "outcome_label": "App key replaced",
   "grade": "reported",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "The only period in which the attacker could have created access tokens for the Bitrise GitHub App was 7 minutes on November 13:",
     "from 20:46:15 UTC until we deleted the App's private key at 20:53:12 UTC.",
     "A token of this kind is valid for at most one hour."
    ],
    "note": "The key was deleted at 20:53:12 UTC and replaced at 20:53 UTC; these times and the customer audit-log check are from the responders' record."
   },
   "map": [
    {
     "path": [
      "c_gh"
     ],
     "result": "defense"
    }
   ],
   "n": 50,
   "num": "48"
  },
  {
   "id": "s56",
   "chapter": "c3",
   "start": "2026-11-13T21:03:27Z",
   "end": "2026-11-13T21:57:50Z",
   "precision": "second",
   "time_label": "Nov 13 · 21:03:27 → 21:57:50 UTC",
   "actor": "attacker",
   "title": "It lists a build-machine log bucket with a remaining key",
   "body": [
    "The attacker used a log-uploader key to list a bucket holding build-machine logs. The key made 676 calls, with **641 successes**. Successful listings do not establish that the listed objects were downloaded. How the key was obtained is not established."
   ],
   "outcome": "partial",
   "outcome_label": "Log bucket listed",
   "grade": "verified",
   "detect": "Alert when upload-only workflow identities enumerate their storage buckets from external networks or continue operating during credential containment.",
   "stats": [
    {
     "value": "641",
     "label": "successful calls"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "<service-account> key <key> 2026-11-13T21:03:27.648 → 21:57:50.906 676 calls, 641 OK"
    ],
    "note": "The row shows 676 calls, with 641 successes. These listings are separate from the archive downloads made with another identity."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_logs"
     ],
     "result": "partial"
    }
   ],
   "n": 51,
   "num": "49"
  },
  {
   "id": "s57",
   "chapter": "c3",
   "start": "2026-11-13T21:08:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 13 · 21:08 UTC",
   "actor": "bitrise",
   "title": "We delete the compromised GitHub deploy keys",
   "body": [
    "We deleted the compromised GitHub deploy keys at **21:08 UTC**. These were separate credentials from the Bitrise GitHub App's private key."
   ],
   "outcome": "action",
   "outcome_label": "Deploy keys deleted",
   "grade": "reported",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "21:08 compromised GitHub deploy keys deleted (<employee>, <employee>)."
    ],
    "note": "The response action is from the responders' record; no deploy-key deletion audit row is shown."
   },
   "map": [
    {
     "path": [
      "c_gh"
     ],
     "result": "defense"
    }
   ],
   "n": 52,
   "num": "50"
  },
  {
   "id": "s58",
   "chapter": "c3",
   "start": "2026-11-13T21:15:00Z",
   "end": "2026-11-13T21:29:36Z",
   "precision": "minute",
   "time_label": "Nov 13 · 21:15 → 21:29 UTC",
   "actor": "attacker",
   "title": "It downloads 1,535 build-machine log archives",
   "body": [
    "The attacker downloaded **1,535 build-machine log archives** during the response. These were separate from the earlier API build-log reads and the log-uploader key's bucket listings."
   ],
   "outcome": "succeeded",
   "outcome_label": "Machine logs downloaded",
   "grade": "verified",
   "detect": "Alert on bulk reads from build-machine log storage, including activity continuing through a key-disable operation.",
   "stats": [
    {
     "value": "1,535",
     "label": "build-machine log archives"
    }
   ],
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "storage.objects.get OK 1551 (<bucket> 12 @ 20:14:56–20:15:39, <bucket> 1539 @ 21:15:58–21:29:36)"
    ],
    "note": "The row counts 1,539 successful read operations on the archive bucket; our records count 1,535 distinct archives downloaded. Operations and archives measure different things."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_logs"
     ],
     "result": "ok"
    }
   ],
   "n": 53,
   "num": "51"
  },
  {
   "id": "s59",
   "chapter": "c3",
   "start": "2026-11-13T21:22:11Z",
   "end": null,
   "precision": "second",
   "time_label": "Nov 13 · 21:22:11 UTC",
   "actor": "bitrise",
   "title": "We disable the key, but issued tokens keep working",
   "body": [
    "We disabled the organization-wide infrastructure key at **21:22:11 UTC**. Access tokens already issued through it **continued working until 21:29:36 UTC**."
   ],
   "outcome": "action",
   "outcome_label": "Infrastructure key disabled",
   "grade": "verified",
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "Admin Activity: 2026-11-13T21:22:11Z DisableServiceAccountKey <key> by <employee>",
     "2026-11-13T19:47:02.560 → 21:29:36.212 2779 calls, 2183 OK, 502 projects"
    ],
    "note": "The disable operation is directly logged. Later successful activity is recorded under the same identity; our records identify already-issued access tokens as the reason it continued."
   },
   "map": [
    {
     "path": [
      "i_keys",
      "c_gcp"
     ],
     "result": "defense"
    }
   ],
   "n": 54,
   "num": "52"
  },
  {
   "id": "s60",
   "chapter": "c3",
   "start": "2026-11-13T21:38:39Z",
   "end": null,
   "precision": "second",
   "time_label": "Nov 13 · 21:38:39 UTC",
   "actor": "bitrise",
   "title": "We disable the metrics key after its recorded calls are denied",
   "body": [
    "We disabled the metrics-publishing key at **21:38:39 UTC**. It had been taken from a build machine in the previous chapter. The attacker had tried it again 50 times between 16:44:22.757 and 19:53:34.334 UTC. Every recorded call in that interval was denied."
   ],
   "outcome": "action",
   "outcome_label": "Metrics key disabled",
   "grade": "verified",
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "2026-11-13T16:44:22.757 2026-11-13T19:53:34.334 50 0 74.211.97.67",
     "2026-11-13T21:38:39Z DisableServiceAccountKey by <employee> from <responder-address>"
    ],
    "note": "The first row counts recorded calls and successful calls for the metrics identity. It does not cover unlogged metrics-publishing operations."
   },
   "map": [
    {
     "path": [
      "i_keys"
     ],
     "result": "defense"
    }
   ],
   "n": 55,
   "num": "53"
  },
  {
   "id": "s61",
   "chapter": "c3",
   "start": "2026-11-13T21:57:50Z",
   "end": null,
   "precision": "second",
   "time_label": "Nov 13 · 21:57:50 UTC",
   "actor": "attacker",
   "title": "It makes its last recorded successful cloud API call",
   "body": [
    "The remaining log-uploader key made **the last successful cloud API call recorded from the attacker's addresses at 21:57:50 UTC**. Later attempts with other keys were denied. This marks the last observed cloud success, not the end of requests or proof that every access path was visible."
   ],
   "outcome": "succeeded",
   "outcome_label": "Last recorded success",
   "grade": "verified",
   "detect": "Continue monitoring denied credential use after the last success, keeping separate timelines for cloud APIs, application access and edge blocks.",
   "evidence": {
    "source": "Cloud audit logs (Google Cloud)",
    "lines": [
     "Latest successful non-anonymous call from any attacker IP: 2026-11-13T21:57:50.906",
     "Denied after 21:30: <service-account> (23/24, 0 OK), <service-account> (0 OK), <service-account> (13, 0 OK)"
    ],
    "note": "The audit-log timestamp has subsecond precision and falls within the 21:57:50 UTC second. Later denied attempts are not evidence that requests ceased."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_logs"
     ],
     "result": "ok"
    }
   ],
   "n": 56,
   "num": "54"
  },
  {
   "id": "s70",
   "chapter": "c4",
   "start": "2026-11-14T02:15:00Z",
   "end": null,
   "precision": "minute",
   "time_label": "Nov 14 · 02:15 UTC",
   "actor": "attacker",
   "title": "It keeps checking its tokens, but the API blocks every check",
   "body": [
    "From 02:15 UTC, `74.211.97.67` checked the API every 15–40 minutes, then loaded a sign-in page outside the edge protection. **The API checks returned HTTP 403.** No login attempt was recorded in this overnight pattern.",
    "Across Nov 14, the address sent 1,544 requests. Of these, 357 received HTTP 403 on `api.bitrise.io`. About 600 targeted the URL-fetching service and returned HTTP 400 or 503. Loading a public sign-in page did not restore access."
   ],
   "outcome": "denied",
   "outcome_label": "Checks blocked",
   "grade": "verified",
   "detect": "Alert on edge logs showing repeated blocked token checks followed by sign-in-page loads from the same source after containment.",
   "stats": [
    {
     "value": "1,544",
     "label": "requests on Nov 14"
    },
    {
     "value": "357",
     "label": "HTTP 403 API responses"
    },
    {
     "value": "about 600",
     "label": "HTTP 400/503 URL-fetching responses"
    }
   ],
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "74.211.97.67 2026-11-14 first 02:15Z GET api.bitrise.io /v0.1/me 403 curl/7.88.1",
     "Every 15–40 minutes overnight: a token check on the API (blocked), then the sign-in page on a host <edge protection> didn't cover. No login attempt."
    ],
    "note": "The second line is the request-log summary; the daily totals include later activity, not just the overnight checks."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 57,
   "num": "55"
  },
  {
   "id": "s71",
   "chapter": "c4",
   "start": "2026-11-14T07:10:05Z",
   "end": "2026-11-14T08:35:58Z",
   "precision": "second",
   "time_label": "Nov 14 · 07:10:05 → 08:35:58 UTC",
   "actor": "bitrise",
   "title": "We expire its account token and disable its apps",
   "body": [
    "At 07:10:05 UTC, we expired the long-lived token on the attacker’s account. At 08:35:58 UTC, **we disabled its apps**."
   ],
   "outcome": "action",
   "outcome_label": "Token and apps disabled",
   "grade": "verified",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "user_auth_tokens <token> (uid <attacker-account>) expire_at → 2026-11-14 07:10:05 ; repositories <app>/<app>/<app> last change 2026-11-14 08:35:58"
    ],
    "note": "The database records the token expiration and app changes at these two times. These actions did not mark the end of the attacker’s activity."
   },
   "map": [
    {
     "path": [
      "b_signup"
     ],
     "result": "defense"
    },
    {
     "path": [
      "b_ci"
     ],
     "result": "defense"
    }
   ],
   "n": 58,
   "num": "56"
  },
  {
   "id": "s72",
   "chapter": "c4",
   "start": "2026-11-14T11:35:00Z",
   "end": "2026-11-14T14:01:36Z",
   "precision": "minute",
   "time_label": "Nov 14 · 11:35 → 14:01 UTC",
   "actor": "attacker",
   "title": "It tries two routes to the deployment controller; both refuse access",
   "body": [
    "The attacker tried an internal deployment controller through the edge at 11:35–11:53 UTC. It then tried an identity-checking access proxy at 13:45–14:01 UTC. **Both routes refused access.** The second burst contained 12 requests, all redirected by the proxy before reaching the controller."
   ],
   "outcome": "denied",
   "outcome_label": "Access refused",
   "grade": "verified",
   "detect": "Correlate edge-log denials with later access-proxy requests for the same internal service from the same source.",
   "stats": [
    {
     "value": "12",
     "label": "requests stopped at the proxy"
    }
   ],
   "evidence": {
    "source": "Load-balancer request logs",
    "lines": [
     "74.211.97.67 → <internal-host>, 12 requests 2026-11-14T13:45:42–14:01:36, all 302 handled_by_<access-proxy>",
     "<internal-host> on 11-14, through <edge> (11:35–11:53) and <access-proxy> (13:45–14:01): all refused."
    ],
    "note": "The first line is the load-balancer record; the second summarizes both routes from the responders' record."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_tools",
      "c_planes"
     ],
     "result": "denied"
    }
   ],
   "n": 59,
   "num": "57"
  },
  {
   "id": "s73",
   "chapter": "c4",
   "start": "2026-11-14T12:00:00Z",
   "end": "2026-11-14T13:00:00Z",
   "precision": "hour",
   "time_label": "Nov 14 · 12:00 → 13:00 UTC",
   "actor": "attacker",
   "title": "It makes the URL-fetching service contact cloud metadata again",
   "body": [
    "The attacker retried SSRF, making a server fetch a URL of its choosing. In the 12:00 UTC hourly metric bucket, the URL-fetching service contacted `169.254.169.254`: one response was HTTP 200, two were 403 and three were 404. A request to `metadata.google.internal` received 403. **Whether anything sensitive came back is not established.**",
    "At 13:00:00 UTC, the test path `/nope-1774` reached our edge from our own egress address with `Go-http-client/2.0`, returning 404. This showed the server fetching the attacker’s chosen path. We took the service offline that day."
   ],
   "outcome": "unknown",
   "outcome_label": "Response unknown",
   "grade": "not_established",
   "detect": "Alert on application egress logs showing metadata-address requests and edge logs showing attacker test paths arriving from your own egress address.",
   "evidence": {
    "source": "Cloud monitoring metrics",
    "lines": [
     "2026-11-14T12:00  egress_169.254.169.254          200 x1, 403 x2, 404 x3",
     "2026-11-14T12:00  egress_metadata.google.internal 403 x1",
     "2026-11-14T13:00:00Z <our-own-egress> GET <internal-host> /nope-1774 404 Go-http-client/2.0"
    ],
    "note": "Metadata times identify an hourly metric bucket, not exact request times; neither requested paths nor response bodies are recorded. The third line proves the test-path fetch; the service shutdown time is not recorded."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_ssrf",
      "c_gcp"
     ],
     "result": "partial"
    }
   ],
   "n": 60,
   "num": "58"
  },
  {
   "id": "s74",
   "chapter": "c4",
   "start": "2026-11-14T12:49:00Z",
   "end": "2026-11-14T14:17:00Z",
   "precision": "minute",
   "time_label": "Nov 14 · 12:49 → 14:17 UTC",
   "actor": "attacker",
   "title": "It retries a stolen token and gets refused again",
   "body": [
    "At 12:49 and 13:07 UTC, the attacker tried a stolen personal access token three times in the query string. **All three requests returned HTTP 401.**",
    "At 14:17 UTC, `118.100.234.120`, the Kuala Lumpur address used earlier in the attack, returned for six requests. Responses were HTTP 403 or 302: blocks or redirects, not successful reads."
   ],
   "outcome": "denied",
   "outcome_label": "Access refused",
   "grade": "verified",
   "detect": "Watch application logs for rejected query-string credentials and edge logs for renewed requests from previously linked attacker addresses.",
   "evidence": {
    "source": "Application request logs",
    "lines": [
     "A stolen PAT tried 3× in the query string (12:49, 13:07; 401).",
     "118.100.234.120 2026-11-14 14:17Z: GET api.bitrise.io / 403 ; GET <internal-host> / 302"
    ],
    "note": "The first line summarizes application logs; the second is an edge-log record."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web",
      "i_tokens"
     ],
     "result": "denied"
    },
    {
     "path": [
      "a_my",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 61,
   "num": "59"
  },
  {
   "id": "s75",
   "chapter": "c4",
   "start": "2026-11-14T16:27:10Z",
   "end": "2026-11-14T16:29:24Z",
   "precision": "second",
   "time_label": "Nov 14 · 16:27:10 → 16:29:24 UTC",
   "actor": "attacker",
   "title": "An account signs up, but its workspace creation fails",
   "body": [
    "At 16:28:53 UTC, an account signed up through Google as `u04tjp6@gmail.com` from `74.82.199.230`. The only link to the attack is a correlation: this address and `74.211.97.67` share the hosting provider Cluster Logic Inc.",
    "**Workspace creation failed three times with HTTP 500** between 16:28:54 and 16:29:24 UTC. No further activity was seen in this session. The account was locked at 20:19:30 UTC."
   ],
   "outcome": "partial",
   "outcome_label": "Workspace creation failed",
   "grade": "correlated",
   "detect": "Review sign-up logs for accounts from a blocked source’s hosting provider, but do not treat provider overlap alone as proof.",
   "evidence": {
    "source": "Application database change history",
    "lines": [
     "uid <attacker-account> u04tjp6@gmail.com created 2026-11-14 16:28:53 ip 74.82.199.230 ; identities: provider google uid <identity>",
     "16:28:54–16:29:24 GET /create-workspace - 500 (x3)",
     "WHOIS 74.82.199.230 and 74.211.97.67: OrgName Cluster Logic Inc, NetName CL-1210"
    ],
    "note": "The sign-up is recorded in database history; workspace errors come from application logs and the provider match from network registration."
   },
   "map": [
    {
     "path": [
      "a_us2",
      "b_signup"
     ],
     "result": "ok"
    },
    {
     "path": [
      "a_us2",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 62,
   "num": "60"
  },
  {
   "id": "s76",
   "chapter": "c4",
   "start": "2026-11-14T19:02:00Z",
   "end": "2026-11-14T19:21:00Z",
   "precision": "minute",
   "time_label": "Nov 14 · 19:02 → 19:21 UTC",
   "actor": "attacker",
   "title": "It requests control-plane credentials by name and gets refused",
   "body": [
    "At 19:02–19:09 UTC, the attacker requested an internal certificate authority’s certificate chain, client certificate and access token by exact name. It used a key from outside our organization. **The requests were denied.** Across Nov 13–14, that key made 70 cloud calls with no successes. The names appear in the stolen Terraform state, files describing deployed infrastructure. We infer that those files told it where to look.",
    "At 19:15–19:21 UTC, it probed a device-management service with an already-rotated token. It fetched an enrollment profile, but device and command-queue API requests were refused. Fetching the profile did not establish control of devices."
   ],
   "outcome": "denied",
   "outcome_label": "Access refused",
   "grade": "correlated",
   "detect": "Alert on cloud audit logs showing exact-name requests for control-plane credentials listed in infrastructure state, especially from keys outside your organization.",
   "stats": [
    {
     "value": "70",
     "label": "cloud calls on Nov 13–14; zero successes"
    }
   ],
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "<service-account>@<project>  2026-11-13T13:00:54 → 2026-11-14T19:09:56  70 calls, 0 OK",
     "<internal-PKI> on 11-14 (19:02–19:09): CA chain, client cert and ACL token requested by exact name with an out-of-org key, all denied.",
     "The names fit the stolen Terraform state.",
     "<device-management-service> on 11-14 (19:15–19:21): enrolment profile fetched, device and enqueue APIs tried with an already-rotated token."
    ],
    "note": "The record shows credential requests, denials and an enrollment-profile fetch. The 70-call total covers Nov 13–14, not just the 19:02–19:09 requests."
   },
   "map": [
    {
     "path": [
      "a_us",
      "i_keys",
      "c_planes"
     ],
     "result": "denied"
    }
   ],
   "n": 63,
   "num": "61"
  },
  {
   "id": "s77",
   "chapter": "c4",
   "start": "2026-11-14T19:45:25Z",
   "end": "2026-11-14T19:47:00Z",
   "precision": "minute",
   "time_label": "Nov 14 · 19:45:25 → 19:47 UTC",
   "actor": "attacker",
   "title": "It gets a public diagnostic response, not renewed access",
   "body": [
    "The attacker’s last event in application logs was at 19:45:25 UTC. Its last edge request was at 19:47 UTC: `/cdn-cgi/trace` with `curl/8.7.1`, answered HTTP 200. This public diagnostic response did not show renewed access to sensitive resources.",
    "The last successful cloud API call recorded from the attacker’s addresses remained at **21:57:50 UTC on Nov 13**."
   ],
   "outcome": "observed",
   "outcome_label": "Public response only",
   "grade": "verified",
   "detect": "Track last-seen requests in application and edge logs separately from successful cloud audit operations; public HTTP 200 responses do not prove sensitive access.",
   "evidence": {
    "source": "Edge request logs (CDN/WAF)",
    "lines": [
     "Last attacker event in our logs 19:45:25; last sighting in <edge> 19:47.",
     "last 19:47Z GET <internal-host> /cdn-cgi/trace 200 curl/8.7.1"
    ],
    "note": "The application-log cutoff is from the responders' record; the edge log records the later public request."
   },
   "map": [
    {
     "path": [
      "a_us",
      "b_web"
     ],
     "result": "partial"
    }
   ],
   "n": 64,
   "num": "62"
  },
  {
   "id": "s78",
   "chapter": "c5",
   "start": "2026-11-18T20:24:10Z",
   "end": "2026-11-18T20:31:43Z",
   "precision": "second",
   "time_label": "Nov 18 · 20:24:10 → 20:31:43 UTC",
   "actor": "attacker",
   "title": "It returns with the accounts and cloud key; access is refused",
   "body": [
    "The attacker returned from `118.100.234.120`. At 20:24:10 UTC, it tried listing the bucket holding our Apple signing files without credentials, using `curl/7.88.1`. Google Cloud denied the request.",
    "It loaded the sign-in page, then tried the bot account and its original account, `auwiqns`. Both sign-ins returned HTTP 401, as did token checks. At 20:31:27–20:31:43 UTC, it tried a cloud key stolen on Nov 13, then no credentials, against signing-file buckets and an internal CI storage bucket. **All those cloud requests were denied.**"
   ],
   "outcome": "denied",
   "outcome_label": "Access refused",
   "grade": "verified",
   "detect": "Correlate cloud audit denials for key replay and anonymous bucket requests with application-log sign-in failures from the same source.",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "[\"20:24:10\", null, \"gcp\", \"First event. No credentials: lists <bucket> (curl/7.88.1)\", \"denied\", \"denied\", 1],",
     "[\"20:26:07\", null, \"web\", \"Sign-in as the bot <bot-account>\", \"401\", \"rejected\"],",
     "[\"20:26:35\", null, \"web\", \"Sign-in as its original account auwiqns\", \"401\", \"rejected\"],",
     "[\"20:31:27\", \"20:31:43\", \"gcp\", \"Uses the <cloud-key>, then no credentials: lists both Apple certificate/profile buckets and <bucket>\", \"denied\", \"denied\", 1],"
    ],
    "note": "Redacted rows from the combined cloud and application event log."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_web",
      "i_bot"
     ],
     "result": "denied"
    },
    {
     "path": [
      "a_my",
      "i_keys",
      "c_gcp"
     ],
     "result": "denied"
    }
   ],
   "n": 65,
   "num": "63"
  },
  {
   "id": "s79",
   "chapter": "c5",
   "start": "2026-11-18T20:31:27Z",
   "end": "2026-11-18T21:01:16Z",
   "precision": "second",
   "time_label": "Nov 18 · 20:31:27 → 21:01:16 UTC",
   "actor": "attacker",
   "title": "It retries secret reads and a build trigger; all are refused",
   "body": [
    "The attacker used the stolen cloud key to ask Secret Manager to list secrets in four production projects. **Every request was denied.** It also requested an internal documentation-site app’s details, secrets, build certificates, provisioning profiles and a build trigger. These returned HTTP 401, 404 or 400. A request for a cloud-key secret in the internal build-steps workspace returned 404.",
    "Token checks kept failing. Three requests ended with HTTP 499 because the attacker’s client gave up waiting on responses we were deliberately slowing. Public sign-in pages still loaded, but did not provide access to the resources it tried to read."
   ],
   "outcome": "denied",
   "outcome_label": "Requests refused",
   "grade": "verified",
   "detect": "Alert on cloud audit and application logs showing a blocked source replaying known app identifiers and secret names.",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "[\"20:41:46\", \"20:44:23\", \"api\", \"/v0.1/me; 3× 499: it gave up on slowed responses\", \"401\", \"rejected\"],",
     "[\"20:44:38\", \"20:44:39\", \"gcp\", \"<cloud-key>: Secret Manager ListSecrets in <project>, <project>, <project>, <project>\", \"denied\", \"denied\", 1],",
     "[\"20:56:20\", \"20:57:49\", \"api\", \"<app> app: details, build certificates, provisioning profiles\", \"401\", \"rejected\"],",
     "[\"20:57:31\", \"20:58:27\", \"web\", \"<app> build/start.json, 3× (2× with no parameters)\", \"400 / 401\", \"rejected\"],"
    ],
    "note": "Redacted event-log rows; HTTP 499 records the abandoned requests, not a successful response. The cloud-key secret request occurred earlier, at 20:27:34 UTC."
   },
   "map": [
    {
     "path": [
      "a_my",
      "i_keys",
      "c_gcp"
     ],
     "result": "denied"
    },
    {
     "path": [
      "a_my",
      "b_web",
      "c_sign"
     ],
     "result": "denied"
    }
   ],
   "n": 66,
   "num": "64"
  },
  {
   "id": "s80",
   "chapter": "c5",
   "start": "2026-11-18T21:03:03Z",
   "end": "2026-11-18T21:07:13Z",
   "precision": "second",
   "time_label": "Nov 18 · 21:03:03 → 21:07:13 UTC",
   "actor": "attacker",
   "title": "It creates i3694canary, but its requests are refused",
   "body": [
    "The attacker opened the reopened sign-up page twice and created `i3694canary` at 21:05:01 UTC with a new personal Gmail address. Its app-list and API-token requests returned HTTP 401. Using its own new user ID as a workspace ID returned 404.",
    "**The account never confirmed its email, never signed in and was banned.** Its name correlates with ARTEX’s pattern of `i<number>` task IDs appearing in the names of things its agents create. We withhold the email address because nothing shows the attacker controlled that mailbox."
   ],
   "outcome": "partial",
   "outcome_label": "Sign-up only",
   "grade": "correlated",
   "detect": "Watch application logs for accounts from known attacker sources whose first requests target tokens, app lists or workspace identifiers.",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "[\"21:05:01\", null, \"web\", \"Creates a new account, i3694canary (new personal Gmail address)\", \"created\", \"success\", 1],",
     "[\"21:05:20\", null, \"web\", \"App list\", \"401\", \"rejected\"],",
     "[\"21:05:39\", null, \"web\", \"Its own new user ID (<attacker-user-id>) tried as a workspace ID\", \"404\", \"rejected\"],",
     "[\"21:05:58\", null, \"web\", \"Its own API tokens\", \"401\", \"rejected\"]"
    ],
    "note": "Account activity is recorded directly. The naming comparison is with the public ARTEX source code: its workers use directories named after task IDs, and the things they create carry that prefix."
   },
   "map": [
    {
     "path": [
      "a_my",
      "b_signup"
     ],
     "result": "ok"
    },
    {
     "path": [
      "a_my",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 67,
   "num": "65"
  },
  {
   "id": "s81",
   "chapter": "c5",
   "start": "2026-11-18T21:15:00Z",
   "end": "2026-11-18T21:19:55Z",
   "precision": "second",
   "time_label": "Nov 18 · 21:15:00 → 21:19:55 UTC",
   "actor": "attacker",
   "title": "It requests a Terraform state file by path and is refused",
   "body": [
    "After more rejected app-list requests, the attacker requested a service-account Terraform state object in our infrastructure state bucket without credentials. Between 21:18:00 and 21:18:52 UTC, **two read attempts and two list attempts were denied.**",
    "Another `/v0.1/apps` request returned HTTP 401 at 21:19:17 UTC. The last recorded event was a public `GET /` at 21:19:55 UTC, answered with a 302 redirect."
   ],
   "outcome": "denied",
   "outcome_label": "Access refused",
   "grade": "verified",
   "detect": "Alert on cloud audit logs showing anonymous requests for infrastructure state by exact path, especially from a source that previously accessed infrastructure inventory.",
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "[\"21:18:00\", \"21:18:52\", \"gcp\", \"No credentials: <bucket>/<state-object-path>, 2× read, 2× list\", \"denied\", \"denied\", 1],",
     "[\"21:19:17\", null, \"api\", \"/v0.1/apps\", \"401\", \"rejected\"],",
     "[\"21:19:55\", null, \"web\", \"GET /: last event\", \"302\", \"neutral\", 1]"
    ],
    "note": "The exact internal bucket and object path are generalized; operation counts and times are preserved."
   },
   "map": [
    {
     "path": [
      "a_my",
      "c_gcp"
     ],
     "result": "denied"
    },
    {
     "path": [
      "a_my",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 68,
   "num": "66"
  },
  {
   "id": "s82",
   "chapter": "c5",
   "start": "2026-11-18T21:19:55Z",
   "end": null,
   "precision": "second",
   "time_label": "Nov 18 · 21:19:55 UTC",
   "actor": "attacker",
   "title": "It makes no successful reads during the 55-minute session",
   "body": [
    "The recorded session ran from 20:24:10 to 21:19:55 UTC: 55 minutes. **All 19 Google Cloud requests were denied.** Nine sign-in attempts on the two old accounts were all rejected (HTTP 401 or 422). There were **zero successful reads of secrets, buckets or apps**. The only action that worked was a sign-up: `i3694canary` never confirmed its email, never signed in and was banned.",
    "Our visibility has limits: edge exports omit allowed traffic to hosts without their own logs, some cloud projects returned collection errors, and a group of system projects was outside the search. We keep monitoring."
   ],
   "outcome": "denied",
   "outcome_label": "Zero successful reads",
   "grade": "verified",
   "detect": "Measure post-containment successes and failures across identity, application and cloud logs, and retain explicit gaps in collection coverage.",
   "stats": [
    {
     "value": "19",
     "label": "Google Cloud requests denied"
    },
    {
     "value": "9",
     "label": "old-account sign-in attempts, all rejected"
    },
    {
     "value": "0",
     "label": "successful secret, bucket or app reads"
    }
   ],
   "evidence": {
    "source": "Responders' incident record",
    "lines": [
     "55 minactive, 20:24:10–21:19:55",
     "0successful reads of secrets, buckets or apps",
     "19Google Cloud requests, all denied",
     "1new account created (i3694canary)",
     "401Its original account auwiqns (<attacker-account>) and the bot <bot-account> (<bot-account-id>): 9 sign-in attempts.",
     "Never confirmed its email and never signed in; now banned."
    ],
    "note": "These session totals are not counts of chart rows; one row can cover several requests. Five of the nine sign-in attempts, as `auwiqns` at 20:51:21–20:53:50 UTC, returned HTTP 401 or 422."
   },
   "map": [
    {
     "path": [
      "a_my",
      "c_gcp"
     ],
     "result": "denied"
    },
    {
     "path": [
      "a_my",
      "b_web"
     ],
     "result": "denied"
    }
   ],
   "n": 69,
   "num": "67"
  }
 ],
 "menu_sections": [
  {
   "href": "artex",
   "label": "The tool behind it: ARTEX"
  },
  {
   "href": "infrastructure",
   "label": "Source addresses"
  },
  {
   "href": "impact",
   "label": "What was reached, and what was not"
  },
  {
   "href": "response",
   "label": "What we did, and what changed"
  },
  {
   "href": "lessons",
   "label": "What we would tell another team"
  },
  {
   "href": "indicators",
   "label": "Indicators"
  },
  {
   "href": "method",
   "label": "What we could not establish"
  }
 ],
 "intro": {
  "kicker": "The story",
  "how": "69 steps in 6 chapters, in the order they happened. Every step carries an outcome, an evidence grade and the log lines behind it.",
  "text": [
   "This is not a narrative reconstructed from vibes. Each step below is anchored to a timestamp in our logs, and each claim carries the grade of evidence behind it — observed, derived, or still unknown.",
   "Read it top to bottom for the full account, or use j and k on your keyboard to walk the steps while the stage above keeps the map, the calendar and the clock in sync."
  ],
  "jump": "c0",
  "jump_label": "The full story, step by step"
 },
 "stage_legend": [
  {
   "cls": "reached",
   "label": "Succeeded"
  },
  {
   "cls": "partial",
   "label": "Partly"
  },
  {
   "cls": "denied",
   "label": "Refused"
  },
  {
   "cls": "acted",
   "label": "Bitrise action"
  },
  {
   "cls": "weak",
   "label": "Address with a weak link"
  }
 ],
 "ui": {
  "impact": "Impact",
  "indicators": "Indicators",
  "evidence": "Evidence:",
  "evClosed": "closed",
  "contents": "Contents",
  "contentsLabel": "Contents menu",
  "shortcuts": "Keyboard shortcuts",
  "skip": "Skip to the report",
  "copyLink": "Copy link",
  "howCounted": "How we counted",
  "lesson": "The lesson",
  "evidenceWord": "Evidence",
  "line": "line",
  "lines": "lines",
  "evidenceFor": "Evidence for step",
  "evidenceExcerpt": "Evidence excerpt for step",
  "howCatch": "How to catch this",
  "byWord": "By",
  "status": "Status",
  "madeBy": "How this report was made"
 }
};
