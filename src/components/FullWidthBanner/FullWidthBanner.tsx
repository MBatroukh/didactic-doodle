import Link from "next/link";
import type { FullWidthComponentConfig, FullWidthVariant } from "@/types/fullWidth";
import promoBannerStyles from "./PromoBanner.module.css";
import sectionHeaderStyles from "./SectionHeader.module.css";

/** One stylesheet per variant. Each defines: root, body, text, title, secondary, tertiary, cta. */
const VARIANT_STYLES: Record<FullWidthVariant, Record<string, string>> = {
  sectionHeader: sectionHeaderStyles,
  promoBanner: promoBannerStyles,
};

export type FullWidthBannerProps = Pick<
  FullWidthComponentConfig,
  "id" | "variant" | "title" | "secondaryText" | "tertiaryText" | "href" | "ctaLabel"
>;

export function FullWidthBanner({
  id,
  variant,
  title,
  secondaryText,
  tertiaryText,
  href,
  ctaLabel,
}: FullWidthBannerProps) {
  const styles = VARIANT_STYLES[variant];
  const titleId = `full-width-${id}-title`;

  const content = (
    <>
      <div className={styles.text}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {secondaryText && <p className={styles.secondary}>{secondaryText}</p>}
        {tertiaryText && <p className={styles.tertiary}>{tertiaryText}</p>}
      </div>
      {href && ctaLabel && (
        <span className={styles.cta}>
          {ctaLabel}
          <span aria-hidden="true"> →</span>
        </span>
      )}
    </>
  );

  return (
    <section className={styles.root} aria-labelledby={titleId} data-variant={variant}>
      {href ? (
        <Link href={href} className={styles.body}>
          {content}
        </Link>
      ) : (
        <div className={styles.body}>{content}</div>
      )}
    </section>
  );
}
