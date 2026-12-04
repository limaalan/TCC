const {readdir, readFile, writeFile} = require('node:fs/promises');
const path = require('node:path');
const {load} = require('cheerio');

const clean = value => value.replace(/\s+/g, ' ').trim();

async function htmlFiles(dir) {
  const files = [];
  for (const entry of await readdir(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await htmlFiles(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files.sort();
}

module.exports = function localSearch() {
  return {
    name: 'jumpnshoot-local-search',
    async postBuild({outDir}) {
      const index = [];
      let pages = 0;
      for (const area of ['manual', 'technical']) {
        for (const file of await htmlFiles(path.join(outDir, area))) {
          const $ = load(await readFile(file, 'utf8'));
          const article = $('.theme-doc-markdown').first();
          // Redirect pages have no document content.
          if (!article.length) continue;
          article.find('dialog, script, style, svg, button, iframe, audio, .hash-link, .source-note, [aria-hidden="true"]').remove();
          const title = clean(article.find('h1').first().text()) || clean($('title').first().text());
          if (!title) continue;
          const route = '/' + path.relative(outDir, file).split(path.sep).join('/').replace(/(?:^|\/)index\.html$/, '/').replace(/\.html$/, '');
          const section = area === 'manual' ? 'Manual do jogador' : 'Documentação técnica';
          let heading = '', anchor = '', parts = [];
          function flush() {
            const body = clean(parts.join(' '));
            // Include title-only entries, even for pages with no introductory prose.
            if (body || !heading) index.push({title, section, heading, url: route + (anchor ? '#' + encodeURIComponent(anchor) : ''), body});
            parts = [];
          }
          article.children().each((_, node) => {
            const element = $(node);
            if (element.is('h1')) return;
            if (element.is('h2[id], h3[id]')) {
              flush();
              heading = clean(element.text());
              anchor = element.attr('id');
            } else {
              // Insert spaces at block boundaries, preserving words in inline code.
              const clone = element.clone();
              clone.find('p, li, td, th, pre, br, div, figcaption').each((_, block) => $(block).append(' '));
              const text = clean(clone.text());
              if (text) parts.push(text);
            }
          });
          flush();
          pages++;
        }
      }
      if (!pages || !index.length) throw new Error('Busca local: nenhum documento indexado.');
      await writeFile(path.join(outDir, 'search-index.json'), JSON.stringify(index), 'utf8');
      console.log(`Busca local: ${pages} páginas, ${index.length} seções indexadas.`);
    },
  };
};
