import { motion } from "motion/react";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Link } from "react-router";
import { SEO } from "../components/SEO";

interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  type: "Concert" | "Church Service" | "Ministry Tour" | "Special Appearance";
  isPast?: boolean;
  recurring?: string;
}

export function EventsPage() {
  const events: Event[] = [
    {
      id: 1,
      name: "Sunday Praise & Worship",
      date: "Every Sunday",
      time: "9:00 AM & 11:00 AM",
      venue: "Trinity House Church",
      city: "Lagos",
      type: "Church Service",
      recurring: "Weekly",
    },
    {
      id: 2,
      name: "Afrofusion Night",
      date: "December 15, 2025",
      time: "7:00 PM",
      venue: "Eko Hotel & Suites",
      city: "Lagos",
      type: "Concert",
    },
    {
      id: 3,
      name: "Gospel Fest Ibadan",
      date: "January 20, 2026",
      time: "5:00 PM",
      venue: "Liberty Stadium",
      city: "Ibadan",
      type: "Concert",
    },
    {
      id: 4,
      name: "Choir of Nations London",
      date: "March 8, 2026",
      time: "6:30 PM",
      venue: "Westminster Central Hall",
      city: "London",
      type: "Ministry Tour",
    },
  ];

  const pastEvents: Event[] = [
    {
      id: 5,
      name: "Heritage Concert 2024",
      date: "October 12, 2024",
      time: "6:00 PM",
      venue: "Muson Centre",
      city: "Lagos",
      type: "Concert",
      isPast: true,
    },
    {
      id: 6,
      name: "Worship Night Abuja",
      date: "August 25, 2024",
      time: "7:00 PM",
      venue: "Transcorp Hilton",
      city: "Abuja",
      type: "Special Appearance",
      isPast: true,
    },
  ];

  const getEventTypeColor = (
    type: Event["type"]
  ): { bg: string; text: string } => {
    const colors = {
      Concert: { bg: "bg-brand-gold", text: "text-brand-bg" },
      "Church Service": { bg: "bg-blue-600", text: "text-white" },
      "Ministry Tour": { bg: "bg-purple-600", text: "text-white" },
      "Special Appearance": { bg: "bg-green-600", text: "text-white" },
    };
    return colors[type];
  };

  return (
    <>
      <SEO
        title="Events & Concerts"
        description="Catch Sir Tosin Alao live at upcoming concerts and church services. Book Sir T for your event, conference, or worship service in Lagos, Nigeria, and worldwide."
        keywords="Sir T events, gospel concerts Lagos, book Sir Tosin Alao, Trinity House events, Nigerian gospel concerts"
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
              Catch Sir T Live
            </h1>
            <p className="text-xl text-brand-muted">
              Join us for worship, ministry, and powerful musical experiences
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
            <h2 className="text-3xl font-bold text-brand-cream mb-8 flex items-center gap-3">
              <Calendar className="text-brand-gold" size={32} />
              Upcoming Events
            </h2>

            <div className="space-y-6">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-card border border-brand-gold/30 rounded-xl p-6 hover:border-brand-gold/60 transition-all group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <Badge
                          className={`${
                            getEventTypeColor(event.type).bg
                          } ${getEventTypeColor(event.type).text}`}
                        >
                          {event.type}
                        </Badge>
                        {event.recurring && (
                          <Badge
                            variant="outline"
                            className="border-brand-gold/50 text-brand-gold"
                          >
                            {event.recurring}
                          </Badge>
                        )}
                      </div>

                      <h3 className="text-2xl font-bold text-brand-cream mb-4 group-hover:text-brand-gold transition-colors">
                        {event.name}
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-brand-muted">
                          <Calendar size={18} className="text-brand-gold" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-brand-muted">
                          <Clock size={18} className="text-brand-gold" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-brand-muted">
                          <MapPin size={18} className="text-brand-gold" />
                          <span>{event.venue}</span>
                        </div>
                        <div className="flex items-center gap-2 text-brand-muted">
                          <Users size={18} className="text-brand-gold" />
                          <span>{event.city}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                      <Button
                        className="bg-brand-gold hover:bg-brand-gold-light text-brand-bg font-semibold whitespace-nowrap"
                        size="lg"
                      >
                        {event.recurring ? "RSVP" : "Get Tickets"}
                      </Button>
                      <Button
                        variant="outline"
                        className="border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-bg whitespace-nowrap"
                        size="lg"
                      >
                        Learn More
                      </Button>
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
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-brand-muted mb-8 flex items-center gap-3">
              <Calendar className="text-brand-muted" size={32} />
              Past Events
            </h2>

            <div className="space-y-4 opacity-60">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-brand-card/50 border border-brand-muted/20 rounded-xl p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <Badge variant="outline" className="border-brand-muted/50 text-brand-muted">
                          Past Event
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-brand-muted/50 text-brand-muted"
                        >
                          {event.type}
                        </Badge>
                      </div>

                      <h3 className="text-xl font-bold text-brand-muted mb-3">
                        {event.name}
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-2 text-brand-muted">
                          <Calendar size={16} />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-brand-muted">
                          <MapPin size={16} />
                          <span>
                            {event.venue}, {event.city}
                          </span>
                        </div>
                      </div>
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
            className="bg-gradient-to-br from-brand-gold to-brand-gold-light rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-bg mb-4">
              Want Sir T at your event?
            </h2>
            <p className="text-brand-bg/80 text-lg mb-6 max-w-2xl mx-auto">
              Book Sir Tosin Alao for your concert, church service, conference,
              or special event. Bring the power of Afrofusion gospel and 40
              years of ministry experience to your audience.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-brand-bg hover:bg-brand-card text-brand-gold font-semibold"
            >
              <Link to="/contact">Send Booking Enquiry</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
    </>
  );
}
