/**
 * Article hub: turns two optional Markdown conventions into navigation components.
 *
 *   **Antes de empezar** / **Before you start**
 *   - Etiqueta: valor            → <aside class="article-brief"> with a label/value grid
 *
 *   **En este artículo:** / **In this article:**
 *   1. [Título](#ancla): resumen → <nav class="article-toc"> with numbered, fully
 *                                  clickable rows and the section count
 *
 * Both are optional: an article without them renders exactly as before. The TOC
 * entries are also exposed in `file.data.articleToc` for the sticky side rail.
 * Runs after rehype-slug (it needs the heading ids).
 */

/* Minimal hast shapes: the project does not depend on @types/hast. */
type Text = { type: 'text'; value: string };
type Element = { type: 'element'; tagName: string; properties: Record<string, unknown>; children: Node[] };
type Node = Text | Element | { type: string; [k: string]: unknown };
type Root = { type: 'root'; children: Node[] };

export type ArticleTocItem = { id: string; n: number; title: string };

const BRIEF_RE = /^(antes de empezar|before you start)\s*:?$/i;
const TOC_RE = /^(en este art[ií]culo|in this article)\s*:?$/i;

const isEl = (n: Node | undefined, tag?: string): n is Element => !!n && n.type === 'element' && (!tag || (n as Element).tagName === tag);
const isBlank = (n: Node) => n.type === 'text' && !(n as Text).value.trim();
const el = (tagName: string, properties: Record<string, unknown>, children: Node[] = []): Element => ({ type: 'element', tagName, properties, children });
const txt = (value: string): Text => ({ type: 'text', value });

function textOf(n: Node): string {
  if (n.type === 'text') return (n as Text).value;
  if (isEl(n)) return n.children.map(textOf).join('');
  return '';
}

/** A paragraph whose only content is <strong>label</strong>, matching `re`. */
function labelParagraph(n: Node, re: RegExp): string | null {
  if (!isEl(n, 'p')) return null;
  const kids = n.children.filter((c) => !isBlank(c));
  if (kids.length !== 1 || !isEl(kids[0], 'strong')) return null;
  const label = textOf(kids[0]).trim();
  return re.test(label) ? label.replace(/\s*:$/, '') : null;
}

/** Next sibling that is not whitespace. */
function nextIndex(children: Node[], i: number): number {
  let j = i + 1;
  while (j < children.length && isBlank(children[j])) j++;
  return j;
}

/** "Etiqueta: valor" → [label, value nodes]; no colon → [null, all nodes]. */
function splitLabel(li: Element): [string | null, Node[]] {
  const kids = li.children;
  // Loose lists wrap the content in <p>: unwrap one level.
  const flat = kids.length === 1 && isEl(kids[0], 'p') ? (kids[0] as Element).children : kids;
  const first = flat[0];
  if (first?.type === 'text') {
    const v = (first as Text).value;
    const i = v.indexOf(':');
    if (i > 0 && i < 60) {
      const rest0 = v.slice(i + 1).replace(/^\s+/, '');
      // In its own cell the value starts a sentence: capitalize it.
      const rest = rest0.charAt(0).toLocaleUpperCase() + rest0.slice(1);
      return [v.slice(0, i).trim(), [...(rest ? [txt(rest)] : []), ...flat.slice(1)]];
    }
  }
  return [null, flat];
}

function buildBrief(label: string, ul: Element, uid: string): Element {
  const rows: Node[] = [];
  for (const li of ul.children.filter((c): c is Element => isEl(c, 'li'))) {
    const [k, v] = splitLabel(li);
    rows.push(el('div', { className: ['article-brief__row'] }, [...(k ? [el('dt', {}, [txt(k)])] : []), el('dd', k ? {} : { className: ['article-brief__full'] }, v)]));
  }
  return el('aside', { className: ['article-brief'], ariaLabelledBy: uid }, [
    el('p', { className: ['article-brief__label'], id: uid }, [txt(label)]),
    el('dl', { className: ['article-brief__grid'] }, rows),
  ]);
}

function buildToc(label: string, ol: Element, es: boolean, toc: ArticleTocItem[]): Element {
  const items: Node[] = [];
  let n = 0;
  for (const li of ol.children.filter((c): c is Element => isEl(c, 'li'))) {
    n++;
    const flat = li.children.length === 1 && isEl(li.children[0], 'p') ? (li.children[0] as Element).children : li.children;
    const a = flat.find((c): c is Element => isEl(c, 'a'));
    const href = typeof a?.properties.href === 'string' ? a.properties.href : '';
    if (!a || !href.startsWith('#')) {
      // Not a link to a section: keep the item as written.
      items.push(li);
      continue;
    }
    let id = href.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      /* keep as is */
    }
    const title = textOf(a).trim();
    // The summary is what follows the link, without the leading ": ".
    const after = flat.slice(flat.indexOf(a) + 1);
    // In its own row the summary starts a sentence: capitalize its first letter.
    if (after[0]?.type === 'text') {
      const v = (after[0] as Text).value.replace(/^\s*[:—–-]\s*/, '');
      after[0] = txt(v.charAt(0).toLocaleUpperCase() + v.slice(1));
    }
    const desc = after.filter((c) => !(c.type === 'text' && !(c as Text).value));
    toc.push({ id, n, title });
    items.push(
      el('li', {}, [
        el('a', { className: ['article-toc__link'], href }, [
          el('span', { className: ['article-toc__num'], ariaHidden: 'true' }, [txt(String(n).padStart(2, '0'))]),
          el('span', { className: ['article-toc__body'] }, [
            el('span', { className: ['article-toc__title'] }, [txt(title)]),
            ...(desc.length ? [el('span', { className: ['article-toc__desc'] }, desc)] : []),
          ]),
        ]),
      ]),
    );
  }
  const meta = `${n} ${es ? (n === 1 ? 'sección' : 'secciones') : n === 1 ? 'section' : 'sections'}`;
  return el('nav', { className: ['article-toc'], id: 'indice', ariaLabelledBy: 'indice-titulo' }, [
    el('div', { className: ['article-toc__head'] }, [
      el('p', { className: ['article-toc__label'], id: 'indice-titulo' }, [txt(label)]),
      el('span', { className: ['article-toc__meta'] }, [txt(meta)]),
    ]),
    el('ol', { className: ['article-toc__list'] }, items),
  ]);
}

export default function rehypeArticleHub() {
  return (tree: Root, file: { data: Record<string, unknown> }) => {
    const toc: ArticleTocItem[] = [];
    const kids = tree.children;
    for (let i = 0; i < kids.length; i++) {
      const brief = labelParagraph(kids[i], BRIEF_RE);
      const tocLabel = brief ? null : labelParagraph(kids[i], TOC_RE);
      if (!brief && !tocLabel) continue;
      const j = nextIndex(kids, i);
      const list = kids[j];
      if (brief && isEl(list, 'ul')) {
        kids.splice(i, j - i + 1, buildBrief(brief, list, 'antes-de-empezar-titulo'));
      } else if (tocLabel && isEl(list, 'ol')) {
        kids.splice(i, j - i + 1, buildToc(tocLabel, list, /art[ií]culo/i.test(tocLabel), toc));
      }
    }
    file.data.articleToc = toc;
  };
}
