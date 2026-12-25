import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { YouTubeShort } from "./components/YouTubeShort";
import { getPublishedPosts } from "@/lib/blog";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/paths";
import { videoTestimonials } from "@/content/testimonial-videos";
import { faqs, services } from "@/content/services";
import { absoluteUrl, practice } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Structured data so search engines can show the practice, its location,
// languages and FAQs. "<" is escaped so the JSON can't close the script tag.
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": absoluteUrl("/#sania-asif"),
      name: practice.name,
      jobTitle: practice.jobTitle,
      description: "Clinical psychologist and addiction recovery specialist practising since 2008, offering counselling in Karachi and online worldwide.",
      image: absoluteUrl("/sania-asif-portrait.jpeg"),
      url: absoluteUrl("/"),
      knowsLanguage: practice.languages,
      knowsAbout: services.map(service => service.title),
      worksFor: { "@id": absoluteUrl("/#practice") },
      sameAs: [practice.instagram],
    },
    {
      "@type": ["MedicalBusiness", "ProfessionalService"],
      "@id": absoluteUrl("/#practice"),
      name: `${practice.name} · ${practice.brand}`,
      alternateName: practice.brand,
      url: absoluteUrl("/"),
      image: absoluteUrl("/og.png"),
      telephone: practice.phone,
      address: { "@type": "PostalAddress", addressLocality: practice.city, addressCountry: practice.country },
      areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide"],
      availableLanguage: practice.languages,
      founder: { "@id": absoluteUrl("/#sania-asif") },
      sameAs: [practice.instagram],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Counselling and psychotherapy",
        itemListElement: services.map(service => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.text },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(faq => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
}).replace(/</g, "\\u003c");

const videos = [
  { id: "PAVBdSP2xRw", number: "01", title: "Emotional Abuse" },
  { id: "FXht3EScIIQ", number: "02", title: "Video about Depression" },
  { id: "Nyqhzf3zhxw", number: "03", title: "Why intelligent kids struggle with simple tasks" },
];

export default function Home() {
  const blogPosts = getPublishedPosts();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <SiteHeader current="home" />

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow hero-credentials">
            Psychologist | Addiction Recovery Specialist | 18+ Years of Clinical Experience
          </p>
          <h1>Sania Asif</h1>
          <p className="hero-role">Clinical Psychologist &amp; Counsellor</p>
          <p className="hero-intro">
            With over 18 years of clinical experience, I combine individual
            counselling, family guidance and personalised aftercare to help
            individuals and families deal with issues such as depression,
            anxiety, OCD, addiction, schizophrenia, behavioural concerns,
            parenting and relationship difficulties. I also offer general
            counselling for everyday stress, marriage and family concerns.
          </p>
          <p className="hero-availability">Private &amp; Online Sessions | By Appointment Only</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Let’s find a way forward <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#about">Explore her approach <span aria-hidden="true">&#8595;</span></a>
          </div>
          <div className="session-note">
            <span aria-hidden="true" className="status-dot" />
            Online worldwide <span aria-hidden="true">&middot;</span> In-person in Karachi
          </div>
        </div>

        <div className="hero-portrait">
          <div className="portrait-accent" aria-hidden="true" />
          <figure>
            <Image
              src={asset("/sania-asif-portrait.jpeg")}
              alt="Sania Asif, Clinical Psychologist"
              width={720}
              height={900}
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
            <figcaption>
              <span>Clinical practice</span>
              <strong>Since 2008</strong>
            </figcaption>
          </figure>
        </div>

        <a className="scroll-cue" href="#videos">
          <span>Scroll to watch</span>
          <span className="scroll-cue-line" aria-hidden="true" />
        </a>
      </section>

      <section className="video-section video-section-featured" id="videos">
        <div className="section-heading video-heading">
          <div>
            <p className="eyebrow">Watch &amp; learn</p>
            <h2>Let&apos;s talk about it.</h2>
          </div>
          <p>
            Short, thoughtful guidance from Sania on emotional wellbeing,
            mental health, and the challenges families can face.
          </p>
        </div>

        <div className="video-grid video-grid-featured shorts-grid">
          {videos.map((video) => (
            <YouTubeShort
              id={video.id}
              index={video.number}
              key={video.id}
              label="YouTube Short"
              title={video.title}
            />
          ))}
        </div>
      </section>

      <section className="testimonial-gateway testimonial-home" id="testimonials">
        <div className="testimonial-home-inner">
          <div className="testimonial-home-intro">
            <div className="testimonial-gateway-copy">
              <p className="eyebrow">Shared in confidence</p>
              <h2>Stories of growth and recovery.</h2>
            </div>
          </div>

          <div className="testimonial-subheading testimonial-video-heading">
            <p className="eyebrow">Video stories</p>
            <h3>Listen to their experiences.</h3>
          </div>
          <div className="video-grid testimonial-home-video-grid shorts-grid">
            {videoTestimonials.map((video) => (
              <YouTubeShort
                id={video.id}
                index={video.number}
                key={video.id}
                label="Client story"
                title={video.title}
              />
            ))}
          </div>
        </div>
      </section>

      {blogPosts.length > 0 && <section className="blog-preview" id="blog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the blog</p>
            <h2>Clear guidance for difficult moments.</h2>
          </div>
          <div className="section-side-copy">
            <p>Thoughtful perspectives on recovery, relationships, and caring for your emotional wellbeing.</p>
            <Link className="text-link" href="/blog">View all articles <span aria-hidden="true">&#8599;</span></Link>
          </div>
        </div>

        <div className="blog-grid">
          {blogPosts.slice(0, 3).map((post, index) => (
            <article className="blog-card" key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className="blog-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="blog-category">{post.category}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <span className="blog-read">Read article <i aria-hidden="true">&#8599;</i></span>
              </Link>
            </article>
          ))}
        </div>
      </section>}

      <section className="practice-strip" aria-label="Practice overview">
        <div><strong>18+</strong><span>Years of experience</span></div>
        <div><strong>Worldwide</strong><span>Confidential online care</span></div>
        <div><strong>Karachi</strong><span>In-person sessions</span></div>
        <div><strong>Urdu/English</strong><span>Session languages</span></div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">A warm, thoughtful approach</div>
        <div className="intro-heading">
          <h2>A steadier path forward, built around you.</h2>
        </div>
        <div className="intro-copy">
          <p>
            Reaching out can feel like a big step. Whether you are navigating
            something new or carrying a concern for a long time, our work
            begins with understanding your experience.
          </p>
          <p>
            Together, we can explore what matters to you, build practical ways
            to cope, and move towards change at a pace that feels manageable.
            Your privacy, dignity, and individual needs come first.
          </p>
        </div>
      </section>

      <section className="care-section services-section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How Sania can help</p>
            <h2>Counselling and therapy for life&apos;s big and small struggles.</h2>
          </div>
          <p>
            Specialist care for mental health conditions and addiction, and
            general counselling for everyday, relationship and family issues.
          </p>
        </div>
        <div className="care-grid services-grid">
          {services.map((service, index) => (
            <div className="care-item" key={service.title}>
              <span className="care-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="intro-section diaspora-section" id="online">
        <div className="section-kicker">Online therapy worldwide</div>
        <div className="intro-heading">
          <h2>A counsellor who understands where you come from.</h2>
        </div>
        <div className="intro-copy">
          <p>
            For Pakistanis and South Asians living in the UK, USA, Canada, the
            Gulf, Australia and beyond, it can be hard to find a therapist who
            understands family expectations, culture, faith and the pressure
            of living between two worlds.
          </p>
          <p>
            Sania offers confidential online sessions in Urdu or English, at
            times arranged around your time zone, so you can talk freely
            without having to explain your background first.
          </p>
        </div>
      </section>

      <section className="approach-band">
        <p className="eyebrow">Her approach</p>
        <h2>You don’t have to navigate it all alone.</h2>
        <p className="approach-description">A space to be heard. Support to move forward. Care that meets you where you are.</p>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Frequently asked questions.</h2>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map(faq => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Take the first step</p>
          <h2>Reach out when you feel ready.</h2>
        </div>
        <div className="contact-copy">
          <p>
            For appointments or more information about online and in-person
            sessions, you are welcome to contact Sania directly by phone call
            or WhatsApp.
          </p>
          <a className="contact-number" href="tel:+923002025956">
            +92 300 202 5956
          </a>
          <div className="contact-actions">
            <a className="button button-light" href="tel:+923002025956">Call Sania</a>
            <a className="button button-outline" href="https://wa.me/923002025956" target="_blank" rel="noreferrer">WhatsApp Sania</a>
          </div>
          <a className="instagram-contact" href="https://www.instagram.com/opentalkcounselling/" target="_blank" rel="noreferrer"><span>Stay connected on Instagram</span><strong>@opentalkcounselling ↗</strong></a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
