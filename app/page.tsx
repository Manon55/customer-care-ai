import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Research from "./components/Research";
import Stats from "./components/Stats";
import Trends from "./components/Trends";
import Footer from "./components/Footer";
import type { ContentItem } from "@/app/lib/types";

export const revalidate = 3600; // re-fetch dynamic content every hour

async function getDynamicItems(): Promise<ContentItem[]> {
  try {
    const baseUrl = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3001";
    const res = await fetch(`${baseUrl}/api/content`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const dynamicItems = await getDynamicItems();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Research dynamicItems={dynamicItems} />
        <Stats />
        <Trends dynamicItems={dynamicItems} />
      </main>
      <Footer />
    </>
  );
}
