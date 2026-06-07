import { useState } from "react";
import { motion } from "motion/react";
import { Play, Music } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { SEO } from "../components/SEO";

type Category =
  | "All"
  | "Live Performance"
  | "Music Video"
  | "Choir Ministry"
  | "Interview";

interface Video {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  duration: string;
}

export function VideosPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const videos: Video[] = [
    {
      id: 1,
      title: "Live at Trinity House — Sunday Praise",
      category: "Live Performance",
      duration: "45:32",
    },
    {
      id: 2,
      title: "Oruko Jesu — Official Music Video",
      category: "Music Video",
      duration: "5:12",
    },
    {
      id: 3,
      title: "Choir of Nations — Europe Tour",
      category: "Choir Ministry",
      duration: "28:45",
    },
    {
      id: 4,
      title: "Woro Praise — Live Worship Night",
      category: "Live Performance",
      duration: "52:18",
    },
    {
      id: 5,
      title: "Sir T in Concert — Ibadan",
      category: "Live Performance",
      duration: "1:15:30",
    },
    {
      id: 6,
      title: "The Making of Oruko Jesu",
      category: "Interview",
      duration: "18:22",
    },
  ];

  const categories: Category[] = [
    "All",
    "Live Performance",
    "Music Video",
    "Choir Ministry",
    "Interview",
  ];

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter((video) => video.category === activeCategory);

  const featuredVideo = videos[0];

  const getCategoryColor = (category: Exclude<Category, "All">) => {
    const colors = {
      "Live Performance": "bg-brand-gold",
      "Music Video": "bg-blue-600",
      "Choir Ministry": "bg-purple-600",
      Interview: "bg-green-600",
    };
    return colors[category];
  };

  return (
    <>
      <SEO
        title="Videos"
        description="Watch Sir Tosin Alao's music videos, live performances, and worship sessions. Experience powerful ministry moments from Trinity House and concerts worldwide."
        keywords="Sir T videos, gospel videos, worship videos, Trinity House worship, live gospel performances"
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
              Videos
            </h1>
            <p className="text-xl text-brand-muted">
              Experience the power of worship through sight and sound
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
              Featured Video
            </h2>
            <div className="bg-brand-card border border-brand-gold/30 rounded-2xl overflow-hidden hover:border-brand-gold/60 transition-all group">
              <div className="relative aspect-video bg-gradient-to-br from-brand-gold/20 to-brand-card">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-brand-gold hover:bg-brand-gold-light transition-all mx-auto mb-4 flex items-center justify-center cursor-pointer transform group-hover:scale-110">
                      <Play size={32} className="text-brand-bg ml-1" />
                    </div>
                    <Music size={80} className="text-brand-gold/20 mx-auto" />
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-brand-bg/90 text-brand-cream">
                    {featuredVideo.duration}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <Badge
                  className={`${getCategoryColor(
                    featuredVideo.category
                  )} text-white mb-3`}
                >
                  {featuredVideo.category}
                </Badge>
                <h3 className="text-2xl font-bold text-brand-cream mb-2">
                  {featuredVideo.title}
                </h3>
                <p className="text-brand-muted">
                  Watch Sir T lead powerful worship at Trinity House Church,
                  Lagos, in this uplifting Sunday service filled with praise and
                  the presence of God.
                </p>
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
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeCategory === category
                      ? "bg-brand-gold text-brand-bg"
                      : "bg-brand-card text-brand-cream hover:bg-brand-gold/20 border border-brand-gold/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-card border border-brand-gold/30 rounded-xl overflow-hidden hover:border-brand-gold/60 transition-all group cursor-pointer"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-brand-gold/20 to-brand-card">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Music size={60} className="text-brand-gold/20" />
                    </div>
                    <div className="absolute inset-0 bg-brand-bg/0 group-hover:bg-brand-bg/30 transition-all flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-brand-gold hover:bg-brand-gold-light transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100">
                        <Play size={24} className="text-brand-bg ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-brand-bg/90 text-brand-cream text-xs">
                        {video.duration}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <Badge
                      className={`${getCategoryColor(
                        video.category
                      )} text-white text-xs mb-2`}
                    >
                      {video.category}
                    </Badge>
                    <h3 className="text-lg font-bold text-brand-cream group-hover:text-brand-gold transition-colors line-clamp-2">
                      {video.title}
                    </h3>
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
