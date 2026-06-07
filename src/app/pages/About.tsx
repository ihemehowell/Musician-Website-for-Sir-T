import { motion } from "motion/react";
import { Music, MapPin, GraduationCap, Guitar } from "lucide-react";
import { SEO } from "../components/SEO";

export function AboutPage() {
  const timelineEvents = [
    {
      year: "1986",
      title: "Professional Career Begins",
      description:
        "Started professional music ministry after graduating from Obafemi Awolowo University, Ile-Ife",
    },
    {
      year: "1990s",
      title: "Choir Establishment - Africa",
      description:
        "Founded and trained multiple church choirs across Nigeria and West Africa",
    },
    {
      year: "2000s",
      title: "European Ministry",
      description:
        "Expanded ministry to Europe, establishing worship teams and training choirs in the UK and beyond",
    },
    {
      year: "2010s",
      title: "American Outreach",
      description:
        "Brought Afrofusion gospel to North America, conducting workshops and establishing choirs",
    },
    {
      year: "2015",
      title: "Trinity House Appointment",
      description:
        "Appointed Music Pastor at Trinity House Church, Lagos, leading worship and choir ministry",
    },
    {
      year: "2024",
      title: "Latest Release",
      description:
        'Released "The Name of Jesus (Oruko Jesu)" featuring Tope Alabi',
    },
  ];

  const instruments = [
    {
      icon: Guitar,
      name: "Bass Guitar",
      description:
        "Master of the low end, Sir T's bass playing provides the rhythmic foundation that drives his signature Afrofusion sound.",
    },
    {
      icon: Music,
      name: "Piano",
      description:
        "A classically trained pianist, his keyboard work weaves melodic textures through worship and brings emotional depth to every composition.",
    },
    {
      icon: Music,
      name: "Percussion",
      description:
        "Drawing from traditional African rhythms, his percussion skills infuse authentic cultural elements into contemporary gospel music.",
    },
  ];

  const keyFacts = [
    { label: "Hometown", value: "Ibadan, Oyo State" },
    { label: "University", value: "OAU Ile-Ife" },
    {
      label: "Instruments",
      value: "Bass Guitar, Piano, Percussion",
    },
    {
      label: "Genres",
      value: "Afrofusion, Highlife, Gospel",
    },
  ];

  return (
    <>
      <SEO
        title="About"
        description="Learn about Sir Tosin Alao's 40+ years of music ministry. From OAU Ile-Ife to Trinity House Church, discover the journey of this Afrofusion gospel pioneer."
        keywords="Sir Tosin Alao biography, OAU music, Trinity House music pastor, Nigerian gospel artist"
      />
      <div className="min-h-screen pt-20">
      <section className="relative py-20 bg-gradient-to-b from-brand-bg to-brand-card overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-brand-cream mb-4">
              Sir Tosin Alao
            </h1>
            <p className="text-2xl text-brand-gold">
              Music Pastor · Afrofusion Pioneer · Choir Builder
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-brand-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_350px] gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-3xl font-bold text-brand-cream mb-6 border-l-4 border-brand-gold pl-6">
                  Early Life
                </h2>
                <div className="prose prose-lg prose-invert max-w-none">
                  <p className="text-brand-muted leading-relaxed">
                    Born in Ibadan, Oyo State, Nigeria, Tosin Alao grew up
                    surrounded by the rich musical traditions of Yoruba culture.
                    From a young age, he was captivated by the rhythms of
                    traditional drums and the harmonies of church worship,
                    sparking a passion that would define his life's work.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-brand-cream mb-6 border-l-4 border-brand-gold pl-6">
                  Music Education at OAU Ile-Ife
                </h2>
                <div className="prose prose-lg prose-invert max-w-none">
                  <p className="text-brand-muted leading-relaxed">
                    Sir T pursued formal music education at Obafemi Awolowo
                    University (OAU) in Ile-Ife, where he honed his skills in
                    music theory, composition, and performance. His time at OAU
                    was transformative, blending Western classical training with
                    his African musical heritage to create a unique artistic
                    voice that would later become known as Afrofusion gospel.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-brand-cream mb-6 border-l-4 border-brand-gold pl-6">
                  Professional Career from 1986
                </h2>
                <div className="prose prose-lg prose-invert max-w-none">
                  <p className="text-brand-muted leading-relaxed mb-4">
                    Since 1986, Sir Tosin Alao has been at the forefront of
                    gospel music in Nigeria and beyond. His professional journey
                    has been marked by innovation, collaboration, and an
                    unwavering commitment to excellence in worship music.
                  </p>
                  <p className="text-brand-muted leading-relaxed">
                    His discography spans multiple genres including Afrofusion,
                    Highlife, Afro Ballad (Woro), Reggae, and Jazz, each album
                    showcasing his versatility and deep understanding of musical
                    form. His collaborations with leading gospel artists,
                    including the recent powerful duet with Tope Alabi on "The
                    Name of Jesus (Oruko Jesu)," demonstrate his continued
                    relevance and influence in contemporary gospel music.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-brand-cream mb-6 border-l-4 border-brand-gold pl-6">
                  Ministry Work
                </h2>
                <div className="prose prose-lg prose-invert max-w-none">
                  <p className="text-brand-muted leading-relaxed mb-4">
                    Beyond performance, Sir T's heart beats for ministry and
                    discipleship. He has dedicated decades to establishing and
                    training church choirs across three continents, bringing
                    communities together through the unifying power of worship.
                  </p>
                  <p className="text-brand-muted leading-relaxed">
                    His approach to choir building goes beyond teaching notes
                    and rhythms; he mentors worship leaders in the spiritual
                    dimensions of leading God's people in praise. Churches in
                    Africa, Europe, and America have been transformed by his
                    training programs, which emphasize both musical excellence
                    and heartfelt worship.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-brand-cream mb-6 border-l-4 border-brand-gold pl-6">
                  Trinity House
                </h2>
                <div className="prose prose-lg prose-invert max-w-none">
                  <p className="text-brand-muted leading-relaxed">
                    Currently serving as Music Pastor at Trinity House Church in
                    Lagos, Sir T oversees all aspects of the church's music
                    ministry. Under his leadership, Trinity House has become
                    known for its powerful worship experiences and the
                    excellence of its music teams. He continues to train the
                    next generation of musicians and worship leaders, ensuring
                    that his legacy of musical and spiritual excellence lives on.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:sticky lg:top-24 h-fit space-y-6"
            >
              <div className="bg-brand-bg border border-brand-gold/30 rounded-xl p-6">
                <div className="aspect-[3/4] bg-gradient-to-br from-brand-gold/30 to-brand-card rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                  <Music size={80} className="text-brand-gold/50" />
                </div>

                <h3 className="text-xl font-bold text-brand-cream mb-4">
                  Quick Facts
                </h3>

                <div className="space-y-4">
                  {keyFacts.map((fact, index) => (
                    <div key={index} className="border-l-2 border-brand-gold/50 pl-4">
                      <p className="text-brand-muted text-sm">{fact.label}</p>
                      <p className="text-brand-cream font-medium">
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-brand-cream mb-4">
              Career Timeline
            </h2>
            <p className="text-brand-muted text-lg">
              Four decades of ministry and music
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex gap-8 mb-12 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "text-right" : ""}`}>
                  <div className="inline-block bg-brand-card border border-brand-gold/30 rounded-xl p-6 hover:border-brand-gold/60 transition-all">
                    <p className="text-3xl font-bold text-brand-gold mb-2">
                      {event.year}
                    </p>
                    <h3 className="text-xl font-bold text-brand-cream mb-2">
                      {event.title}
                    </h3>
                    <p className="text-brand-muted">{event.description}</p>
                  </div>
                </div>

                <div className="relative flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-brand-gold border-4 border-brand-bg z-10" />
                  {index < timelineEvents.length - 1 && (
                    <div className="w-0.5 h-full bg-brand-gold/30 absolute top-4" />
                  )}
                </div>

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-brand-cream mb-4">
              Musical Instruments
            </h2>
            <p className="text-brand-muted text-lg">
              Mastery across multiple instruments
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {instruments.map((instrument, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-brand-bg border border-brand-gold/30 rounded-xl p-8 hover:border-brand-gold/60 transition-all group"
              >
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 transition-all">
                  <instrument.icon size={32} className="text-brand-gold" />
                </div>
                <h3 className="text-2xl font-bold text-brand-cream mb-4">
                  {instrument.name}
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  {instrument.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
