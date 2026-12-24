import { Container } from "./Container";
import styles from "./EmptyState.module.css";

type EmptyStateProps = {
  // Already translated.
  text: string;
};

// What a list page says while there is nothing to list yet.
export function EmptyState({ text }: EmptyStateProps) {
  return (
    <Container className={styles.empty}>
      <p className="lead muted">{text}</p>
    </Container>
  );
}
