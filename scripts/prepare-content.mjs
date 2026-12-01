import { mkdir, readdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';
import { visit } from 'unist-util-visit';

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
  ['Build notes', 'build-performance', 'chunkah'],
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

for (const [file, slug] of slugs) {
  const tree = markdown.parse(await readFile(path.join(os, file), 'utf8'));
  const [heading] = tree.children;
  if (heading?.type !== 'heading' || heading.depth !== 1) {
    throw new Error(`Expected ${file} to begin with a level-one heading`);
  }

  const title = markdown.stringify(heading).replace(/^# /, '').trim();
  tree.children.shift();
  visit(tree, ['link', 'definition'], (node) => {
    node.url = rewriteLink(node.url, file);
  });
  await writeFile(
    path.join(output, `${slug}.md`),
    `---\ntitle: ${JSON.stringify(title)}\n---\n\n${markdown.stringify(tree)}`,
  );
}

const available = new Set(slugs.values());
const pages = sections.flatMap(([label, ...entries]) => {
  const present = entries.filter((entry) => available.has(entry));
  return present.length > 0 ? [`---${label}---`, ...present] : [];
});
await writeFile(path.join(output, 'meta.json'), JSON.stringify({ pages: [...pages, '...'] }, null, 2));
await Promise.all(branding.map((asset) => copyFile(
  path.join(os, 'branding', asset),
  path.join(assets, path.basename(asset)),
)));
