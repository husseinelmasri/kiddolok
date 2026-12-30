// Generates the static GitHub Pages site from the Markdown sources in legal/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const siteDir = path.join(root, 'site');
const pages = [{ md: 'README.md', slug: '', title: 'KiddoLok Legal' }, { md: 'privacy-policy.md', slug: 'privacy-policy', title: 'Privacy Policy' }, { md: 'terms-conditions.md', slug: 'terms-conditions', title: 'Terms & Conditions' }, { md: 'account-data-deletion.md', slug: 'account-data-deletion', title: 'Account & Data Deletion' }, { md: 'childrens-privacy-policy.md', slug: 'childrens-privacy-policy', title: "Children's Privacy Policy" }, { md: 'childrens-terms-conditions.md', slug: 'childrens-terms-conditions', title: "Children's Terms & Conditions" }];
const effectiveDate = '30 December 2026';
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
function inline(raw, base) {
  let text = escapeHtml(raw);
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    let resolved = href;
    if (href === 'README.md' || href === './README.md') resolved = base || './';
    else if (href.endsWith('.md')) resolved = (base || '') + href.replace(/^\.\//, '').replace(/\.md$/, '') + '/';
    return `<a href="${escapeHtml(resolved)}">${label}</a>`;
  });
  return text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
}
function markdownBody(markdown, base) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const out = []; let paragraph = []; let list = []; let ordered = []; let titleSeen = false;
  const flushParagraph = () => { if (paragraph.length) { out.push(`<p>${inline(paragraph.join(' '), base)}</p>`); paragraph = []; } };
  const flushList = () => { if (list.length) { out.push(`<ul>${list.map((item) => `<li>${inline(item, base)}</li>`).join('')}</ul>`); list = []; } };
  const flushOrdered = () => { if (ordered.length) { out.push(`<ol>${ordered.map((item) => `<li>${inline(item, base)}</li>`).join('')}</ol>`); ordered = []; } };
  for (const line of lines) {
    if (!line.trim()) { flushParagraph(); flushList(); flushOrdered(); continue; }
    if (line.startsWith('# ')) { flushParagraph(); flushList(); flushOrdered(); if (!titleSeen) { out.push(`<h1>${inline(line.slice(2), base)}</h1>`); titleSeen = true; } continue; }
    if (line.startsWith('## ')) { flushParagraph(); flushList(); flushOrdered(); out.push(`<h2>${inline(line.slice(3), base)}</h2>`); continue; }
    if (line.startsWith('### ')) { flushParagraph(); flushList(); flushOrdered(); out.push(`<h3>${inline(line.slice(4), base)}</h3>`); continue; }
    if (line.startsWith('- ')) { flushParagraph(); flushOrdered(); list.push(line.slice(2)); continue; }
    const numbered = line.match(/^\d+\.\s+(.*)$/);
    if (numbered) { flushParagraph(); flushList(); ordered.push(numbered[1]); continue; }
    flushList(); flushOrdered(); paragraph.push(line.trim());
  }
  flushParagraph(); flushList(); flushOrdered(); return out.join('\n');
}
const nav = [['privacy-policy', 'Privacy'], ['terms-conditions', 'Terms'], ['account-data-deletion', 'Data deletion'], ['childrens-privacy-policy', "Children's privacy"], ['childrens-terms-conditions', "Children's terms"]];
const style = `:root { color-scheme: light dark; --bg:#f3f6f5; --card:#fff; --ink:#17201f; --muted:#5b6865; --line:#dbe4e1; --brand:#0e7c86; --brand-soft:#e4f4f2; --shadow:0 14px 40px rgba(18,60,62,.08); }
@media (prefers-color-scheme:dark) { :root { --bg:#0e1516; --card:#152022; --ink:#edf5f3; --muted:#a9bbb7; --line:#2b3c3d; --brand:#66c7c4; --brand-soft:#1c3234; --shadow:none; } }
* { box-sizing:border-box; } body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif; } a { color:var(--brand); text-underline-offset:3px; }
.top { max-width:930px; margin:0 auto; padding:28px 20px 0; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }
.brand { display:inline-flex; align-items:center; text-decoration:none; } .wordmark { display:block; height:32px; width:auto; } @media (prefers-color-scheme:dark) { .wordmark { filter: brightness(0) invert(1); } }
.badge { color:var(--muted); font-size:13px; } .nav { max-width:930px; margin:20px auto 0; padding:0 20px; display:flex; gap:8px; flex-wrap:wrap; }
.nav a { background:var(--card); border:1px solid var(--line); border-radius:999px; padding:6px 12px; font-size:13px; font-weight:650; text-decoration:none; }
.wrap { max-width:930px; margin:16px auto 48px; padding:0 20px; } .card { background:var(--card); border:1px solid var(--line); border-radius:22px; box-shadow:var(--shadow); padding:clamp(22px,5vw,48px); }
article h1 { margin:0 0 18px; font-size:clamp(28px,5vw,44px); line-height:1.12; letter-spacing:-.035em; color:var(--ink); } article h2 { margin:32px 0 10px; font-size:21px; line-height:1.25; color:var(--ink); } article h3 { margin:24px 0 8px; font-size:17px; color:var(--ink); }
article p { margin:0 0 13px; } article ul { margin:8px 0 16px; padding-left:22px; } article li { margin:5px 0; } article strong { font-weight:750; } article code { background:var(--brand-soft); padding:1px 5px; border-radius:5px; font-size:.9em; }
footer { max-width:930px; margin:0 auto 40px; padding:0 20px; color:var(--muted); font-size:13px; display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; }
@media print { .top,.nav,footer { display:none; } body { background:#fff; } .wrap { max-width:none; margin:0; padding:0; } .card { box-shadow:none; border:0; padding:0; } }`;
for (const page of pages) {
  const markdown = fs.readFileSync(path.join(root, page.md), 'utf8');
  const base = page.slug !== '' ? '../' : './';
  const destinationDir = path.join(siteDir, page.slug);
  fs.mkdirSync(destinationDir, { recursive: true });
  const navLinks = nav.map(([slug, label]) => `<a href="${base}${slug}/">${label}</a>`).join('\n        ');
  const html = `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <meta name="theme-color" content="#0e7c86">\n    <title>${escapeHtml(page.title)} — KiddoLok</title>\n    <meta name="description" content="KiddoLok legal information — ${escapeHtml(page.title)}">\n    <link rel="stylesheet" href="${base}assets/style.css">\n  </head>\n  <body>\n    <header class="top">\n      <a class="brand" href="${base}" aria-label="KiddoLok home"><img class="wordmark" src="${base}assets/kiddolok-wordmark.svg" alt="KiddoLok"></a>\n      <span class="badge">Legal information</span>\n    </header>\n    <nav class="nav" aria-label="Legal pages">\n        ${navLinks}\n    </nav>\n    <main class="wrap">\n      <div class="card">\n        <article>\n${markdownBody(markdown, base)}\n        </article>\n      </div>\n    </main>\n    <footer>\n      <span>KiddoLok — parent app and KiddoLok Kids</span>\n      <span>Effective ${effectiveDate} · <a href="${base}">Legal index</a></span>\n    </footer>\n  </body>\n</html>\n`;
  fs.writeFileSync(path.join(destinationDir, 'index.html'), html);
}
fs.mkdirSync(path.join(siteDir, 'assets'), { recursive: true });
fs.writeFileSync(path.join(siteDir, 'assets', 'style.css'), style);
fs.copyFileSync(path.join(here, 'kiddolok-wordmark.svg'), path.join(siteDir, 'assets', 'kiddolok-wordmark.svg'));
fs.writeFileSync(path.join(siteDir, '.nojekyll'), '');
console.log(`Built ${pages.length} pages into ${siteDir}`);
