import { motion } from "motion/react";
import {
  Download,
  FileText,
  Image as ImageIcon,
  Music,
  ExternalLink,
  Mail,
  Phone,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { SEO } from "../components/SEO";

export function PressPage() {
  const pressQuotes = [
    {
      quote:
        "Sir Tosin Alao brings a unique blend of traditional African rhythms and contemporary gospel that resonates across generations and cultures.",
      publication: "Nigerian Music Journal",
      year: "2023",
    },
    {
      quote:
        "A master musician and worship leader whose ministry has transformed countless lives through the power of music.",
      publication: "Gospel Music Africa",
      year: "2022",
    },
    {
      quote:
        "The Oruko Jesu collaboration with Tope Alabi is a powerful testament to Sir T's continuing relevance in gospel music.",
      publication: "Lagos Entertainment Review",
      year: "2024",
    },
  ];

  const mediaMentions = [
    {
      headline: "Sir Tosin Alao: 40 Years of Faithful Music Ministry",
      publication: "The Guardian Nigeria",
      date: "March 15, 2024",
      url: "#",
    },
    {
      headline: "Afrofusion Gospel Pioneer Releases New Single with Tope Alabi",
      publication: "Premium Times",
      date: "January 8, 2024",
      url: "#",
    },
    {
      headline: "Trinity House Music Pastor Celebrates Four Decades in Ministry",
      publication: "Vanguard",
      date: "November 22, 2023",
      url: "#",
    },
    {
      headline: "The Evolution of Nigerian Gospel Music: A Conversation with Sir T",
      publication: "ThisDay Live",
      date: "September 5, 2023",
      url: "#",
    },
  ];

  const epkContents = [
    "Full Professional Biography",
    "High-Resolution Press Photos (300dpi)",
    "Complete Discography & Streaming Links",
    "Tour History & Ministry Highlights",
    "Booking Information & Rider",
    "Contact Details for Management",
  ];

  const photoCategories = [
    "Performance",
    "Portrait",
    "Studio",
    "Ministry",
    "Behind the Scenes",
    "With Choir",
  ];

  return (
    <>
      <SEO
        title="Press & Media"
        description="Download Sir Tosin Alao's press kit, high-resolution photos, biography, and media resources. Contact for press enquiries and interviews."
        keywords="Sir T press kit, gospel artist press, media resources, Nigerian gospel press, Sir Tosin Alao photos"
      />
      <div className="min-h-screen pt-20 bg-brand-bg">
      <section className="py-12 bg-gradient-to-b from-brand-card to-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-brand-cream mb-4">
              Press & Media
            </h1>
            <p className="text-xl text-brand-muted">
              Resources for journalists, bloggers, and media professionals
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-brand-cream mb-8 flex items-center gap-3">
              <FileText className="text-brand-gold" size={32} />
              Electronic Press Kit
            </h2>

            <div className="bg-brand-card border-2 border-brand-gold rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-brand-cream mb-4">
                    Download Full Press Kit
                  </h3>
                  <p className="text-brand-muted mb-6 text-lg">
                    Complete media package including biography, photos,
                    discography, and booking information.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {epkContents.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 text-brand-cream"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    size="lg"
                    className="bg-brand-gold hover:bg-brand-gold-light text-brand-bg font-semibold"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Press Kit (12.5 MB)
                  </Button>
                </div>

                <div className="hidden md:block">
                  <div className="w-48 h-64 bg-gradient-to-br from-brand-gold/30 to-brand-card rounded-xl flex items-center justify-center border border-brand-gold/30">
                    <FileText size={80} className="text-brand-gold/50" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-brand-cream mb-8">
              Press Quotes
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {pressQuotes.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-card border border-brand-gold/30 rounded-xl p-6 hover:border-brand-gold/60 transition-all"
                >
                  <div className="text-brand-gold text-6xl mb-4 font-serif leading-none">
                    "
                  </div>
                  <p className="text-brand-cream mb-6 leading-relaxed italic">
                    {item.quote}
                  </p>
                  <div className="border-t border-brand-gold/20 pt-4">
                    <p className="text-brand-gold font-semibold">
                      {item.publication}
                    </p>
                    <p className="text-brand-muted text-sm">{item.year}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-brand-cream mb-8">
              Media Mentions
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {mediaMentions.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.url}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-card border border-brand-gold/30 rounded-xl p-6 hover:border-brand-gold/60 transition-all group block"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <Badge
                      variant="outline"
                      className="border-brand-gold/50 text-brand-gold"
                    >
                      {item.publication}
                    </Badge>
                    <ExternalLink
                      size={18}
                      className="text-brand-muted group-hover:text-brand-gold transition-colors flex-shrink-0"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-brand-cream mb-2 group-hover:text-brand-gold transition-colors">
                    {item.headline}
                  </h3>
                  <p className="text-brand-muted text-sm">{item.date}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-brand-cream mb-8 flex items-center gap-3">
              <ImageIcon className="text-brand-gold" size={32} />
              Photo Gallery
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photoCategories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative aspect-[4/3] bg-gradient-to-br from-brand-gold/20 to-brand-card rounded-xl overflow-hidden border border-brand-gold/30 hover:border-brand-gold/60 transition-all group cursor-pointer"
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Music
                      size={48}
                      className="text-brand-gold/30 mb-2 group-hover:text-brand-gold/50 transition-colors"
                    />
                    <p className="text-brand-cream font-medium">{category}</p>
                  </div>
                  <div className="absolute inset-0 bg-brand-bg/0 group-hover:bg-brand-bg/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="bg-brand-gold rounded-full p-3">
                      <Download size={20} className="text-brand-bg" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-brand-cream mb-8">
              Media Contact
            </h2>

            <div className="bg-brand-card border border-brand-gold/30 rounded-xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-brand-cream mb-4">
                    Press Enquiries
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail
                        size={20}
                        className="text-brand-gold mt-1 flex-shrink-0"
                      />
                      <div>
                        <p className="text-brand-muted text-sm mb-1">Email</p>
                        <a
                          href="mailto:press@tosinalao.com"
                          className="text-brand-cream hover:text-brand-gold transition-colors"
                        >
                          press@tosinalao.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone
                        size={20}
                        className="text-brand-gold mt-1 flex-shrink-0"
                      />
                      <div>
                        <p className="text-brand-muted text-sm mb-1">Phone</p>
                        <a
                          href="tel:+2341234567890"
                          className="text-brand-cream hover:text-brand-gold transition-colors"
                        >
                          +234 123 456 7890
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-brand-bg/50 rounded-lg p-6 border-l-4 border-brand-gold">
                  <p className="text-brand-cream leading-relaxed">
                    <span className="font-semibold text-brand-gold">
                      Response Time:
                    </span>{" "}
                    We aim to respond to all media enquiries within 24 hours
                    during business days. For urgent requests, please mark your
                    email as high priority.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}
