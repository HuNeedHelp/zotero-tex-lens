(() => {
  "use strict";
  const view = window._currentEditorInstance._editorCore.view;
  const Decoration = view.docView.outerDeco[0]?.constructor;
  const inner = view.docView.innerDeco;
  const DecorationSet = (inner.members?.[0] || inner).constructor;
  if (!Decoration?.inline || !Decoration.widget || !DecorationSet.create ||
      !view.nodeViews.math_inline || !view.nodeViews.math_display) return;
  const formats = [
    { open: "\\(", close: "\\)", block: false },
    { open: "\\[", close: "\\]", block: true },
    { open: "$$", close: "$$", block: true },
    { open: "$", close: "$", block: false }
  ];

  function escaped(text, at) {
    let count = 0;
    while (at > 0 && text[--at] === "\\") count++;
    return count % 2 === 1;
  }

  function scan(text, start, matches) {
    for (let i = 0; i < text.length; i++) {
      if (text[i] !== "\\" && text[i] !== "$") continue;
      const format = formats.find(f => text.startsWith(f.open, i));
      if (!format || escaped(text, i)) continue;
      const { open, close, block } = format;
      const begin = i + open.length;
      if (open === "$" && (/\s/.test(text[begin]) || /\d/.test(text[i - 1]))) continue;
      let end = text.indexOf(close, begin);
      while (end !== -1 && escaped(text, end)) end = text.indexOf(close, end + close.length);
      if (end < 0) {
        i += open.length - 1;
        continue;
      }
      const source = text.slice(begin, end).trim();
      if (open === "$" && (/\s/.test(text[end - 1]) || /\d|\$/.test(text[end + 1]) ||
          /^[\d.,\s]+$/.test(source))) continue;
      i = end + close.length - 1;
      if (!source || source.length > 4096 || /\\(?:gdef|xdef|def|let|newcommand|renewcommand|global|includegraphics|href|html\w+)\b/.test(source)) continue;
      matches.push({ from: start + begin - open.length, to: start + i + 1, source, block });
    }
  }

  function extract(doc) {
    const matches = [];
    doc.descendants((node, pos) => {
      if (node.type.spec.code || node.type.name.startsWith("math_")) return false;
      if (!node.isTextblock) return true;
      // Maintain ProseMirror offsets across emphasis, but never join code, links or atoms.
      let text = "";
      let start = 0;
      node.forEach((child, offset) => {
        if (child.isText && !child.marks.some(m => m.type.spec.code || ["code", "link"].includes(m.type.name))) {
          if (!text) start = pos + 1 + offset;
          text += child.text;
        } else {
          if (text) scan(text, start, matches);
          text = "";
        }
      });
      if (text) scan(text, start, matches);
      return false;
    });
    return matches;
  }

  // Render through the note editor's own math node view off-document. Only its
  // typeset output is used. The stored ProseMirror document stays untouched.
  function typeset(match, state) {
    const type = match.block ? "math_display" : "math_inline";
    const node = state.schema.nodes[type].create(null, state.schema.text(match.source));
    const math = view.nodeViews[type](node, view, () => match.from);
    try {
      const output = math.dom.querySelector(".math-render");
      if (!output?.querySelector(".katex") || output.matches(".parse-error") ||
          output.querySelector(".katex-error") ||
          /\\[A-Za-z]/.test(output.querySelector(".katex-html")?.textContent || "")) return null;
      const span = document.createElement("span");
      span.className = "tex-lens-preview" + (match.block ? " tex-lens-block" : "");
      span.title = match.source;
      span.append(...Array.from(output.childNodes, child => child.cloneNode(true)));
      return span;
    } finally {
      math.destroy();
    }
  }

  const style = document.createElement("style");
  style.textContent = [
    ".primary-editor .tex-lens-source { display:none !important; }",
    ".primary-editor .tex-lens-preview { display:inline-block; max-width:100%; cursor:text; vertical-align:baseline; white-space:normal; border-radius:3px; }",
    ".primary-editor .tex-lens-preview:hover { background:var(--fill-quinary,rgba(100,140,170,.12)); }",
    ".primary-editor .tex-lens-block { display:block; overflow-x:auto; padding-block:.28em; text-align:center; }",
    ".primary-editor .tex-lens-block .katex-display { margin:.25em 0; width:max-content; min-width:100%; }",
    ".primary-editor .tex-lens-preview .katex { white-space:nowrap; }"
  ].join("\n");

  let lastDoc;
  let matches = [];
  let lastActive;
  let decorations;
  let cache = new Map();
  function decorate(state) {
    const changed = state.doc !== lastDoc;
    if (changed) {
      const nextCache = new Map();
      matches = extract(state.doc).filter(match => {
        const key = JSON.stringify([match.block, match.source]);
        if (!nextCache.has(key)) {
          let element = cache.get(key);
          if (element === undefined) {
            try { element = typeset(match, state); }
            catch { element = null; }
          }
          nextCache.set(key, element);
        }
        match.element = nextCache.get(key);
        return match.element;
      });
      cache = nextCache;
      lastDoc = state.doc;
    }
    const { from, to } = state.selection;
    const active = view.hasFocus() && from === to
      ? matches.find(m => from > m.from && from < m.to) : undefined;
    if (!changed && active === lastActive) return decorations;
    lastActive = active;
    const items = [];
    for (const match of matches) {
      if (match === active) continue;
      items.push(Decoration.inline(match.from, match.to, { class: "tex-lens-source" }));
      items.push(Decoration.widget(match.from, (_view, getPos) => {
        const widget = match.element.cloneNode(true);
        widget.addEventListener("mousedown", event => {
          if (event.button !== 0 || !view.editable) return;
          event.preventDefault();
          event.stopPropagation();
          const pos = getPos();
          if (typeof pos !== "number") return;
          view.focus();
          const current = view.state;
          const cursor = current.selection.constructor.near(current.doc.resolve(pos + 1));
          view.dispatch(current.tr.setSelection(cursor).setMeta("addToHistory", false));
        });
        return widget;
      }, { side: -1, marks: [], key: JSON.stringify([match.block, match.source]) }));
    }
    decorations = DecorationSet.create(state.doc, items);
    return decorations;
  }

  const previous = view.props.decorations;
  function combined(state) {
    const own = decorate(state);
    const existing = previous?.(state);
    return existing ? existing.add(state.doc, own.find()) : own;
  }
  let scheduled;
  function refresh() {
    cancelAnimationFrame(scheduled);
    scheduled = requestAnimationFrame(() => {
      if (!view.isDestroyed && !view.composing) view.setProps({});
    });
  }
  function detach() {
    view.dom.removeEventListener("focus", refresh);
    view.dom.removeEventListener("blur", refresh);
    cancelAnimationFrame(scheduled);
    style.remove();
    if (!view.isDestroyed && view.props.decorations === combined) {
      view.setProps({ decorations: previous });
    }
  }
  try {
    document.head.append(style);
    view.setProps({ decorations: combined });
    view.dom.addEventListener("focus", refresh);
    view.dom.addEventListener("blur", refresh);
  } catch (error) {
    detach();
    throw error;
  }
  return detach;
})()
