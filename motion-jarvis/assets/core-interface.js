(() => {
  'use strict';
  const { JarvisOrb, jsxRuntime, ReactDOM } = jarvisOrbBundle;

  const mount = document.getElementById('coreMount');
  const fallback = document.getElementById('orb');
  const root = ReactDOM.createRoot(mount);
  const amber = {
    core: 0xffeed1, primary: 0xff9c44, secondary: 0xfb6623,
    tertiary: 0xffca7b, deep: 0x471a05,
    fallback: 'radial-gradient(circle,#fff0ce,#ff9945 24%,#663019 67%,transparent 75%)'
  };
  const listening = {
    energy: 1.14, rotationSpeed: .7, particleSpeed: .99, shellRadius: 1.04,
    ringSpread: 1, filamentOpacity: .57, coreScale: 1.02, bloom: .69
  };
  const speaking = {
    energy: 1.26, rotationSpeed: .95, particleSpeed: 1.08, shellRadius: 1.08,
    ringSpread: 1.07, filamentOpacity: .65, coreScale: 1.12, bloom: .85
  };
  const focus = {
    energy: .65, rotationSpeed: .28, particleSpeed: .42, shellRadius: 1,
    ringSpread: .92, filamentOpacity: .42, coreScale: .98, bloom: .54
  };
  const states = { STANDBY: 'idle', CONNECTING: 'thinking', PROCESSING: 'thinking',
    SUCCESS: 'success', ALERT: 'alert', LISTENING: listening, SPEAKING: speaking, FOCUS: focus };
  const orbStyle = {
    width: 'var(--render-size,100%)', height: 'var(--render-size,100%)',
    position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)'
  };
  let previousMode, previousLevel, previousScale;

  function update(mode, level, scale = 1) {
    const voiced = mode === 'LISTENING' || mode === 'SPEAKING';
    const step = voiced ? Math.round(level * 18) : 0;
    scale = Math.round(scale * 1000) / 1000;
    if (previousMode === mode && previousLevel === step && previousScale === scale) return;
    previousMode = mode;
    previousLevel = step;
    previousScale = scale;
    root.render(jsxRuntime.jsx(JarvisOrb, {
      size: 'hero', style: orbStyle, displayScale: scale, state: states[mode], palette: amber, quality: 'auto',
      intensity: voiced ? .83 + step / 18 * 1.45 : undefined,
      interactive: true, draggableSpin: true, breathing: true, breathingIntensity: .72,
      ariaLabel: 'Amber JARVIS core. Click to send a pulse of light or drag to rotate.'
    }));
  }

  // Keep the earlier lightweight illustration available on devices without WebGL.
  const syncRenderer = () => {
    const wrapper = mount.querySelector('[data-jarvis-orb-state]');
    if (!wrapper) return;
    const animated = !!wrapper.querySelector('canvas');
    fallback.hidden = animated;
    mount.hidden = !animated;
    mount.dataset.renderer = animated ? 'webgl' : 'fallback';
    fitCore();
  };
  mount.hidden = false;
  new MutationObserver(syncRenderer).observe(mount, {childList:true, subtree:true});
  window.updateJarvisCore = update;
  update('STANDBY', 0);
})();
