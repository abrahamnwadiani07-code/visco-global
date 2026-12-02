import { businesses } from "@/lib/data";
import BusinessContent from "./BusinessContent";

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BusinessContent slug={slug} />;
}
