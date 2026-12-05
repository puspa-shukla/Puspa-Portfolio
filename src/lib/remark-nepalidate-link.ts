const mention = /(?:https?:\/\/)?(?:www\.)?nepalidate\.today/gi;

type MarkdownNode = {
  type: string;
  value?: string;
  url?: string;
  children?: MarkdownNode[];
};

/** Turn plain-text mentions into backlinks while leaving existing links intact. */
const remarkNepalidateLink = () => (tree: MarkdownNode) => {
  const visit = (node: MarkdownNode) => {
    if (!node.children) return;

    const children = node.children;
    const next: typeof children = [];

    for (const child of children) {
      if (child.type === "link") {
        next.push(child);
        continue;
      }

      if (child.type === "text") {
        const text = child.value ?? "";
        let lastIndex = 0;
        mention.lastIndex = 0;
        for (const match of text.matchAll(mention)) {
          const index = match.index ?? 0;
          if (index > lastIndex) {
            next.push({ type: "text", value: text.slice(lastIndex, index) });
          }
          const link: MarkdownNode = {
            type: "link",
            url: "https://nepalidate.today",
            children: [{ type: "text", value: match[0] }],
          };
          next.push(link);
          lastIndex = index + match[0].length;
        }
        if (lastIndex > 0) {
          if (lastIndex < text.length) {
            next.push({ type: "text", value: text.slice(lastIndex) });
          }
          continue;
        }
      }

      next.push(child);
      visit(child);
    }

    node.children = next;
  };

  visit(tree);
};

export default remarkNepalidateLink;
