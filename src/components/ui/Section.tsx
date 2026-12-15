import type { ReactNode } from 'react';
import styles from './Section.module.css';

type SectionProps = {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
  emphasizeLabel?: boolean;
  tabIndex?: -1;
};

function Section({ id, label, title, children, className, emphasizeLabel, tabIndex }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby={titleId}
      tabIndex={tabIndex}
    >
      <div className={styles.heading}>
        <p className={emphasizeLabel ? styles.emphasizedEyebrow : styles.eyebrow}>{label}</p>
        <h2 id={titleId} className={styles.title}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default Section;
