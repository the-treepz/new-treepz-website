import type { Metadata } from "next";
import DemoPage from "./DemoPage";

export const instant = false;

export const metadata: Metadata = {
  title: "Book a demo",
  description:
    "Book a 30-minute Treepz demo for your park, campus, school, company, ride share or interstate operation.",
};

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  return <DemoPage initialProduct={product} />;
}