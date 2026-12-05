// Split only text nodes so nested emphasis and whitespace keep their original order.
export class TextSplitter {
  chars: Element[] = [];
  words: Element[] = [];
  lines: Element[] = [];
  elements: Element[];
  private originals = new Map<Element, Node[]>();

  constructor(
    target: string | Element | NodeListOf<Element> | Element[],
    options?: { type?: string; linesClass?: string },
  ) {
    this.elements =
      typeof target === "string"
        ? Array.from(document.querySelectorAll(target))
        : target instanceof NodeList || Array.isArray(target)
          ? Array.from(target)
          : [target];
    const characters = (options?.type ?? "chars,words").includes("chars");
    for (const element of this.elements) {
      this.originals.set(
        element,
        Array.from(element.childNodes).map((node) => node.cloneNode(true)),
      );
      const accessible = document.createElement("span");
      accessible.className = "sr-only";
      accessible.textContent = element.textContent;
      const visual = document.createElement("span");
      visual.setAttribute("aria-hidden", "true");
      while (element.firstChild) visual.appendChild(element.firstChild);
      element.append(accessible, visual);
      const walker = document.createTreeWalker(visual, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);
      for (const node of nodes) {
        const fragment = document.createDocumentFragment();
        for (const token of node.data.match(/\S+|\s+/gu) ?? []) {
          if (/^\s+$/u.test(token)) {
            fragment.append(document.createTextNode(token));
            continue;
          }
          const word = document.createElement("span");
          word.className = "split-word";
          word.style.display = "inline-block";
          if (characters) {
            for (const character of Array.from(token)) {
              const span = document.createElement("span");
              span.className = "split-char";
              span.style.display = "inline-block";
              span.textContent = character;
              word.append(span);
              this.chars.push(span);
            }
          } else word.textContent = token;
          fragment.append(word);
          this.words.push(word);
        }
        node.replaceWith(fragment);
      }
      this.lines.push(visual);
    }
  }

  revert() {
    for (const [element, nodes] of this.originals)
      element.replaceChildren(...nodes);
    this.originals.clear();
    this.chars = [];
    this.words = [];
    this.lines = [];
  }
}
