import { defineHastPlugin } from 'satteri';
import type { HastNode } from 'satteri';

const JPN = 'ぁ-んァ-ヶ一-龠ー';
const WRN = '0-9A-Za-zÀ-žͰ-ϿЀ-ӿ';
const L_PM = '（｟「『［〚｛【〖〈《〔〘〝';
const R_PM = '）｠」』］〛｝】〗〉》〕〙〟。．、，';
const M_PM = '・：；';
const D_PM = '！？‼⁇⁈⁉';
const EM_SP = '　';

const CLASS_JW_AKI = 'aa--jw-aki';
const CLASS_LR_PM_AKI = 'aa--lr-pm-aki';
const CLASS_M_PM_AKI = 'aa--m-pm-aki';
const CLASS_D_PM_AKI = 'aa--d-pm-aki';
const CLASS_L_PM = 'aa--l-pm';
const CLASS_R_PM = 'aa--r-pm';
const CLASS_M_PM = 'aa--m-pm';

const RE_JPN_CHAR = new RegExp(`^[${JPN}]$`);
const RE_WRN_CHAR = new RegExp(`^[${WRN}]$`);
const RE_L_PM_CHAR = new RegExp(`^[${L_PM}]$`);
const RE_R_PM_CHAR = new RegExp(`^[${R_PM}]$`);
const RE_M_PM_CHAR = new RegExp(`^[${M_PM}]$`);

const RE_JW_PAIR = new RegExp(`[${JPN}][${WRN}]|[${WRN}][${JPN}]`);
const RE_LR_PM_PAIR = new RegExp(
  `[^${L_PM}${M_PM}][${L_PM}]|[${R_PM}][^${R_PM}${M_PM}]`,
);
const RE_M_PM_PAIR = new RegExp(`[^${M_PM}][${M_PM}]|[${M_PM}][^${M_PM}]`);
const RE_D_PM_SPACE = new RegExp(`[${D_PM}]${EM_SP}`);
const RE_L_PM_SINGLE = new RegExp(`[${L_PM}]`);
const RE_R_PM_SINGLE = new RegExp(`[${R_PM}]`);
const RE_M_PM_SINGLE = new RegExp(`[${M_PM}]`);

const SKIP_TEXT_TAGS = new Set(['code', 'code-inline', 'pre']);
const BOUNDARY_TAGS = new Set([
  'p',
  'sup',
  'sub',
  'ul',
  'ol',
  'li',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
]);

type CharKind = 'jpn' | 'wrn' | 'lpm' | 'rpm' | 'mpm' | 'oth';
type EdgeKinds = { first?: CharKind; last?: CharKind };

interface ParentNode {
  children?: HastNode[];
  tagName?: string;
}

function classifyChar(char: string): CharKind {
  if (RE_JPN_CHAR.test(char)) return 'jpn';
  if (RE_WRN_CHAR.test(char)) return 'wrn';
  if (RE_L_PM_CHAR.test(char)) return 'lpm';
  if (RE_R_PM_CHAR.test(char)) return 'rpm';
  if (RE_M_PM_CHAR.test(char)) return 'mpm';
  return 'oth';
}

function getAkiBetweenKinds(left: CharKind, right: CharKind): string | null {
  if (
    (left === 'wrn' && right === 'jpn') ||
    (left === 'jpn' && right === 'wrn')
  ) {
    return CLASS_JW_AKI;
  }
  if (
    (left !== 'lpm' && left !== 'mpm' && right === 'lpm') ||
    (left === 'rpm' && right !== 'rpm' && right !== 'mpm')
  ) {
    return CLASS_LR_PM_AKI;
  }
  if (
    (left !== 'mpm' && right === 'mpm') ||
    (left === 'mpm' && right !== 'mpm')
  ) {
    return CLASS_M_PM_AKI;
  }
  return null;
}

function makeTextNode(value: string): { type: 'text'; value: string } {
  return { type: 'text', value };
}

function makeSpanNode(className: string, value?: string): HastNode {
  return {
    type: 'element',
    tagName: 'span',
    properties: { className: [className] },
    children: value !== undefined ? [makeTextNode(value)] : [],
  };
}

function getTextEdgeKinds(node: HastNode): EdgeKinds {
  if (node.type === 'text') {
    if (node.value.length === 0) return {};
    return {
      first: classifyChar(node.value.slice(0, 1)),
      last: classifyChar(node.value.slice(-1)),
    };
  }
  const container = node as ParentNode;
  if (!Array.isArray(container.children) || container.children.length === 0) {
    return {};
  }
  let first: CharKind | undefined;
  let last: CharKind | undefined;
  for (const child of container.children) {
    const edge = getTextEdgeKinds(child);
    if (first === undefined && edge.first !== undefined) first = edge.first;
    if (edge.last !== undefined) last = edge.last;
  }
  return { first, last };
}

/**
 * Single bottom-up pass that computes first/last character kinds across
 * inline element boundaries and inserts spacing spans between adjacent siblings.
 */
function insertBoundaryAki(node: HastNode): EdgeKinds {
  if (node.type === 'text') {
    if (node.value.length === 0) return {};
    return {
      first: classifyChar(node.value.slice(0, 1)),
      last: classifyChar(node.value.slice(-1)),
    };
  }

  if (node.type === 'element' && SKIP_TEXT_TAGS.has(node.tagName)) {
    return node.tagName === 'pre' ? {} : getTextEdgeKinds(node);
  }

  const container = node as ParentNode;
  if (!Array.isArray(container.children) || container.children.length === 0) {
    return {};
  }

  const childEdges = container.children.map((child) =>
    insertBoundaryAki(child),
  );
  const nextChildren: HastNode[] = [];

  for (let i = 0; i < container.children.length; i++) {
    nextChildren.push(container.children[i]);
    if (i + 1 < container.children.length) {
      const left = childEdges[i].last;
      const right = childEdges[i + 1].first;
      if (left && right) {
        const akiClass = getAkiBetweenKinds(left, right);
        if (akiClass) {
          nextChildren.push(makeSpanNode(akiClass));
        }
      }
    }
  }

  container.children = nextChildren;

  if (container.tagName && BOUNDARY_TAGS.has(container.tagName)) {
    return {};
  }

  return {
    first: childEdges[0]?.first,
    last: childEdges[childEdges.length - 1]?.last,
  };
}

function splitInsertAki(
  nodes: HastNode[],
  regexp: RegExp,
  className: string,
): HastNode[] {
  return nodes.flatMap((node) => {
    if (node.type !== 'text') return [node];
    const result: HastNode[] = [];
    let text = node.value;
    while (true) {
      const idx = text.search(regexp);
      if (idx < 0) {
        if (text.length > 0) result.push(makeTextNode(text));
        break;
      }
      result.push(makeTextNode(text.slice(0, idx + 1)));
      result.push(makeSpanNode(className));
      text = text.slice(idx + 1);
    }
    return result;
  });
}

function splitReplaceDpAki(nodes: HastNode[]): HastNode[] {
  return nodes.flatMap((node) => {
    if (node.type !== 'text') return [node];
    const result: HastNode[] = [];
    let text = node.value;
    while (true) {
      const idx = text.search(RE_D_PM_SPACE);
      if (idx < 0) {
        if (text.length > 0) result.push(makeTextNode(text));
        break;
      }
      result.push(makeTextNode(text.slice(0, idx + 1)));
      result.push(makeSpanNode(CLASS_D_PM_AKI));
      text = text.slice(idx + 2);
    }
    return result;
  });
}

function splitWrapPm(
  nodes: HastNode[],
  regexp: RegExp,
  className: string,
): HastNode[] {
  return nodes.flatMap((node) => {
    if (node.type !== 'text') return [node];
    const result: HastNode[] = [];
    let text = node.value;
    while (true) {
      const idx = text.search(regexp);
      if (idx < 0) {
        if (text.length > 0) result.push(makeTextNode(text));
        break;
      }
      if (idx > 0) result.push(makeTextNode(text.slice(0, idx)));
      result.push(makeSpanNode(className, text.charAt(idx)));
      text = text.slice(idx + 1);
    }
    return result;
  });
}

function transformTextNodes(node: HastNode): HastNode[] {
  if (node.type === 'element' && SKIP_TEXT_TAGS.has(node.tagName)) {
    return [node];
  }

  const container = node as ParentNode;
  if (Array.isArray(container.children)) {
    container.children = container.children.flatMap((child) =>
      transformTextNodes(child),
    );
  }

  if (node.type !== 'text') {
    return [node];
  }

  let nodes: HastNode[] = [node];
  nodes = splitInsertAki(nodes, RE_JW_PAIR, CLASS_JW_AKI);
  nodes = splitInsertAki(nodes, RE_LR_PM_PAIR, CLASS_LR_PM_AKI);
  nodes = splitInsertAki(nodes, RE_M_PM_PAIR, CLASS_M_PM_AKI);
  nodes = splitReplaceDpAki(nodes);
  nodes = splitWrapPm(nodes, RE_L_PM_SINGLE, CLASS_L_PM);
  nodes = splitWrapPm(nodes, RE_R_PM_SINGLE, CLASS_R_PM);
  nodes = splitWrapPm(nodes, RE_M_PM_SINGLE, CLASS_M_PM);
  return nodes;
}

export const adjustAkiPlugin = defineHastPlugin({
  name: 'adjust-aki',
  before(root, ctx) {
    const cloned = structuredClone(root);
    insertBoundaryAki(cloned);
    transformTextNodes(cloned);
    ctx.replaceNode(root, cloned);
  },
});
