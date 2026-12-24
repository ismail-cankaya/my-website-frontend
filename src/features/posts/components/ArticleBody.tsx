import { Container } from "@/components/ui/Container";
import { ContentVisual } from "@/components/ui/ContentVisual";

import type { BlockNode, ListItemNode, ParagraphNode, PostBody } from "../types";
import styles from "./ArticleBody.module.css";
import { RichText } from "./RichText";

function Paragraphs({ nodes }: { nodes: ParagraphNode[] }) {
  return nodes.map((node, index) => (
    <p key={index}>
      <RichText nodes={node.content} />
    </p>
  ));
}

function ListItems({ nodes }: { nodes: ListItemNode[] }) {
  return nodes.map((node, index) => (
    <li key={index}>
      <Paragraphs nodes={node.content} />
    </li>
  ));
}

// One block of the body. The switch covers every block type; if a new type is
// added to BlockNode and forgotten here, TypeScript reports it.
function Block({ node }: { node: BlockNode }) {
  switch (node.type) {
    case "paragraph":
      return (
        <p>
          <RichText nodes={node.content} />
        </p>
      );
    case "heading": {
      const Heading = node.attrs.level === 2 ? "h2" : "h3";
      return (
        <Heading>
          <RichText nodes={node.content} />
        </Heading>
      );
    }
    case "blockquote":
      return (
        <blockquote>
          <Paragraphs nodes={node.content} />
        </blockquote>
      );
    case "codeBlock":
      // A navy panel on the sand page; code is shown as plain text, never as HTML.
      return (
        <pre className={`panel-navy ${styles.codeBlock}`} data-language={node.attrs?.language}>
          <code>{(node.content ?? []).map((text) => text.text).join("")}</code>
        </pre>
      );
    case "bulletList":
      return (
        <ul>
          <ListItems nodes={node.content} />
        </ul>
      );
    case "orderedList":
      return (
        <ol>
          <ListItems nodes={node.content} />
        </ol>
      );
    case "callout":
      return (
        <div role="note" className={styles.callout}>
          <Paragraphs nodes={node.content} />
        </div>
      );
    case "figure":
      return (
        <figure className={styles.figure}>
          <ContentVisual
            image={node.attrs.image}
            alt={node.attrs.alt}
            drawing={node.attrs.visual}
          />
          <figcaption>{node.attrs.caption}</figcaption>
        </figure>
      );
  }
}

type ArticleBodyProps = {
  body: PostBody;
};

// Draws a post body (Tiptap JSON) with our own components: no HTML string is ever
// injected into the page. Lines stay under ~68 characters for comfortable reading.
export function ArticleBody({ body }: ArticleBodyProps) {
  return (
    <Container width="narrow" className={styles.body}>
      {body.content.map((node, index) => (
        <Block key={index} node={node} />
      ))}
    </Container>
  );
}
