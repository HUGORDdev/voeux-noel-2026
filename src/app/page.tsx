import type { Metadata } from "next";
import { ChristmasCardExperience } from "@/components/ChristmasCardExperience";

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

function extractFriendName(raw?: string | string[]): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return null;
  const cleaned = value.replace(/\s+/g, " ").trim().slice(0, 40);
  return cleaned.length > 0 ? cleaned : null;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const friendName = extractFriendName(params.ami);
  const title = friendName ? `Joyeux Noël, ${friendName}` : "Joyeux Noël";

  return {
    title,
    description: "Tu as un cadeau. Ouvre cette carte pour découvrir tes vœux de Noël.",
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const friendName = extractFriendName(params.ami);

  return <ChristmasCardExperience initialFriendName={friendName} />;
}
