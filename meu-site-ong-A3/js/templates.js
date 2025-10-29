// templates.js – Sistema de templates simples e seguro
const TEMPLATES = new Map();

export function registerTemplate(name, html) {
  if (typeof name !== "string" || !html) return;
  TEMPLATES.set(name, html.trim());
}

function escapeHTML(str) {
  return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}

function interpolate(html, data = {}) {
  html = html.replace(/{{#if\s+([\w.]+)}}([\s\S]*?){{\/if}}/g, (m, key, inner) => {
    const value = key.split(".").reduce((o,k)=>o?o[k]:undefined, data);
    return value ? inner : "";
  });
  return html.replace(/{{\s*([\w.]+)\s*}}/g, (m, key) => {
    const value = key.split(".").reduce((o,k)=>o?o[k]:undefined, data);
    return (value===undefined||value===null)?"":escapeHTML(value);
  });
}

export function render(name, targetSelector, data = {}) {
  const template = TEMPLATES.get(name);
  const target = document.querySelector(targetSelector);
  if (!target) return console.error(`Seletor "${targetSelector}" não encontrado`);

  if (!template) {
    target.innerHTML = `<div class="template-error"><h3>Template "${escapeHTML(name)}" não registrado</h3></div>`;
    return;
  }

  try { target.innerHTML = interpolate(template, data); } 
  catch { target.innerHTML = `<p class="template-error">Erro ao renderizar conteúdo</p>`; }
}

export function listTemplates() { return Array.from(TEMPLATES.keys()); }
export function removeTemplate(name) { TEMPLATES.delete(name); }

