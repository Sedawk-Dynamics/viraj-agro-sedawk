import ProductPage from "@/components/ProductPage";
import { pageMetadata } from "@/lib/metadata";
import { driedLeaves as product } from "@/lib/products";

export const metadata = pageMetadata({
  title: product.name,
  description: product.overview,
  path: `/products/${product.slug}`,
  image: product.image,
  imageAlt: product.imageAlt,
});

export default function MoringaDriedLeavesPage() {
  return <ProductPage product={product} />;
}
