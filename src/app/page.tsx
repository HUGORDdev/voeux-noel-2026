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

function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const friendName = extractFriendName(params.ami);

  const pageTitle = friendName ? `Joyeux Noël, ${friendName}` : "Joyeux Noël";
  const shareTitle = friendName
    ? `${friendName}, tu as reçu un cadeau de Noël`
    : "Tu as reçu un cadeau de Noël";
  const description =
    "Ouvre cette carte pour découvrir une surprise et mes vœux de Noël.";

  const ogImageUrl = friendName
    ? `/api/og?ami=${encodeURIComponent(friendName)}`
    : "/api/og";

  return {
    metadataBase: new URL(getBaseUrl()),
    title: pageTitle,
    description,
    openGraph: {
      title: shareTitle,
      description,
      type: "website",
      locale: "fr_FR",
      siteName: "Vœux de Noël",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: shareTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const friendName = extractFriendName(params.ami);

  return <ChristmasCardExperience initialFriendName={friendName} />;
}