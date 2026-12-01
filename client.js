window.__ModuleLoader__.load({
  id: '@nullbug/secops-reporter',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const STORAGE_KEY = 'security-report:settings';
    const DEFAULTS = { logo: '', brandName: '', showInSettings: true, showInSidebar: false };

    // ---------------------------------------------------------------------
    // Store: one small observable object, persisted in this browser.
    // ---------------------------------------------------------------------
    function load() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULTS };
        const parsed = JSON.parse(raw);
        return { ...DEFAULTS, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
      } catch (e) {
        return { ...DEFAULTS };
      }
    }

    const store = {
      state: load(),
      listeners: new Set(),
      get() { return this.state; },
      set(patch) {
        this.state = { ...this.state, ...patch };
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch (e) {}
        for (const fn of Array.from(this.listeners)) fn(this.state);
      },
      subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
      },
    };

    function useSettings() {
      const [state, setState] = React.useState(store.get());
      React.useEffect(() => store.subscribe(setState), []);
      return state;
    }

    // ---------------------------------------------------------------------
    // Styles
    // ---------------------------------------------------------------------
    const CSS = [
      // Layout mirrors the shipped Claude Style settings page: a scrolling column,
      // 12px letter-spaced group captions, hairline-separated rows, and a
      // 14/22 title over a 12/18 description with the control on the right.
      '.sr-page{padding:0 0 32px;max-width:760px;color:var(--dsw-alias-label-primary)}',
      '.sr-head{padding:4px 0 8px}',
      '.sr-title{margin:0;font-size:15px;line-height:24px;font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.sr-sub{margin:2px 0 0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.sr-group{padding:24px 0 4px;border-top:.5px solid var(--dsw-alias-border-l2);font-size:12px;font-weight:600;line-height:18px;letter-spacing:.04em;color:var(--dsw-alias-label-secondary)}',
      '.sr-group:first-of-type{padding-top:16px;border-top:none}',
      '.sr-rows{display:block}',
      '.sr-row{display:flex;align-items:center;flex-wrap:wrap;gap:12px 8px;padding:16px 0;border-top:.5px solid var(--dsw-alias-border-l2)}',
      '.sr-rows>.sr-row:first-child{border-top:none}',
      '.sr-row-text{flex:1 1 140px;min-width:0;display:flex;flex-direction:column;gap:4px;padding-right:48px}',
      '.sr-row-title{font-size:14px;font-weight:400;line-height:22px;color:var(--dsw-alias-label-primary)}',
      '.sr-row-desc{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.sr-inline{flex:none;display:flex;align-items:center;gap:8px}',
      '.sr-block{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;gap:12px}',
      '.sr-block>.sr-row-text{flex:none;align-self:stretch;padding-right:0}',
      '.sr-subfield{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px 16px;min-width:0;width:100%}',
      '.sr-preview{display:flex;align-items:center;gap:12px;min-width:0}',
      '.sr-preview-box{width:56px;height:56px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:9px;background:var(--dsw-alias-bg-layer-1);border:.5px solid var(--dsw-alias-border-l2);overflow:hidden}',
      '.sr-preview-box img{max-width:48px;max-height:48px;object-fit:contain;display:block}',
      '.sr-preview-meta{min-width:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.sr-preview-meta b{display:block;font-weight:500;color:var(--dsw-alias-label-primary)}',
      '.sr-btn{flex:none;appearance:none;margin:0;border:.5px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:7px;padding:5px 11px;font:inherit;font-size:12px;line-height:18px;cursor:pointer}',
      '.sr-btn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}',
      '.sr-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.sr-btn:disabled{cursor:not-allowed;opacity:.5}',
      '.sr-input{flex:1 1 220px;min-width:0;box-sizing:border-box;border:.5px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:7px;padding:5px 9px;font:inherit;font-size:12px;line-height:18px}',
      '.sr-input:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}',
      '.sr-hint{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.sr-error{margin:0;font-size:12px;line-height:1.5;color:var(--dsw-alias-state-error-primary)}',
      '.sr-switch{flex:none;appearance:none;margin:0;border:0;cursor:pointer;width:36px;height:20px;padding:2px;box-sizing:border-box;border-radius:10px;background:var(--dsw-alias-border-l2);transition:background-color .15s}',
      '.sr-switch[aria-checked="true"]{background:var(--dsw-alias-brand-primary)}',
      '.sr-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.sr-switch span{display:block;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-bg-overlay);box-shadow:0 1px 2px rgba(0,0,0,.18);transform:translateX(0);transition:transform .15s}',
      '.sr-switch[aria-checked="true"] span{transform:translateX(16px)}',
      '.sr-code{margin:0;width:100%;box-sizing:border-box;padding:10px 12px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);border:.5px solid var(--dsw-alias-border-l1);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;line-height:1.6;white-space:pre-wrap;word-break:break-all;color:var(--dsw-alias-label-secondary);max-height:132px;overflow:auto}',
    ].join('\n');

    // ---------------------------------------------------------------------
    // The settings page. Hosted both in Settings and in the sidebar panel.
    // ---------------------------------------------------------------------
    function Switch({ checked, onChange, label }) {
      return h('button', {
        type: 'button', className: 'sr-switch', role: 'switch',
        'aria-checked': checked ? 'true' : 'false', 'aria-label': label,
        onClick: () => onChange(!checked),
      }, h('span'));
    }

    function LogoPreview({ logo, brandName }) {
      return h('div', { className: 'sr-preview' },
        h('div', { className: 'sr-preview-box' },
          logo
            ? h('img', { src: logo, alt: brandName || 'logo' })
            : h('svg', { viewBox: '0 0 32 32', width: 32, height: 32, 'aria-hidden': true },
                h('path', { fill: 'currentColor', d: 'M16 2.6 29 7.4v8.9c0 7-4.9 11.7-13 14.9C7.9 28 3 23.3 3 16.3V7.4Z' }),
                h('path', { fill: 'none', stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 2.1, strokeLinecap: 'round', strokeLinejoin: 'round', d: 'M10.6 15.9l3.6 3.6 7-7.3' }))),
        h('div', { className: 'sr-preview-meta' },
          h('b', {}, logo ? '已使用自定义 logo' : '正在使用内置图标'),
          logo ? '报告顶栏与左侧菜单入口都用它' : '选择一张图片，或粘贴一个图片地址'));
    }

    function snippet(logo) {
      const shown = logo
        ? (logo.length > 120 ? JSON.stringify(logo.slice(0, 117) + '\u2026') : JSON.stringify(logo))
        : "'<your logo>'";
      return 'renderSecurityReport({ en, zh }, {\n  logo: ' + shown + '\n})';
    }

    function Row({ title, desc, control, block, children }) {
      return h('div', { className: 'sr-row' + (block ? ' sr-block' : '') },
        h('div', { className: 'sr-row-text' },
          h('span', { className: 'sr-row-title' }, title),
          desc ? h('p', { className: 'sr-row-desc' }, desc) : null),
        block ? children : h('div', { className: 'sr-inline' }, control));
    }

    function SettingsPage() {
      const s = useSettings();
      const [draft, setDraft] = React.useState(s.logo);
      const [error, setError] = React.useState('');
      const fileRef = React.useRef(null);

      React.useEffect(() => { setDraft(s.logo); }, [s.logo]);

      function acceptLogo(value) {
        const v = String(value || '').trim();
        if (!v) { store.set({ logo: '' }); setError(''); return; }
        if (/^data:image\/(png|jpeg|webp|gif|svg\+xml);/i.test(v)) { store.set({ logo: v }); setError(''); return; }
        if (/^https?:\/\//i.test(v)) { store.set({ logo: v }); setError(''); return; }
        if (/^\.{0,2}\/?[\w./-]+\.(svg|png|jpe?g|webp|gif)$/i.test(v)) { store.set({ logo: v }); setError(''); return; }
        setError('需要一个 data: 图片、http(s) 地址，或一个图片文件路径。');
      }

      function onFile(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        if (!/^image\//.test(file.type)) { setError('请选择一个图片文件。'); return; }
        if (file.size > 200 * 1024) { setError('图片超过 200 KB，请先压缩。'); return; }
        const reader = new FileReader();
        reader.onload = () => acceptLogo(String(reader.result));
        reader.onerror = () => setError('读取文件失败。');
        reader.readAsDataURL(file);
      }

      const logoRow = h(Row, {
        block: true,
        title: 'Logo',
        desc: '用于生成的报告顶栏，也用作左侧菜单入口的图标。',
      },
        h('div', { className: 'sr-subfield' },
          h(LogoPreview, { logo: s.logo, brandName: s.brandName }),
          h('div', { className: 'sr-inline' },
            h('button', {
              type: 'button', className: 'sr-btn',
              onClick: () => { if (fileRef.current) fileRef.current.click(); },
            }, '选择图片…'),
            h('button', {
              type: 'button', className: 'sr-btn', disabled: !s.logo,
              onClick: () => { store.set({ logo: '' }); setDraft(''); setError(''); },
            }, '恢复默认'))),
        h('input', {
          ref: fileRef, type: 'file', accept: 'image/*',
          style: { display: 'none' }, onChange: onFile,
        }),
        h('div', { className: 'sr-subfield' },
          h('input', {
            className: 'sr-input',
            placeholder: 'https://… / ./logo.svg / data:image/…',
            value: draft,
            onChange: e => setDraft(e.target.value),
            onKeyDown: e => { if (e.key === 'Enter') { acceptLogo(draft); } },
            'aria-label': 'Logo 地址',
          }),
          h('button', { type: 'button', className: 'sr-btn', onClick: () => acceptLogo(draft) }, '应用')),
        error ? h('p', { className: 'sr-error' }, error) : null,
        h('p', { className: 'sr-hint' }, 'PNG / JPEG / WebP / SVG，不超过 200 KB。'));

      const settingsRow = h(Row, {
        title: '在「设置」中显示',
        desc: '安装后默认开启：设置面板里会多出这一页。',
        control: h(Switch, {
          checked: s.showInSettings, label: '在设置中显示',
          onChange: v => store.set({ showInSettings: v }),
        }),
      });

      const sidebarRow = h(Row, {
        title: '在左侧菜单中显示',
        desc: '开启后左侧图标栏会多出一个入口，图标就是上面的 logo。',
        control: h(Switch, {
          checked: s.showInSidebar, label: '在左侧菜单中显示',
          onChange: v => store.set({ showInSidebar: v }),
        }),
      });

      const usageRow = h(Row, {
        block: true,
        title: '渲染参数',
        desc: '把这段参数传给模板渲染函数，生成的就是带这个 logo 的报告。',
      }, h('pre', { className: 'sr-code' }, snippet(s.logo)));

      return h('div', { className: 'sr-page' },
        h('style', {}, CSS),
        h('div', { className: 'sr-head' },
          h('h2', { className: 'sr-title' }, '安全事件报告'),
          h('p', { className: 'sr-sub' }, '更换报告左上角的 logo，并决定本插件出现在哪些入口。设置保存在当前浏览器。')),
        h('div', { className: 'sr-group' }, '外观'),
        h('div', { className: 'sr-rows' }, logoRow),
        h('div', { className: 'sr-group' }, '入口'),
        h('div', { className: 'sr-rows' }, settingsRow, sidebarRow),
        h('div', { className: 'sr-group' }, '在报告里使用'),
        h('div', { className: 'sr-rows' }, usageRow));
    }

    // The sidebar panel reuses the same settings surface.
    function SidebarPanel() {
      return h(SettingsPage);
    }

    // The sidebar icon: the custom logo, or the built-in shield.
    function PanelIcon({ size }) {
      const s = useSettings();
      const edge = typeof size === 'number' && size > 0 ? size : 20;
      if (s.logo) {
        return h('img', {
          src: s.logo, alt: '', width: edge, height: edge,
          style: { objectFit: 'contain', display: 'block', maxWidth: edge, maxHeight: edge },
        });
      }
      return h('svg', {
        viewBox: '0 0 32 32', width: edge, height: edge, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('path', { fill: 'currentColor', d: 'M16 2.6 29 7.4v8.9c0 7-4.9 11.7-13 14.9C7.9 28 3 23.3 3 16.3V7.4Z' }),
        h('path', { fill: 'none', stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', d: 'M10.6 15.9l3.6 3.6 7-7.3' }));
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        if (!ctx || !ctx.slots) { return; }

        let offs = [];
        function clear() {
          for (const off of offs.splice(0)) { try { off(); } catch (e) {} }
        }
        function sync() {
          clear();
          const s = store.get();
          if (s.showInSettings) {
            offs.push(ctx.slots.inject('settings.section', () => ctx.slots.register({
              name: 'settings.section', id: 'security-report', order: 25,
              label: () => '安全事件报告',
            }, SettingsPage)));
          }
          if (s.showInSidebar) {
            offs.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
              name: 'sidebar.panellist', id: 'security-report', order: 40,
              label: () => '安全事件报告',
            }, PanelIcon)));
            offs.push(ctx.slots.inject('main', () => ctx.slots.register({
              name: 'main', key: 'security-report',
            }, SidebarPanel)));
          }
        }

        sync();
        ctx.effect(() => {
          const off = store.subscribe(sync);
          return () => { off(); clear(); };
        });
      },
    };

  },
});
