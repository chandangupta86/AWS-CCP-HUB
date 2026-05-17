export const M = {
  bg: "#FFFFFF",
  surface: "#FAFAFA",
  surface2: "#F5F5F5",
  surface3: "#EEEEEE",
  outline: "#E0E0E0",
  outlineStrong: "#BDBDBD",
  onBg: "#212121",
  onSurface: "#212121",
  secondary: "#616161",
  tertiary: "#9E9E9E",
  disabled: "#BDBDBD",
  primary: "#212121",
  onPrimary: "#FFFFFF",
  stateHover: "rgba(0,0,0,0.04)",
  statePressed: "rgba(0,0,0,0.08)",
  successBg: "#F1F8E9",
  successOn: "#33691E",
  errorBg: "#FFEBEE",
  errorOn: "#B71C1C",
  warningBg: "#FFF8E1",
  warningOn: "#E65100",
  infoBg: "#E3F2FD",
  infoOn: "#0D47A1",
  elev0: "none",
  elev1: "0 1px 2px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)",
  elev2: "0 2px 4px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.08)",
  elev3: "0 4px 8px rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.08)",
};

export const GLOBAL = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Roboto+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #FFFFFF; color: #212121; font-family: 'Roboto', system-ui, sans-serif; font-size: 14px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #F5F5F5; }
  ::-webkit-scrollbar-thumb { background: #BDBDBD; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #9E9E9E; }
  .md-ripple { position: relative; overflow: hidden; }
  .md-ripple::after { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,0); transition: background 0.15s; }
  .md-ripple:hover::after { background: rgba(0,0,0,0.04); }
  .md-ripple:active::after { background: rgba(0,0,0,0.08); }
  .md-card-hover { transition: box-shadow 0.2s ease, transform 0.2s ease; }
  .md-card-hover:hover { box-shadow: 0 4px 8px rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.08); transform: translateY(-1px); }
  .md-title-l { font-size: 22px; font-weight: 400; line-height: 1.27; }
  .md-title-m { font-size: 16px; font-weight: 500; line-height: 1.5; letter-spacing: 0.15px; }
  .md-title-s { font-size: 14px; font-weight: 500; line-height: 1.43; letter-spacing: 0.1px; }
  .md-body-l { font-size: 16px; font-weight: 400; line-height: 1.5; letter-spacing: 0.5px; }
  .md-body-m { font-size: 14px; font-weight: 400; line-height: 1.43; letter-spacing: 0.25px; }
  .md-body-s { font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: 0.4px; }
  .md-label-l { font-size: 14px; font-weight: 500; line-height: 1.43; letter-spacing: 0.1px; }
  .md-label-m { font-size: 12px; font-weight: 500; line-height: 1.33; letter-spacing: 0.5px; }
  .md-label-s { font-size: 11px; font-weight: 500; line-height: 1.45; letter-spacing: 0.5px; }
  .md-headline-l { font-size: 32px; font-weight: 400; line-height: 1.25; }
  .md-headline-m { font-size: 28px; font-weight: 400; line-height: 1.29; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  .anim-in { animation: fadeIn 0.3s ease forwards; }
  .anim-in-1 { animation-delay: 0.05s; opacity: 0; }
  .anim-in-2 { animation-delay: 0.1s; opacity: 0; }
  .anim-in-3 { animation-delay: 0.15s; opacity: 0; }
  .anim-in-4 { animation-delay: 0.2s; opacity: 0; }
  .md-divider { height: 1px; background: #E0E0E0; }
  input[type=date]::-webkit-calendar-picker-indicator { opacity: 0.5; cursor: pointer; }
`;
