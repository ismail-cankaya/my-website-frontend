import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";

import { getParagraphs } from "../profileView";
import styles from "./Bio.module.css";

type BioProps = {
  text: string;
};

// The longer introduction, one paragraph after another. Nothing without a text.
export function Bio({ text }: BioProps) {
  const paragraphs = getParagraphs(text);

  if (paragraphs.length === 0) return null;

  return (
    <section className={styles.section}>
      <Container width="narrow" className={styles.bio}>
        {paragraphs.map((paragraph, index) => (
          <Reveal key={index}>
            <p className="lead">{paragraph}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
