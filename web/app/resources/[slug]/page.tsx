import { pages } from "@/lib/course";
import { Reader } from "@/components/reader";
import { notFound } from "next/navigation";
const entries = pages.filter((p) => !p.lesson);
export const dynamicParams = false;
export function generateStaticParams() {
  return entries.map((p) => ({ slug: p.id }));
}
type Props = { params: Promise<{ slug: string }> };
async function resolve({ params }: Props) {
  const { slug } = await params;
  return entries.find((p) => p.id === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await resolve(props);
  return { title: (p.lesson ? p.id + " · " : "") + p.title };
}
export default async function Route(props: Props) {
  return <Reader page={await resolve(props)} />;
}
