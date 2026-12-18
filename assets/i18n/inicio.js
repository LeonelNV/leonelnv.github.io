/*
 * Traducción al inglés de la página de inicio (/).
 * El español vive en el HTML. Cada clave corresponde a un data-i18n="clave".
 * Las claves comunes (nav, estados, pie) están en /assets/js/common.js.
 */

window.I18N_EN = {
  "meta.title": "Leonel Navarro Valades — Software Engineer · AI",
  "meta.description": "Portfolio of Leonel Navarro Valades, software engineer. Applied Machine Learning projects: data extraction from official documents and an LLM-powered voice English tutor.",

  "hero.role": "Software Engineer · Full-stack · AWS · Machine Learning",
  "hero.lead": "I build end-to-end applications and apply AI/ML solutions to concrete problems, measuring what works before applying.",
  "hero.ctaProjects": "View projects",
  "hero.ctaCv": "Download résumé",
  "cv.pdfHref": "/cv/Leonel-Navarro-Valades-CV-EN.pdf",

  "h.projects": "Featured projects",
  "h.other": "Other projects",

  // Textos compartidos por las tarjetas
  "p.imageTodo": "TODO: screenshot or GIF",
  "p.metricLabel": "Key metric",
  "p.stackTodo": "TODO: stack",
  "p.caseStudy": "Case study",
  "p.repo": "Repository",
  "p.demo": "Demo",
  "p.noLinks": "Links coming soon",

  // Proyecto 1
  "p1.title": "Data extraction from official documents",
  "p1.subtitle": "OCR + rules, LLM, vision model and Donut, compared",
  "p1.problem": "Pre-fills the Advanced Electronic Signature registration from a CURP, INE, tax certificate and proof of address, and flags what needs review.",
  "p1.metric": "93.3% of forms exactly right at no per-document cost; 0 hidden errors with Qwen3-VL (synthetic test set)",
  "p1.imageAlt": "A synthetic CURP certificate and water bill, photographed, with a MUESTRA / SPECIMEN watermark",

  // Proyecto 2
  "p2.subtitle": "Voice English tutor with a 2D avatar",
  "p2.problem": "Practice spoken English as if on a call with Aria, who answers by voice in near real time and changes her expression with each sentence. In the background, an analyzer corrects your mistakes and keeps a skill profile that steers the next calls.",
  "p2.metric": "1.5 s from end of turn to first sound (p50, GTX 1660 Super); 88% of the analyzer's corrections are real mistakes (hand-labeled set)",
  "p2.imageAlt": "Aria, the tutor's 2D avatar: an illustrated young woman with dark hair and a lilac sweater, smiling as she talks",

  "other.unity.title": "Unity Play portfolio",
  "other.unity.desc": "A collection of games and interactive experiences built with Unity and C#, playable in the browser.",
};
