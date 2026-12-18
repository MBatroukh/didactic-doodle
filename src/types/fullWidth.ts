export type FullWidthVariant = "sectionHeader" | "promoBanner";

export interface FullWidthComponentConfig {
  /** Unique, stable id (used as the React key). */
  id: string;
  /** Which stylesheet to use. */
  variant: FullWidthVariant;
  /**
   * Number of complete product rows above this component; other banners don't count.
   * 0 = top of the list. With 5 columns, `afterRows: 2` renders after 10 products;
   * with 1 column, after 2.
   */
  afterRows: number;
  title: string;
  secondaryText?: string;
  /** Small print, e.g. terms and conditions. */
  tertiaryText?: string;
  /** Makes the whole component a link. */
  href?: string;
  /** Button-style label shown when `href` is set, e.g. "Join the club". */
  ctaLabel?: string;
  /** Set to false to hide without deleting. Defaults to true. */
  enabled?: boolean;
  /**
   * If the (filtered) list has fewer rows than `afterRows`, render at the end of
   * the list once everything has loaded, instead of hiding. Defaults to false.
   */
  showAtEndIfUnreached?: boolean;
}
