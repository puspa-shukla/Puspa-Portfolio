import type { Link, Root, Text } from "mdast";
import type { Plugin } from "unified";

const mention = /(?:https?:\/\/)?(?:www\.)?nepalidate\.today/gi;

/** Turn plain-text mentions into backlinks while leaving existing links intact. */
const remarkNepalidateLink: Plugin<[], Root> = () => (tree) => {
  const visit = (node: Root | Link | { type: string; children?: unknown[] }) => {
    if (!("children" in node) || !Array.isArray(node.children)) return;

    const children = node.children as Array<
      | Text
      | Link
      | { type: string; children?: unknown[] }
    >;
    const next: typeof children = [];

    for (const child of children) {
      if (child.type === "link") {
        next.push(child);
        continue;
      }

      if (child.type === "text") {
        const text = child as Text;
        let lastIndex = 0;
        mention.lastIndex = 0;
        for (const match of text.value.matchAll(mention)) {
          const index = match.index ?? 0;
          if (index > lastIndex) {
            next.push({ type: "text", value: text.value.slice(lastIndex, index) });
          }
          const link: Link = {
            type: "link",
            url: "https://nepalidate.today",
            children: [{ type: "text", value: match[0] }],
          };
          next.push(link);
          lastIndex = index + match[0].length;
        }
        if (lastIndex > 0) {
          if (lastIndex < text.value.length) {
            next.push({ type: "text", value: text.value.slice(lastIndex) });
          }
          continue;
        }
      }

      next.push(child);
      if ("children" in child) visit(child as { type: string; children?: unknown[] });
    }

    node.children = next;
  };

  visit(tree);
};

export default remarkNepalidateLink;
