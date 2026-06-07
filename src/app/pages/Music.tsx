import { useState } from "react";
import { motion } from "motion/react";
import { Music, ExternalLink, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { SEO } from "../components/SEO";

type FilterType = "All" | "Albums" | "Singles" | "Collaborations";

interface Release {
  id: number;
  title: string;
  subtitle?: string;
  year: string;
  type: "Album" | "Single";
  genre: string;
  featured?: string;
  isCollaboration: boolean;
}

export function MusicPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const releases: Release[] = [
    {
      id: 1,
      title: "The Name of Jesus",
      subtitle: "(Oruko Jesu)",
      year: "2024",
      type: "Single",
      genre: "Gospel",
      featured: "ft. Tope Alabi",
      isCollaboration: true,
    },
    {
      id: 2,
      title: "Arise & Shine",
      year: "2022",
      type: "Single",
      genre: "Gospel",
      isCollaboration: false,
    },
    {
      id: 3,
      title: "African Praise",
      year: "2020",
      type: "Album",
      genre: "Afrofusion/Gospel",
      isCollaboration: false,
    },
    {
      id: 4,
      title: "Woro Praise",
      year: "2017",
      type: "Album",
      genre: "Afro Ballad",
      isCollaboration: false,
    },
    {
      id: 5,
      title: "Heritage",
      year: "2013",
      type: "Album",
      genre: "Highlife/Gospel",
      isCollaboration: false,
    },
    {
      id: 6,
      title: "First Love",
      year: "2008",
      type: "Album",
      genre: "Gospel",
      isCollaboration: false,
    },
  ];

  const streamingPlatforms = [
    { name: "Spotify", icon: Music },
    { name: "Apple Music", icon: Music },
    { name: "Audiomack", icon: Music },
    { name: "YouTube", icon: Music },
  ];

  const filteredReleases = releases.filter((release) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Albums") return release.type === "Album";
    if (activeFilter === "Singles") return release.type === "Single";
    if (activeFilter === "Collaborations") return release.isCollaboration;
    return true;
  });

  const filters: FilterType[] = ["All", "Albums", "Singles", "Collaborations"];

  const featuredRelease = releases[0];

  return (
    <>
      <SEO
        title="Music & Discography"
        description="Explore Sir Tosin Alao's complete discography including Oruko Jesu, African Praise, Woro Praise, Heritage, and more. Stream on Spotify, Apple Music, and Audiomack."
        keywords="Sir T music, Oruko Jesu, Tope Alabi collaboration, African Praise, Woro Praise, Nigerian gospel albums"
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
              Discography
            </h1>
            <p className="text-xl text-brand-muted">
              Four decades of worship and Afrofusion excellence
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-brand-cream mb-6">
              Featured Release
            </h2>
            <div className="bg-brand-card border border-brand-gold/30 rounded-2xl p-8 hover:border-brand-gold/60 transition-all group">
              <div className="grid md:grid-cols-[auto_1fr] gap-8 items-center">
                <div className="relative w-full md:w-72 h-72 mx-auto md:mx-0">
                  <div className="absolute inset-0 bg-brand-gold/20 rounded-xl blur-xl group-hover:bg-brand-gold/30 transition-all" />
                  <div className="relative w-full h-full bg-gradient-to-br from-brand-gold to-brand-gold-light rounded-xl flex items-center justify-center">
                    <Music size={100} className="text-brand-bg/50" />
                  </div>
                </div>

                <div>
                  <Badge className="mb-3 bg-brand-gold text-brand-bg">
                    {featuredRelease.type}
                  </Badge>
                  <h3 className="text-4xl font-bold text-brand-cream mb-2">
                    {featuredRelease.title}
                  </h3>
                  {featuredRelease.subtitle && (
                    <p className="text-2xl text-brand-gold mb-4">
                      {featuredRelease.subtitle}
                    </p>
                  )}
                  {featuredRelease.featured && (
                    <p className="text-lg text-brand-muted mb-2">
                      {featuredRelease.featured}
                    </p>
                  )}
                  <p className="text-brand-muted mb-6">
                    {featuredRelease.year} · {featuredRelease.genre}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-6">
                    {streamingPlatforms.map((platform) => (
                      <a
                        key={platform.name}
                        href="#"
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

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-wrap gap-3 mb-8">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeFilter === filter
                      ? "bg-brand-gold text-brand-bg"
                      : "bg-brand-card text-brand-cream hover:bg-brand-gold/20 border border-brand-gold/30"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReleases.map((release, index) => (
                <motion.div
                  key={release.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-card border border-brand-gold/30 rounded-xl overflow-hidden hover:border-brand-gold/60 transition-all group"
                >
                  <div className="relative aspect-square bg-gradient-to-br from-brand-gold/30 to-brand-card overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Music size={80} className="text-brand-gold/30" />
                    </div>
                    <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="transform scale-0 group-hover:scale-100 transition-transform">
                        <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center">
                          <Music size={32} className="text-brand-bg" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <Badge
                        variant="outline"
                        className="border-brand-gold/50 text-brand-gold"
                      >
                        {release.type}
                      </Badge>
                      <span className="text-brand-muted text-sm">
                        {release.year}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-brand-cream mb-1 group-hover:text-brand-gold transition-colors">
                      {release.title}
                    </h3>
                    {release.subtitle && (
                      <p className="text-brand-gold text-sm mb-2">
                        {release.subtitle}
                      </p>
                    )}
                    {release.featured && (
                      <p className="text-brand-muted text-sm mb-2">
                        {release.featured}
                      </p>
                    )}
                    <p className="text-brand-muted text-sm mb-4">
                      {release.genre}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {streamingPlatforms.slice(0, 4).map((platform) => (
                        <a
                          key={platform.name}
                          href="#"
                          className="w-8 h-8 bg-brand-bg hover:bg-brand-gold hover:text-brand-bg text-brand-cream rounded flex items-center justify-center transition-all"
                          title={platform.name}
                        >
                          <platform.icon size={16} />
                        </a>
                      ))}
                    </div>

                    <Button
                      size="sm"
                      className="w-full bg-brand-gold/10 hover:bg-brand-gold text-brand-gold hover:text-brand-bg border border-brand-gold/30"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}
