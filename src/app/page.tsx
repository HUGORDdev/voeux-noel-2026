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
  return "https://noel.hugord.tech";
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const friendName = extractFriendName(params.ami);

  // Sans ?ami= : "Joyeux Noël à tous" par défaut pour le partage du lien racine
  const pageTitle = friendName ? `Joyeux Noël, ${friendName}` : "Joyeux Noël à tous";
  const shareTitle = friendName
    ? `${friendName}, tu as reçu un cadeau de Noël`
    : "Joyeux Noël à tous";
  const description = friendName
    ? "Ouvre cette carte pour découvrir une surprise et mes vœux de Noël."
    : "Une petite surprise vous attend. Touchez ce lien pour ouvrir la carte et découvrir vos vœux de Noël.";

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
      url: friendName ? `/?ami=${encodeURIComponent(friendName)}` : "/",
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