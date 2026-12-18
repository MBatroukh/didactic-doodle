import { Suspense } from "react";
import { getCatalog } from "@/lib/catalog";
import { ProductListing, ProductListingView } from "@/components/ProductListing";
import styles from "./page.module.css";

export default async function Home() {
  const products = await getCatalog();

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>Products</h1>
      {/*
        The selection lives in the URL, which isn't known at prerender time.
        The static shell shows the unfiltered listing; the URL selection is
        applied as soon as the client renders.
      */}
      <Suspense fallback={<ProductListingView products={products} selectedCategories={[]} />}>
        <ProductListing products={products} />
      </Suspense>
    </main>
  );
}
