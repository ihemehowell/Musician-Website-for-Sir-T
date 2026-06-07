import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";
import {
  Music,
  Users,
  Globe,
  Play,
  ExternalLink,
  Download,
} from "lucide-react";
import { SEO } from "../components/SEO";
import { JSONLDSchema } from "../components/JSONLDSchema";

export function HomePage() {
  const streamingPlatforms = [
    { name: "Spotify", url: "#" },
    { name: "Apple Music", url: "#" },
    { name: "Audiomack", url: "#" },
    { name: "YouTube", url: "#" },
  ];

  return (
    <>
      <SEO
        title="Home"
        description="Sir Tosin Alao - Nigerian gospel and Afrofusion artist with 40+ years of music ministry experience. Music Pastor at Trinity House Church, Lagos."
        keywords="Sir Tosin Alao, Nigerian gospel, Afrofusion, Highlife, gospel music, Trinity House, Tope Alabi, African gospel"
      />
      <JSONLDSchema />
      <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-brand-bg to-brand-card" />

        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-block mb-4 px-4 py-2 bg-brand-gold/10 border border-brand-gold/30 rounded-full"
              >
                <span className="text-brand-gold text-sm font-medium">
                  Music Ministry Since 1986
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-cream mb-6 leading-tight"
              >
                40 Years of Music.
                <br />
                <span className="text-brand-gold">One Mission.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-xl text-brand-muted mb-8 max-w-lg"
              >
                Afrofusion · Gospel · Highlife · Ministry
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-brand-gold hover:bg-brand-gold-light text-brand-bg font-semibold"
                >
                  <a href="#music">
                    <Play className="mr-2 h-5 w-5" />
                    Listen Now
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-bg"
                >
                  <a href="#contact">Book Sir T</a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-brand-gold/20 rounded-2xl blur-2xl" />
              <div className="relative aspect-[3/4] bg-gradient-to-br from-brand-gold/30 to-brand-card rounded-2xl overflow-hidden border border-brand-gold/30">
                <div className="absolute inset-0 flex items-center justify-center text-brand-gold/50">
                  <Music size={120} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-brand-gold/50 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-brand-gold rounded-full"
            />
          </div>
        </motion.div>
      </section>

      <section className="py-20 bg-brand-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="border-l-4 border-brand-gold pl-8 py-12 bg-brand-bg/50"
            >
              <div className="space-y-6">
                <div>
                  <p className="text-6xl font-bold text-brand-gold mb-2">
                    40+
                  </p>
                  <p className="text-brand-cream text-xl">Years</p>
                </div>
                <div>
                  <p className="text-6xl font-bold text-brand-gold mb-2">3</p>
                  <p className="text-brand-cream text-xl">Continents</p>
                </div>
                <div>
                  <p className="text-6xl font-bold text-brand-gold mb-2">
                    Countless
                  </p>
                  <p className="text-brand-cream text-xl">Lives Changed</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-brand-cream mb-6">
                A Legacy of Worship
              </h2>
              <p className="text-brand-muted text-lg mb-6 leading-relaxed">
                Sir Tosin Alao is a Nigerian gospel and Afrofusion artist with
                over 40 years of music ministry experience. From Ibadan to
                Lagos, from Africa to Europe and America, his mission remains
                the same: to use music as a bridge to worship and transformation.
              </p>
              <Button
                asChild
                variant="outline"
                className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-bg"
              >
                <Link to="/about">Read Full Story</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="music" className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-brand-cream mb-4">
              Latest Release
            </h2>
            <p className="text-brand-muted text-lg">
              Experience the power of worship
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-brand-card border border-brand-gold/30 rounded-2xl p-8 hover:border-brand-gold/60 transition-all group">
              <div className="grid md:grid-cols-[auto_1fr] gap-8 items-center">
                <div className="relative w-64 h-64 mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-brand-gold/20 rounded-xl blur-xl group-hover:bg-brand-gold/30 transition-all" />
                  <div className="relative w-full h-full bg-gradient-to-br from-brand-gold to-brand-gold-light rounded-xl flex items-center justify-center">
                    <Music size={80} className="text-brand-bg/50" />
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-brand-cream mb-2">
                    The Name of Jesus
                  </h3>
                  <p className="text-xl text-brand-gold mb-4">(Oruko Jesu)</p>
                  <p className="text-brand-muted mb-6">
                    Sir T ft. Tope Alabi · 2024 · Gospel
                  </p>

                  <div className="flex flex-wrap gap-3 mb-6">
                    {streamingPlatforms.map((platform) => (
                      <a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-brand-bg hover:bg-brand-gold hover:text-brand-bg text-brand-cream text-sm rounded-lg transition-all flex items-center gap-2"
                      >
                        {platform.name}
                        <ExternalLink size={14} />
                      </a>
                    ))}
                  </div>

                  <Button className="bg-brand-gold hover:bg-brand-gold-light text-brand-bg font-semibold">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-brand-card relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 10px,
                rgba(201, 168, 76, 0.1) 10px,
                rgba(201, 168, 76, 0.1) 20px
              )`,
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="w-12 h-1 bg-brand-gold" />
              <Users className="text-brand-gold" size={32} />
              <div className="w-12 h-1 bg-brand-gold" />
            </div>

            <h2 className="text-4xl font-bold text-brand-gold mb-6">
              Music missionary. Choir builder. Pastor.
            </h2>

            <p className="text-brand-cream text-xl leading-relaxed mb-8">
              Sir Tosin Alao has established and trained choirs across three
              continents, bringing communities together through the power of
              harmonious worship. As the Music Pastor at Trinity House Church,
              Lagos, he continues to mentor the next generation of worship
              leaders and musicians.
            </p>

            <div className="flex justify-center items-center gap-8 text-brand-muted">
              <div className="flex items-center gap-2">
                <Music size={20} className="text-brand-gold" />
                <span>Bass, Piano, Percussion</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-brand-gold" />
              <div className="flex items-center gap-2">
                <Globe size={20} className="text-brand-gold" />
                <span>Africa · Europe · America</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}
