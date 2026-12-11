import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ResumeJsonLd } from "@/components/JsonLd";
import { ResumePageView } from "@/components/Resume/ResumePageView";
import { profile, resume } from "@/lib/portfolio";
import { OG_IMAGE_URL, defaultOgImage, toCanonicalUrl } from "@/lib/seo";

const title = "Currículo / CV — Desenvolvedor Front-end & Full-Stack";
const description =
  "Currículo de Adilson Adriano (PT-BR / EN, pronto para ATS e impressão PDF A4): React, Next.js, TypeScript, React Native, Node.js, Design System Aura UI, Toolspace (+400 ferramentas) e Web 3D.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/curriculo/" },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: toCanonicalUrl("/curriculo"),
    title: `${title} | ${profile.name}`,
    description: resume.summaryPt,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${profile.name}`,
    description,
    images: [OG_IMAGE_URL],
  },
};

export default function CurriculoPage() {
  return (
    <div className="section-shell hub-shell print-resume-page">
      <ResumeJsonLd />
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Currículo", path: "/curriculo" },
        ]}
      />
      <ResumePageView />
    </div>
  );
}
