import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";

import { ContactDetails } from "./ContactDetails";
import { ContactForm } from "./ContactForm";
import styles from "./ContactSection.module.css";

// The form on the left, the contact details on the right (stacked on phones).
export function ContactSection() {
  return (
    <section className={styles.section}>
      <Container className={styles.grid}>
        <FadeIn delay={700}>
          <ContactForm />
        </FadeIn>
        <FadeIn delay={800}>
          <ContactDetails />
        </FadeIn>
      </Container>
    </section>
  );
}
