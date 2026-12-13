import { pages } from "@/lib/course";
import { Reader } from "@/components/reader";
import { notFound } from "next/navigation";
const entries = pages.filter((p) => p.lesson);
export const dynamicParams = false;
export function generateStaticParams() {
  return entries.map((p) => ({ id: p.id }));
}
type Props = { params: Promise<{ id: string }> };
async function resolve({ params }: Props) {
  const { id } = await params;
  return entries.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await resolve(props);
  return { title: (p.lesson ? p.id + " · " : "") + p.title };
}
export default async function Route(props: Props) {
  return <Reader page={await resolve(props)} />;
}
