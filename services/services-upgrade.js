/**
 * RIYADVI SOFTWARE TECHNOLOGIES — UPGRADED SERVICES ENGINE
 * Powers the 10-service interactive selector, Lucide icons, grouped real tech logos,
 * keyboard navigation, URL ?service= deep-linking, and scroll reveal animations.
 */
(function () {
  'use strict';

  /* Standard Lucide stroke icon paths (24x24, stroke 1.75, round caps/joins) */
  const LUCIDE_ICONS = {
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    gamepad2: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
    brainCircuit: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    barChart3: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    code2: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'
  };

  /* Authentic vector brand marks (self-contained, instant retina rendering) */
  const TECH_LOGOS = {
    react: '<svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" stroke-width="1.4"><circle cx="12" cy="12" r="2.1" fill="#61DAFB" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
    nextjs: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#111" stroke="#EAE6DC" stroke-width="1.2"/><path d="M8.5 16.5V7.8l7.9 10" stroke="#FFF" stroke-width="1.6" stroke-linecap="round" fill="none"/><line x1="15.5" y1="7.8" x2="15.5" y2="12.5" stroke="#FFF" stroke-width="1.6" stroke-linecap="round"/></svg>',
    typescript: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6"/><text x="12" y="16.4" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="10.2" font-weight="800" fill="#FFF">TS</text></svg>',
    tailwind: '<svg viewBox="0 0 24 24" fill="#38BDF8"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"/></svg>',
    vue: '<svg viewBox="0 0 24 24"><polygon points="2,4 12,21 22,4 18,4 12,14.4 6,4" fill="#41B883"/><polygon points="6,4 12,14.4 18,4 14.5,4 12,8.4 9.5,4" fill="#35495E"/></svg>',
    html5: '<svg viewBox="0 0 24 24"><path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#E34F26"/><path d="M12 4.6v14.7l5.2-1.45L18.35 4.6H12z" fill="#EF652A"/><path d="M7.5 8h9l-.25 2.4H10l.2 2h5.85l-.55 5.2L12 18.6l-3.5-1-.25-2.6h2.2l.15 1.1 1.4.4 1.4-.4.2-2H8.1L7.5 8z" fill="#FFF"/></svg>',
    nodejs: '<svg viewBox="0 0 24 24"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="#68A063" stroke-width="2"/><text x="12" y="15.2" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="8.2" font-weight="800" fill="#68A063">JS</text></svg>',
    python: '<svg viewBox="0 0 24 24"><path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2.7h4v.9H6.2S3 7 3 11.1c0 4 2.8 3.9 2.8 3.9h1.7v-2.1s-.1-2.8 2.8-2.8h4.2s2.6 0 2.6-2.5V4.5S17.4 2 11.9 2z" fill="#3776AB"/><path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2.7h-4v-.9h5.9S21 17 21 12.9c0-4-2.8-3.9-2.8-3.9h-1.7v2.1s.1 2.8-2.8 2.8H9.5s-2.6 0-2.6 2.5v3.1S6.6 22 12.1 22z" fill="#FFD43B"/></svg>',
    go: '<svg viewBox="0 0 24 24"><rect x="1.5" y="5.5" width="21" height="13" rx="6.5" fill="none" stroke="#00ADD8" stroke-width="1.6"/><text x="12" y="15.3" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="9.5" font-weight="800" fill="#00ADD8">GO</text></svg>',
    java: '<svg viewBox="0 0 24 24" fill="none" stroke="#F89820" stroke-width="1.6" stroke-linecap="round"><path d="M9 17c-2.5 0-4 .7-4 1.6S8.1 20.5 12 20.5s7-.9 7-1.9-1.5-1.6-4-1.6"/><path d="M7.5 11.5h9v2.2a4.5 4.5 0 0 1-9 0v-2.2z"/><path d="M16.5 12.2h1.2a1.8 1.8 0 0 1 0 3.6h-1.4"/><path d="M10.5 4c-.8 1.4.8 2 0 3.8M13.5 3.5c-.8 1.4.8 2 0 3.8"/></svg>',
    graphql: '<svg viewBox="0 0 24 24" fill="none" stroke="#E535AB" stroke-width="1.4"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"/><polygon points="12,3 20,16.5 4,16.5"/><circle cx="12" cy="3" r="1.4" fill="#E535AB"/><circle cx="20" cy="7.5" r="1.4" fill="#E535AB"/><circle cx="20" cy="16.5" r="1.4" fill="#E535AB"/><circle cx="12" cy="21" r="1.4" fill="#E535AB"/><circle cx="4" cy="16.5" r="1.4" fill="#E535AB"/><circle cx="4" cy="7.5" r="1.4" fill="#E535AB"/></svg>',
    fastapi: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#009688"/><path d="M13 5.5 7.5 13h4.2l-.7 5.5 5.5-7.5h-4.2l.7-5.5z" fill="#FFF"/></svg>',
    flutter: '<svg viewBox="0 0 24 24"><polygon points="14.5,2 4.5,12 7.8,15.3 21,2" fill="#54C5F8"/><polygon points="14.5,11 9.5,16 12.8,19.3 21,11" fill="#54C5F8"/><polygon points="12.8,19.3 15.6,22 21,22 16,16.6" fill="#01579B"/></svg>',
    swift: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#F05138"/><path d="M6.8 14.5c3.5 3.1 8.8 2.8 11.4-.2-1.8-.4-2.8-1.6-3.7-3 .9-1.6.9-3.4.3-4.9-1.1 1.7-2.6 2.8-4 3.4L8.2 7.2c.9 1.6 1.8 3 3 4-1.5-.8-3-1.8-4.4-3 1.1 2.1 2.4 3.7 4 5-1.5.5-2.8.8-4 1.3z" fill="#FFF"/></svg>',
    kotlin: '<svg viewBox="0 0 24 24"><polygon points="3,3 21,3 12,12 21,21 3,21" fill="#7F52FF"/></svg>',
    unity: '<svg viewBox="0 0 24 24" fill="none" stroke="#EAE6DC" stroke-width="1.6" stroke-linejoin="round"><polygon points="12,3 19.5,7.3 19.5,16.7 12,21 4.5,16.7 4.5,7.3"/><path d="M12 3v9m0 0 7.5 4.7M12 12l-7.5 4.7"/></svg>',
    unreal: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#EAE6DC" stroke-width="1.4"/><text x="12" y="16" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#EAE6DC">U</text></svg>',
    aws: '<svg viewBox="0 0 24 24" fill="none"><text x="12" y="13.5" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="8.6" font-weight="800" fill="#FF9900">AWS</text><path d="M5 16.8c4.2 2.4 9.8 2.4 14 0" stroke="#FF9900" stroke-width="1.5" stroke-linecap="round"/><polyline points="17.3 15.8 19.3 16.6 18.2 18.4" stroke="#FF9900" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    gcp: '<svg viewBox="0 0 24 24"><path d="M17.5 17.5H7.2a4.4 4.4 0 0 1-.8-8.7A5.6 5.6 0 0 1 17 7.6a4.8 4.8 0 0 1 .5 9.9z" fill="none" stroke="#4285F4" stroke-width="2"/><path d="M11 5.2a5.5 5.5 0 0 1 6 2.4" fill="none" stroke="#EA4335" stroke-width="2"/><path d="M17.5 17.5H12" fill="none" stroke="#34A853" stroke-width="2"/></svg>',
    azure: '<svg viewBox="0 0 24 24"><polygon points="10,4 3.5,18.5 8.5,18.5 12.6,9.5" fill="#0078D4"/><polygon points="13.4,4.2 9.8,14.5 15.5,19 20.5,19" fill="#50E6FF"/></svg>',
    docker: '<svg viewBox="0 0 24 24" fill="#2496ED"><rect x="4" y="9" width="3" height="2.6" rx=".4"/><rect x="7.6" y="9" width="3" height="2.6" rx=".4"/><rect x="11.2" y="9" width="3" height="2.6" rx=".4"/><rect x="7.6" y="5.8" width="3" height="2.6" rx=".4"/><rect x="11.2" y="5.8" width="3" height="2.6" rx=".4"/><path d="M2.5 12.6h16.2c.8-.5 1.8-.6 2.8-.1-.3 1.4-1.3 2.3-2.6 2.6-.9 2.7-3.4 4.3-6.8 4.3-5.2 0-8.6-2.5-9.6-6.8z"/></svg>',
    kubernetes: '<svg viewBox="0 0 24 24" fill="none" stroke="#326CE5" stroke-width="1.6"><polygon points="12,2.5 20.2,6.5 22,15 16.5,21 7.5,21 2,15 3.8,6.5"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="5" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="19"/><line x1="6" y1="15" x2="9.4" y2="13.5"/><line x1="18" y1="15" x2="14.6" y2="13.5"/></svg>',
    postgres: '<svg viewBox="0 0 24 24" fill="none" stroke="#336791" stroke-width="1.6"><ellipse cx="12" cy="6.2" rx="7.2" ry="3"/><path d="M4.8 6.2v11.6c0 1.65 3.2 3 7.2 3s7.2-1.35 7.2-3V6.2"/><path d="M4.8 12c0 1.65 3.2 3 7.2 3s7.2-1.35 7.2-3"/></svg>',
    redis: '<svg viewBox="0 0 24 24"><polygon points="12,4 21,8.3 12,12.6 3,8.3" fill="#DC382D"/><polygon points="3,12 12,16.2 21,12 21,14.5 12,18.7 3,14.5" fill="#A41E11"/><polygon points="3,15.8 12,20 21,15.8 21,17.8 12,22 3,17.8" fill="#7C150C"/></svg>',
    mongodb: '<svg viewBox="0 0 24 24"><path d="M12 2.4c-1.8 2.8-5.2 6.2-5.2 10.6 0 3.7 2.4 6.5 4.8 7.5L12 22l.4-1.5c2.4-1 4.8-3.8 4.8-7.5 0-4.4-3.4-7.8-5.2-10.6z" fill="#47A248"/><line x1="12" y1="9" x2="12" y2="21.5" stroke="#1E4620" stroke-width="1.2"/></svg>',
    tensorflow: '<svg viewBox="0 0 24 24"><polygon points="12,2.5 21,7.7 21,11.3 15.2,8 15.2,12.3 18.4,14.1 18.4,17.4 15.2,15.6 15.2,21.5 12,23.3 12,2.5" fill="#FF6F00"/><polygon points="12,2.5 3,7.7 3,11.3 8.8,8 8.8,21.5 12,23.3 12,2.5" fill="#FFA800"/></svg>',
    pytorch: '<svg viewBox="0 0 24 24" fill="none" stroke="#EE4C2C" stroke-width="2" stroke-linecap="round"><path d="M15.8 7.8a6 6 0 1 1-7.6 0L12 4v3"/><circle cx="15" cy="6.2" r="1.1" fill="#EE4C2C" stroke="none"/></svg>',
    openai: '<svg viewBox="0 0 24 24" fill="none" stroke="#EAE6DC" stroke-width="1.4"><circle cx="12" cy="12" r="8.2" stroke-dasharray="6 3"/><polygon points="12,6.5 16.8,9.25 16.8,14.75 12,17.5 7.2,14.75 7.2,9.25"/></svg>',
    powerbi: '<svg viewBox="0 0 24 24"><rect x="4" y="13" width="4" height="8" rx="1" fill="#F2C811" opacity=".6"/><rect x="10" y="9" width="4" height="12" rx="1" fill="#F2C811" opacity=".82"/><rect x="16" y="4" width="4" height="17" rx="1" fill="#F2C811"/></svg>',
    playwright: '<svg viewBox="0 0 24 24"><path d="M4 6.5c2.2-1.2 4.8-1.4 7-0.5v7.5c0 2.5-1.8 4.6-4.2 5C4.7 17.6 3.5 15.2 3.5 12.6L4 6.5z" fill="#2EAD33"/><path d="M20 5c-2.6-1.3-5.6-1.4-8.2-.2v8.4c0 3 2.1 5.5 5 6 2.5-.9 4-3.7 4-6.8L20 5z" fill="#E2574C"/></svg>',
    cypress: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#69D3A7" stroke-width="1.6"/><text x="12" y="15.2" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="9" font-weight="800" fill="#69D3A7">cy</text></svg>',
    figma: '<svg viewBox="0 0 24 24"><circle cx="14.5" cy="12" r="2.7" fill="#1ABCFE"/><path d="M9.5 6.5A2.7 2.7 0 0 1 12.2 3.8h2.3v5.4h-2.3A2.7 2.7 0 0 1 9.5 6.5z" fill="#F24E1E"/><path d="M12.2 3.8h2.3a2.7 2.7 0 1 1 0 5.4h-2.3V3.8z" fill="#FF7262"/><path d="M9.5 12a2.7 2.7 0 0 1 2.7-2.7h2.3v5.4h-2.3A2.7 2.7 0 0 1 9.5 12z" fill="#A259FF"/><path d="M9.5 17.4a2.7 2.7 0 0 1 2.7-2.7h2.3v2.7a2.7 2.7 0 1 1-5 0z" fill="#0ACF83"/></svg>',
    shopify: '<svg viewBox="0 0 24 24"><path d="M6.5 6.5 5 20.5l14 1.5L17.5 6.5h-11z" fill="#95BF47"/><path d="M9.5 6.5a2.5 2.5 0 0 1 5 0" fill="none" stroke="#EAE6DC" stroke-width="1.5"/><text x="12" y="16.5" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="9.5" font-weight="800" fill="#FFF">S</text></svg>',
    stripe: '<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#635BFF"/><text x="12" y="16.4" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="11.5" font-weight="800" fill="#FFF">S</text></svg>',
    terraform: '<svg viewBox="0 0 24 24"><polygon points="3.5,3 9.2,6.3 9.2,12.8 3.5,9.5" fill="#7B42BC"/><polygon points="10.2,6.9 15.9,10.2 15.9,16.7 10.2,13.4" fill="#7B42BC"/><polygon points="10.2,14.5 15.9,17.8 15.9,22 10.2,18.7" fill="#5C4EE5"/><polygon points="16.8,10.2 21.5,7.4 21.5,13.9 16.8,16.7" fill="#4040B2"/></svg>',
    jest: '<svg viewBox="0 0 24 24" fill="none" stroke="#C21325" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5.5" r="2" fill="#C21325" stroke="none"/><circle cx="16" cy="5.5" r="2" fill="#C21325" stroke="none"/><circle cx="12" cy="18.5" r="2.2" fill="#C21325" stroke="none"/><path d="M5.5 11.5h13"/><path d="M8 7.5 6.8 11.5c0 3 2.3 5 5.2 5s5.2-2 5.2-5L16 7.5"/></svg>'
  };

  /* All 10 Unique Enterprise Service Offerings */
  const SERVICES = [
    {
      num: '01',
      slug: 'web-development',
      detailHref: '/services/web-development',
      name: 'Web Development',
      icon: 'globe',
      tagline: 'High-speed web platforms engineered for conversion, clarity, and scale.',
      description:
        'We design and build resilient websites, customer portals, and full-stack web applications that represent your brand credibly while handling real operational traffic. Every platform is structured for fast loading, clean SEO semantics, and effortless team updates.',
      whatWeBuild: [
        'Corporate, marketing, and multi-region flagship websites',
        'Full-stack customer portals, booking systems, and admin panels',
        'Headless CMS architectures for effortless content publishing',
        'Secure REST/GraphQL API integrations with CRMs and payment gateways',
        'Core Web Vitals, accessibility, and speed optimization'
      ],
      approach:
        'We architect modular, server-first frontends paired with clean API contracts, semantic markup, and strict security headers. Automated performance and device testing ensure pages load reliably on both broadband desktops and mid-range mobile networks.',
      tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      ctaLabel: 'Consult on Web Development'
    },
    {
      num: '02',
      slug: 'custom-software-development',
      detailHref: '/services/custom-software-development',
      name: 'Custom Software Development',
      icon: 'layers',
      tagline: 'Purpose-built software tailored around the way your teams actually operate.',
      description:
        'When off-the-shelf subscriptions create data silos or manual workarounds, we engineer custom business systems shaped precisely to your workflows. From internal operations dashboards to multi-tenant SaaS products, we build software designed to stay maintainable for years.',
      whatWeBuild: [
        'Bespoke ERP, CRM, billing, and dispatch management systems',
        'Multi-tenant SaaS applications with subscription & role controls',
        'Workflow automation tools replacing spreadsheet bottlenecks',
        'Legacy system re-architecture and safe data migration',
        'High-availability internal APIs and integration hubs'
      ],
      approach:
        'We start by mapping operational bottlenecks, compliance needs, and data ownership rules before coding. Clean domain boundaries, audit logging, role-based access control, and iterative sprint demos keep business stakeholders aligned at every release.',
      tech: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'Redis', 'Docker'],
      ctaLabel: 'Plan Your Custom Software'
    },
    {
      num: '03',
      slug: 'mobile-app-development',
      detailHref: '/services/mobile-app-development',
      name: 'Mobile App Development',
      icon: 'smartphone',
      tagline: 'Fast, tactile iOS and Android applications built for everyday reliability.',
      description:
        'We craft consumer and field-operations mobile apps that feel natural on every device. Whether cross-platform for rapid launch or native for hardware-heavy features, our apps balance smooth UI responsiveness with offline resilience and strong security.',
      whatWeBuild: [
        'Cross-platform Flutter and React Native business applications',
        'Native iOS (Swift) and Android (Kotlin) product engineering',
        'Offline-first apps with reliable background data synchronization',
        'Geolocation tracking, push notifications, QR & payment SDKs',
        'App Store / Play Store submission and lifecycle maintenance'
      ],
      approach:
        'We engineer predictable state architecture, optimize bundle sizes and battery consumption, and handle intermittent connectivity gracefully. Every build undergoes hands-on device testing across screen ratios and OS versions before rollout.',
      tech: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'GraphQL', 'AWS'],
      ctaLabel: 'Discuss Your Mobile App'
    },
    {
      num: '04',
      slug: 'ecommerce-solutions',
      detailHref: '/services/ecommerce-solutions',
      name: 'E-Commerce Solutions',
      icon: 'shoppingBag',
      tagline: 'Conversion-focused digital storefronts built from discovery to fulfillment.',
      description:
        'We build reliable B2C and B2B commerce platforms that keep checkout friction low and inventory accurate in real time. From custom wholesale ordering portals to scalable multi-brand stores, we connect storefront design directly to your backend operations.',
      whatWeBuild: [
        'Custom B2C storefronts and B2B wholesale ordering portals',
        'Headless Shopify and bespoke Node.js commerce engines',
        'Multi-currency checkout, GST invoicing, and regional tax rules',
        'Real-time inventory, shipping carrier, and ERP webhook sync',
        'Predictive catalog search, promotions, and cart recovery flows'
      ],
      approach:
        'We prioritize resilient payment webhooks, idempotent order creation, and edge-cached catalog pages so traffic spikes never stall checkout. Mobile-first UX and structured product schemas help drive organic discovery and repeat purchases.',
      tech: ['Shopify', 'Next.js', 'Node.js', 'Stripe', 'PostgreSQL', 'Redis'],
      ctaLabel: 'Build Your Online Store'
    },
    {
      num: '05',
      slug: 'game-development',
      detailHref: '/services/game-development',
      name: 'Game Development',
      icon: 'gamepad2',
      tagline: 'Engaging 2D and 3D interactive worlds powered by solid real-time engineering.',
      description:
        'We build entertaining games, gamified learning modules, and interactive simulations for mobile, desktop, and web platforms. Combining crisp mechanics, balanced physics, and optimized asset pipelines, our titles maintain smooth performance across hardware tiers.',
      whatWeBuild: [
        '2D and 3D games for mobile, PC, and browser platforms',
        'Gamified training modules and interactive brand experiences',
        'Real-time multiplayer lobbies, leaderboards, and state sync',
        'Custom shaders, lighting setups, and physics integrations',
        'Cross-platform profiling, telemetry, and live-ops updates'
      ],
      approach:
        'We validate core gameplay loops early with playable vertical slices before committing to full asset production. Strict frame-time profiling and decoupled game logic ensure responsive controls and reliable network synchronization.',
      tech: ['Unity', 'Unreal Engine', 'C#', 'C++', 'WebGL', 'Node.js'],
      ctaLabel: 'Start a Game Project'
    },
    {
      num: '06',
      slug: 'ai-ml',
      detailHref: null,
      name: 'Artificial Intelligence & Machine Learning',
      icon: 'brainCircuit',
      tagline: 'Practical AI solutions that automate repetitive work and sharpen decisions.',
      description:
        'We help businesses apply modern AI where it produces measurable value—without hype or risky black boxes. From internal knowledge assistants and document extraction to forecasting pipelines, we integrate dependable intelligence safely into existing software.',
      whatWeBuild: [
        'RAG-powered internal knowledge assistants and support copilots',
        'Automated document parsing, OCR, and structured invoice extraction',
        'Predictive demand forecasting and anomaly detection models',
        'Workflow classification, tagging, and smart recommendation engines',
        'LLM evaluation harnesses, prompt guardrails, and secure API layers'
      ],
      approach:
        'Every AI engagement begins with data readiness and accuracy targets. We enforce privacy boundaries, source citation, fallback logic, and human-in-the-loop review so outputs remain auditable, cost-controlled, and reliable in daily operations.',
      tech: ['Python', 'PyTorch', 'TensorFlow', 'OpenAI', 'FastAPI', 'PostgreSQL'],
      ctaLabel: 'Explore AI for Your Business'
    },
    {
      num: '07',
      slug: 'cloud-devops',
      detailHref: null,
      name: 'Cloud & DevOps Solutions',
      icon: 'cloud',
      tagline: 'Secure, automated cloud infrastructure engineered for steady uptime and scale.',
      description:
        'We modernize hosting, deployment, and monitoring so engineering teams spend less time firefighting infrastructure. Whether migrating workloads to AWS, Azure, or Google Cloud or automating CI/CD releases, we build repeatable systems that keep operating costs predictable.',
      whatWeBuild: [
        'Cloud architecture design & migration across AWS, GCP, and Azure',
        'Docker containerization and Kubernetes orchestration setups',
        'Automated CI/CD pipelines with staging previews and zero-downtime deploys',
        'Infrastructure as Code (Terraform) for reproducible environments',
        'Centralized logging, uptime alerting, backup & disaster recovery'
      ],
      approach:
        'We treat infrastructure as versioned code, enforce least-privilege access and secret management, and configure actionable observability early. Automated health checks and tested rollback workflows minimize risk across every production release.',
      tech: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
      ctaLabel: 'Optimize Your Cloud Setup'
    },
    {
      num: '08',
      slug: 'ui-ux-design',
      detailHref: '/services/ui-ux-design',
      name: 'UI/UX Design',
      icon: 'palette',
      tagline: 'Thoughtful digital design that makes complex software feel effortless.',
      description:
        'We turn tangled business requirements into calm, intuitive interfaces users understand immediately. Through structured discovery, clear information hierarchy, and reusable Figma design systems, we align aesthetics directly with usability and faster engineering handoff.',
      whatWeBuild: [
        'User journey mapping, UX audits, and information architecture',
        'Low-fidelity wireframes and clickable interactive prototypes',
        'Scalable design systems and Figma variable/token libraries',
        'Web, mobile, dashboard, and SaaS product UI redesigns',
        'WCAG accessibility checks and responsive layout specifications'
      ],
      approach:
        'We design with realistic content states—empty screens, errors, and long data tables—not just ideal mockups. Validating prototypes early with stakeholders eliminates costly rework once engineering sprints begin.',
      tech: ['Figma', 'HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Vue.js'],
      ctaLabel: 'Book a UI/UX Consultation'
    },
    {
      num: '09',
      slug: 'data-analytics',
      detailHref: null,
      name: 'Data Analytics & Business Intelligence',
      icon: 'barChart3',
      tagline: 'Turning scattered operational records into clear, trustworthy decisions.',
      description:
        'We replace disconnected spreadsheets and delayed manual reports with unified analytics pipelines and executive dashboards. Decision-makers gain live visibility into sales, operations, customer retention, and unit economics from a single reliable source of truth.',
      whatWeBuild: [
        'Executive KPI dashboards and role-based BI reporting portals',
        'Automated ETL/ELT pipelines consolidating CRM, ERP, and web data',
        'Structured data warehouse modeling and metric standardization',
        'Sales funnel, cohort retention, and marketing attribution tracking',
        'Scheduled report automation and threshold-based anomaly alerts'
      ],
      approach:
        'We validate data quality and business definitions upstream before visualizing a single chart. Automated schema tests, incremental refresh pipelines, and clean documentation ensure teams trust every number on screen.',
      tech: ['Python', 'PostgreSQL', 'Power BI', 'MongoDB', 'Redis', 'FastAPI'],
      ctaLabel: 'Discuss Data & BI Needs'
    },
    {
      num: '10',
      slug: 'software-testing-qa',
      detailHref: null,
      name: 'Software Testing & Quality Assurance',
      icon: 'shieldCheck',
      tagline: 'Disciplined quality engineering that catches defects before your users do.',
      description:
        'We protect software reliability through structured manual verification, automated regression suites, and performance testing integrated into your release cadence. Whether auditing an existing product or embedding QA inside active sprints, we help you ship with confidence.',
      whatWeBuild: [
        'Automated end-to-end browser and regression suites (Playwright/Cypress)',
        'Functional, REST/GraphQL API, and third-party integration testing',
        'Cross-browser desktop and real-device responsive mobile QA',
        'Load, concurrency, and Core Web Vitals performance benchmarking',
        'Structured defect triage, UAT coordination, and release sign-off reports'
      ],
      approach:
        'We prioritize critical revenue and workflow paths first—building deterministic automated tests that run cleanly in CI alongside targeted exploratory reviews for edge cases, security hygiene, and usability regressions.',
      tech: ['Playwright', 'Cypress', 'Jest', 'Python', 'Docker', 'Node.js'],
      ctaLabel: 'Request a QA Assessment'
    }
  ];

  const DEVELOPMENT_APPROACH = [
    { num: '01', title: 'Discovery', icon: 'search', desc: 'Understand business goals, operational bottlenecks, target users, and existing systems before shaping solutions.' },
    { num: '02', title: 'Strategy', icon: 'compass', desc: 'Define scope, architecture, technology stack, milestones, and realistic timelines aligned with priorities.' },
    { num: '03', title: 'Engineering', icon: 'code2', desc: 'Build clean, maintainable software in iterative sprints with regular demos and direct stakeholder feedback.' },
    { num: '04', title: 'Testing', icon: 'checkCircle', desc: 'Verify functionality, responsiveness, API security, and performance across devices before every release.' },
    { num: '05', title: 'Delivery', icon: 'rocket', desc: 'Deploy smoothly with monitoring, clear documentation, team handover, and long-term improvement support.' }
  ];

  const TECH_GROUPS = [
    {
      title: 'Frontend & Web Engineering',
      tag: 'UI / WEB',
      items: [
        { name: 'React', key: 'react' },
        { name: 'Next.js', key: 'nextjs' },
        { name: 'TypeScript', key: 'typescript' },
        { name: 'Tailwind CSS', key: 'tailwind' },
        { name: 'Vue.js', key: 'vue' },
        { name: 'HTML5', key: 'html5' }
      ]
    },
    {
      title: 'Backend, APIs & Databases',
      tag: 'SERVER / DATA',
      items: [
        { name: 'Node.js', key: 'nodejs' },
        { name: 'Python', key: 'python' },
        { name: 'Go', key: 'go' },
        { name: 'Java', key: 'java' },
        { name: 'GraphQL', key: 'graphql' },
        { name: 'FastAPI', key: 'fastapi' }
      ]
    },
    {
      title: 'Mobile, Games & Product Design',
      tag: 'CLIENT / 3D',
      items: [
        { name: 'Flutter', key: 'flutter' },
        { name: 'Swift', key: 'swift' },
        { name: 'Kotlin', key: 'kotlin' },
        { name: 'Unity', key: 'unity' },
        { name: 'Unreal Engine', key: 'unreal' },
        { name: 'Figma', key: 'figma' }
      ]
    },
    {
      title: 'Cloud, DevOps & Infrastructure',
      tag: 'CLOUD / OPS',
      items: [
        { name: 'AWS', key: 'aws' },
        { name: 'Google Cloud', key: 'gcp' },
        { name: 'Azure', key: 'azure' },
        { name: 'Docker', key: 'docker' },
        { name: 'Kubernetes', key: 'kubernetes' },
        { name: 'Terraform', key: 'terraform' }
      ]
    },
    {
      title: 'Data Stores & Commerce',
      tag: 'STORAGE / PAY',
      items: [
        { name: 'PostgreSQL', key: 'postgres' },
        { name: 'Redis', key: 'redis' },
        { name: 'MongoDB', key: 'mongodb' },
        { name: 'Shopify', key: 'shopify' },
        { name: 'Stripe', key: 'stripe' },
        { name: 'Power BI', key: 'powerbi' }
      ]
    },
    {
      title: 'AI, Machine Learning & QA',
      tag: 'AI / QUALITY',
      items: [
        { name: 'TensorFlow', key: 'tensorflow' },
        { name: 'PyTorch', key: 'pytorch' },
        { name: 'OpenAI', key: 'openai' },
        { name: 'Playwright', key: 'playwright' },
        { name: 'Cypress', key: 'cypress' },
        { name: 'Jest', key: 'jest' }
      ]
    }
  ];

  const WHY_CHOOSE = [
    { icon: 'compass', title: 'Business-Focused Engineering', desc: 'Technical decisions are anchored to real operational goals, usability, and measurable ROI rather than unnecessary complexity.' },
    { icon: 'layers', title: 'Scalable Architecture', desc: 'Modular codebases, structured APIs, and clean data models built to support growth without costly rewrites.' },
    { icon: 'globe', title: 'Transparent Communication', desc: 'Clear weekly progress updates, realistic estimates, clickable previews, and direct access to the people building your product.' },
    { icon: 'shieldCheck', title: 'Quality Assurance', desc: 'Structured automated and manual checks across devices, workflows, and security baselines before every release.' },
    { icon: 'rocket', title: 'Ongoing Support', desc: 'Post-launch monitoring, performance tuning, security updates, and roadmap iterations as your business evolves.' }
  ];

  function svgIcon(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${LUCIDE_ICONS[name] || LUCIDE_ICONS.globe}</svg>`;
  }

  function initUpgradedServices() {
    const menuEl = document.getElementById('svcMenu');
    const stageEl = document.getElementById('d2StageDisplay');
    const approachEl = document.getElementById('svcApproachGrid');
    const techEl = document.getElementById('svcTechGroups');
    const whyEl = document.getElementById('svcWhyGrid');

    if (!menuEl || !stageEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kickerEl = document.getElementById('svcStageKicker');
    const titleEl = document.getElementById('d2StageTitle');
    const iconBoxEl = document.getElementById('svcStageIcon');
    const quoteEl = document.getElementById('d2StageQuote');
    const descEl = document.getElementById('d2StageBody');
    const buildListEl = document.getElementById('d2StageArchitectures');
    const approachTextEl = document.getElementById('d2StageProblem');
    const techChipsEl = document.getElementById('svcStageTechChips');
    const ctaBtnEl = document.getElementById('d2StageLink');
    const secondaryLinkEl = document.getElementById('svcStageDetailLink');

    let activeIndex = 0;
    let swapTimer = null;
    const tabButtons = [];

    function renderServiceDetails(svc) {
      if (kickerEl) kickerEl.textContent = `SERVICE ${svc.num} OF ${String(SERVICES.length).padStart(2, '0')}`;
      if (titleEl) titleEl.textContent = svc.name;
      if (iconBoxEl) iconBoxEl.innerHTML = svgIcon(svc.icon);
      if (quoteEl) quoteEl.textContent = `\u201C${svc.tagline}\u201D`;
      if (descEl) descEl.textContent = svc.description;

      if (buildListEl) {
        buildListEl.replaceChildren(
          ...svc.whatWeBuild.map((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            return li;
          })
        );
      }

      if (approachTextEl) approachTextEl.textContent = svc.approach;

      if (techChipsEl) {
        techChipsEl.replaceChildren(
          ...svc.tech.map((techName) => {
            const chip = document.createElement('span');
            chip.className = 'svc-tech-chip';
            const dot = document.createElement('span');
            dot.className = 'svc-tech-chip-dot';
            dot.setAttribute('aria-hidden', 'true');
            const txt = document.createElement('span');
            txt.textContent = techName;
            chip.appendChild(dot);
            chip.appendChild(txt);
            return chip;
          })
        );
      }

      if (ctaBtnEl) {
        ctaBtnEl.setAttribute('href', `/contact?service=${encodeURIComponent(svc.slug)}`);
        ctaBtnEl.innerHTML = `<span>${svc.ctaLabel}</span> <span class="d2-btn-arrow" aria-hidden="true">&rarr;</span>`;
      }

      if (secondaryLinkEl) {
        if (svc.detailHref) {
          secondaryLinkEl.hidden = false;
          secondaryLinkEl.setAttribute('href', svc.detailHref);
          secondaryLinkEl.innerHTML = `<span>Full ${svc.name} Page</span> <span aria-hidden="true">&rarr;</span>`;
        } else {
          secondaryLinkEl.hidden = true;
        }
      }
    }

    function activateService(idx, animate, scrollTabIntoView) {
      const target = ((idx % SERVICES.length) + SERVICES.length) % SERVICES.length;
      activeIndex = target;
      const svc = SERVICES[target];

      tabButtons.forEach((btn, i) => {
        const isAct = i === target;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-selected', String(isAct));
        btn.setAttribute('tabindex', isAct ? '0' : '-1');
      });

      if (scrollTabIntoView && window.innerWidth <= 1120 && tabButtons[target]) {
        tabButtons[target].scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      }

      if (!animate || reducedMotion) {
        stageEl.classList.remove('is-switching');
        renderServiceDetails(svc);
        return;
      }

      if (swapTimer) clearTimeout(swapTimer);
      stageEl.classList.add('is-switching');
      swapTimer = window.setTimeout(() => {
        swapTimer = null;
        renderServiceDetails(svc);
        stageEl.classList.remove('is-switching');
      }, 170);
    }

    // Build Left Service Navigation (10 items)
    const menuFrag = document.createDocumentFragment();
    SERVICES.forEach((svc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd2-discipline-tab' + (idx === 0 ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('data-index', String(idx));
      btn.setAttribute('data-slug', svc.slug);
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.setAttribute('tabindex', idx === 0 ? '0' : '-1');
      btn.innerHTML =
        `<span class="d2-tab-num">${svc.num}</span>` +
        `<span class="d2-tab-icon" aria-hidden="true">${svgIcon(svc.icon)}</span>` +
        `<span class="d2-tab-name">${svc.name}</span>` +
        `<span class="d2-tab-arrow" aria-hidden="true">&rarr;</span>`;

      btn.addEventListener('click', () => {
        if (activeIndex !== idx) {
          activateService(idx, true, true);
        }
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (idx + 1) % SERVICES.length;
          tabButtons[next].focus({ preventScroll: true });
          activateService(next, true, true);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (idx - 1 + SERVICES.length) % SERVICES.length;
          tabButtons[prev].focus({ preventScroll: true });
          activateService(prev, true, true);
        }
      });

      tabButtons.push(btn);
      menuFrag.appendChild(btn);
    });
    menuEl.replaceChildren(menuFrag);

    // Check URL query param (?service=<slug>) or hash (#<slug>) for deep-linking
    const params = new URLSearchParams(window.location.search);
    const wantedSlug = params.get('service') || (window.location.hash ? window.location.hash.slice(1) : '');
    const initialMatch = wantedSlug ? SERVICES.findIndex((s) => s.slug === wantedSlug) : -1;
    activateService(initialMatch >= 0 ? initialMatch : 0, false, false);

    // Render A. Our Development Approach
    if (approachEl) {
      const aFrag = document.createDocumentFragment();
      DEVELOPMENT_APPROACH.forEach((step, idx) => {
        const el = document.createElement('div');
        el.className = 'svc-approach-step svc-reveal';
        el.style.setProperty('--svc-delay', `${idx * 70}ms`);
        el.innerHTML =
          `<div class="svc-approach-node" aria-hidden="true">${svgIcon(step.icon)}</div>` +
          `<span class="svc-approach-num">STEP ${step.num}</span>` +
          `<h3>${step.title}</h3>` +
          `<p>${step.desc}</p>`;
        aFrag.appendChild(el);
      });
      approachEl.replaceChildren(aFrag);
    }

    // Render B. Technologies & Innovation (actual vector brand logos grouped by category)
    if (techEl) {
      const tFrag = document.createDocumentFragment();
      TECH_GROUPS.forEach((group, idx) => {
        const card = document.createElement('div');
        card.className = 'svc-tech-group svc-reveal';
        card.style.setProperty('--svc-delay', `${(idx % 2) * 80}ms`);

        const head = document.createElement('div');
        head.className = 'svc-tech-group-head';
        head.innerHTML =
          `<h3 class="svc-tech-group-title">${group.title}</h3>` +
          `<span class="svc-tech-group-tag">${group.tag}</span>`;

        const grid = document.createElement('div');
        grid.className = 'svc-logo-grid';
        group.items.forEach((item) => {
          const tile = document.createElement('div');
          tile.className = 'svc-logo-item';
          tile.innerHTML =
            `<span class="svc-logo-icon" aria-hidden="true">${TECH_LOGOS[item.key] || ''}</span>` +
            `<span class="svc-logo-name">${item.name}</span>`;
          grid.appendChild(tile);
        });

        card.appendChild(head);
        card.appendChild(grid);
        tFrag.appendChild(card);
      });
      techEl.replaceChildren(tFrag);
    }

    // Render C. Why Choose Our Services
    if (whyEl) {
      const wFrag = document.createDocumentFragment();
      WHY_CHOOSE.forEach((item, idx) => {
        const el = document.createElement('div');
        el.className = 'svc-why-item svc-reveal';
        el.style.setProperty('--svc-delay', `${idx * 70}ms`);
        el.innerHTML =
          `<div class="svc-why-icon" aria-hidden="true">${svgIcon(item.icon)}</div>` +
          `<h3>${item.title}</h3>` +
          `<p>${item.desc}</p>`;
        wFrag.appendChild(el);
      });
      whyEl.replaceChildren(wFrag);
    }

    // Subtle scroll-down fade-up reveals for added sections
    const reveals = Array.from(document.querySelectorAll('.svc-reveal'));
    let io = null;
    if (!reducedMotion && 'IntersectionObserver' in window && reveals.length) {
      document.documentElement.classList.add('svc-reveal-ready');
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-revealed'));
    }

    window.addEventListener(
      'pagehide',
      () => {
        if (swapTimer) clearTimeout(swapTimer);
        if (io) io.disconnect();
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUpgradedServices);
  } else {
    initUpgradedServices();
  }
})();
