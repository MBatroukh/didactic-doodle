import Image from "next/image";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import { StarRating } from "@/components/StarRating";
import { buildImageSizes } from "@/config/grid";
import styles from "./ProductCard.module.css";

/** Generated from the grid breakpoints so the browser picks a sensible image size. */
const DEFAULT_IMAGE_SIZES = buildImageSizes();

export interface ProductCardProps {
  product: Pick<Product, "id" | "title" | "price" | "image" | "rating">;
  /** Set for cards visible on first paint (e.g. the first row) to load the image eagerly. */
  priority?: boolean;
  /** Override the `sizes` attribute if the card is used outside the main grid. */
  imageSizes?: string;
}

export function ProductCard({
  product,
  priority = false,
  imageSizes = DEFAULT_IMAGE_SIZES,
}: ProductCardProps) {
  const { id, title, price, image, rating } = product;
  const titleId = `product-${id}-title`;

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.media}>
        <Image
          src={image}
          alt={title}
          fill
          sizes={imageSizes}
          preload={priority}
          className={styles.image}
        />
      </div>

      <div className={styles.body}>
        <h3 id={titleId} className={styles.title} title={title}>
          {title}
        </h3>
        <StarRating rate={rating.rate} count={rating.count} />
        <p className={styles.price}>{formatPrice(price)}</p>
      </div>

      {/* Cart is out of scope: the button is presentational only. */}
      <button type="button" className={styles.addToCart} aria-label={`Add ${title} to cart`}>
        Add to cart
      </button>
    </article>
  );
}
