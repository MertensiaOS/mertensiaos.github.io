import { mkdir, readdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';
import { visit } from 'unist-util-visit';
import { landscape } from './landscape.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const os = path.resolve(root, process.env.MERTENSIA_OS_PATH ?? '../MertensiaOS');
const docs = path.join(os, 'docs');
const output = path.join(root, 'content/docs');
const assets = path.join(root, 'public/project');
const github = 'https://github.com/MertensiaOS/MertensiaOS/blob/main';
const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkStringify);
const sections = [
  ['Get started', 'index', 'installation', 'desktop'],
  ['Use your desktop', 'accounts', 'updates'],
  ['Get help', 'recovery'],
  ['Contributor reference', 'building', 'testing', 'architecture', 'releases',
    'update-reference', 'boot-health', 'brave', 'plymouth'],
  ['Source and notices', 'release-sources', 'brave-sources'],
];

const branding = [
  'assets/soft-bloom-purple.svg',
  'assets/soft-bloom-tint.svg',
  'wallpapers/quiet-bloom-dark.svg',
  'fonts/Figtree-Variable.ttf',
  'fonts/OFL.txt',
];

const files = await readdir(docs).catch((error) => {
  throw new Error(`Cannot read OS docs at ${docs}. Check MERTENSIA_OS_PATH or clone the OS beside this repository.`, { cause: error });
});
const slugs = new Map(files.filter((file) => file.endsWith('.md')).sort().map((file) => [
  `docs/${file}`,
  file === 'README.md' ? 'index' : path.basename(file, '.md'),
]));

if (!slugs.has('docs/README.md')) {
  throw new Error(`Expected a documentation index at ${path.join(docs, 'README.md')}`);
}

function rewriteLink(url, file) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/|#|\?)/i.test(url)) return url;

  const suffixIndex = url.search(/[?#]/);
  const target = suffixIndex === -1 ? url : url.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? '' : url.slice(suffixIndex);
  const relative = path.posix.normalize(path.posix.join(path.posix.dirname(file), decodeURI(target)));
  const slug = slugs.get(relative);
  if (slug) return (slug === 'index' ? '/docs/' : `/docs/${encodeURIComponent(slug)}/`) + suffix;

  return `${github}/${relative.split('/').map(encodeURIComponent).join('/')}${suffix}`;
}

// Prepare only generated folders so deleted upstream pages disappear on rebuild.
await rm(output, { recursive: true, force: true });
await Promise.all([mkdir(output, { recursive: true }), mkdir(assets, { recursive: true })]);

let discord;
let requirements;
for (const [file, slug] of slugs) {
  const tree = markdown.parse(await readFile(path.join(os, file), 'utf8'));
  const [heading] = tree.children;
  if (heading?.type !== 'heading' || heading.depth !== 1) {
    throw new Error(`Expected ${file} to begin with a level-one heading`);
  }

  const title = markdown.stringify(heading).replace(/^# /, '').trim();
  tree.children.shift();
  if (slug === 'installation') {
    const table = tree.children.find((node) => node.type === 'table' &&
      node.children[0].children[0].children[0]?.value === 'Component');
    requirements = table?.children.slice(1).map((row) => row.children.map((cell) => {
      const parts = [];
      visit(cell, ['text', 'inlineCode'], (node) => parts.push(node.value));
      return parts.join('');
    }));
  }
  visit(tree, ['link', 'definition'], (node) => {
    if (slug === 'index' && node.url.startsWith('https://discord.gg/')) {
      discord = node.url;
    }
    node.url = rewriteLink(node.url, file);
  });
  await writeFile(
    path.join(output, `${slug}.md`),
    `---\ntitle: ${JSON.stringify(title)}\n---\n\n${markdown.stringify(tree)}`,
  );
}

const components = ['Processor', 'Firmware', 'Security module', 'Memory', 'Target disk'];
if (!components.every((name) => requirements?.some(([label]) => label === name)) ||
    requirements.some((row) => row.length !== 2 || row.some((cell) => !cell))) {
  throw new Error('Check the hardware requirements table in docs/installation.md');
}
await writeFile(path.join(root, 'content/project.json'), JSON.stringify({ discord: discord ?? null, requirements }));

const available = new Set(slugs.values());
const pages = sections.flatMap(([label, ...entries]) => {
  for (const entry of entries) {
    if (!available.has(entry)) throw new Error(`Missing guide "${entry}". Review the navigation and homepage links.`);
  }
  return [`---${label}---`, ...entries];
});
await writeFile(path.join(output, 'meta.json'), JSON.stringify({ pages: [...pages, '...'] }, null, 2));
await Promise.all(branding.map((asset) => copyFile(
  path.join(os, 'branding', asset),
  path.join(assets, path.basename(asset)),
)));
await Promise.all([
  copyFile(path.join(root, 'node_modules/@fontsource/newsreader/LICENSE'), path.join(assets, 'Newsreader-OFL.txt')),
  writeFile(path.join(assets, 'dawn.svg'), landscape(false)),
  writeFile(path.join(assets, 'night.svg'), landscape(true)),
]);
