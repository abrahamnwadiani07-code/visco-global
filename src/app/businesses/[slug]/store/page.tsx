import { businesses } from "@/lib/data";
import StoreContent from "./StoreContent";

export function generateStaticParams() {
  return businesses
    .filter((b) => b.hasStore)
    .map((b) => ({ slug: b.slug }));
}

export default async function StorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StoreContent slug={slug} />;
}
