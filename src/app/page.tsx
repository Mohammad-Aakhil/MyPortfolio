import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/hero/Hero";
import McaProjects from "@/components/mca/McaProjects";
import Nav from "@/components/Nav";
import Skills from "@/components/skills/Skills";
import Work from "@/components/Work";
import { SITE_URL, contact, profile } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  jobTitle: profile.currentRole,
  description: profile.tagline,
  email: `mailto:${contact.email}`,
  worksFor: { "@type": "Organization", name: profile.company },
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Akkineni Nageswara Rao College, Gudivada" },
  knowsAbout: ["Python", "FastAPI", "PostgreSQL", "Redis", "AWS", "AWS Bedrock", "LLM applications", "Chrome extensions"],
  sameAs: [contact.linkedin, contact.github],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Work />
        <McaProjects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
