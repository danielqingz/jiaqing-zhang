// A single, portable copy for review without a development server.
import { readFileSync, writeFileSync } from 'node:fs'
const read = (file) => readFileSync('dist/' + file, 'utf8')
const data = (name, mime) =>
  'data:' + mime + ';base64,' + readFileSync('dist/' + name).toString('base64')
const sources = ['lab.webp', 'office.svg', 'mango.svg', 'melon.svg', 'jz.svg']
const assets = Object.fromEntries(
  sources.map((file) => [
    './' + file,
    data(file, file.endsWith('.svg') ? 'image/svg+xml' : 'image/webp'),
  ]),
)
const inline = read('app.js').replace(/<\/script/gi, '<\\/script')
let html = read('index.html').replace(
  '<link rel="stylesheet" href="./style.css">',
  () => '<style>' + read('style.css') + '</style>',
)
const script = `
const assets=${JSON.stringify(assets)};
function embedImages(){
  if (!window.document) return;
  document.querySelectorAll('img[src^="./"],link[href^="./"]').forEach(node=>{
    const key=node.tagName==='IMG'?'src':'href';
    const src=assets[node.getAttribute(key)];
    if(src)node.setAttribute(key,src);
  });
}
const pdf=Uint8Array.from(atob("${readFileSync('dist/Jiaqing-Zhang-Resume.pdf').toString('base64')}"),s=>s.charCodeAt(0));
const resume=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href$=".pdf"]');
  if(link)link.href=resume;
},true);
const observer=new MutationObserver(embedImages);
observer.observe(document.body,{childList:true,subtree:true});
window.addEventListener('pagehide',event=>{if(!event.persisted)observer.disconnect()});
embedImages();
`
html = html.replace(
  '<script defer src="./app.js"></script>',
  () => '<script>' + script + '</script><script>' + inline + '</script>',
)
// Inline the favicon and remove the redundant preload in this portable copy.
for (const [src, uri] of Object.entries(assets)) {
  const token = '"' + src + '"'
  const boundary = html.indexOf('<body>')
  html =
    html.slice(0, boundary).replaceAll(token, '"' + uri + '"') +
    html.slice(boundary)
}
html = html.replace(
  '<link rel="preload" href="' + assets['./lab.webp'] + '" as="image">',
  '',
)
html = html.replace(
  '</body>',
  () =>
    '<template id="licenses">' +
    (read('THIRD-PARTY-NOTICES.txt') + read('OpenCompany-LICENSE.txt'))
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;') +
    '</template></body>',
)
writeFileSync(process.argv[2] || 'Jiaqing-Zhang.html', html)
