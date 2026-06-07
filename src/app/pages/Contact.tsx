import { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  MessageSquare,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { SEO } from "../components/SEO";

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    enquiryType: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry type";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted:", formData);
      alert("Thank you for your message! We'll get back to you soon.");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        enquiryType: "",
        message: "",
      });
    }
  };

  const handleChange = (
    field: string,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const socialLinks = [
    {
      icon: Instagram,
      label: "Instagram",
      url: "https://instagram.com",
      username: "@sirtosinalao",
    },
    {
      icon: Facebook,
      label: "Facebook",
      url: "https://facebook.com",
      username: "/SirTosinAlao",
    },
    {
      icon: Youtube,
      label: "YouTube",
      url: "https://youtube.com",
      username: "@SirTosinAlao",
    },
    {
      icon: Twitter,
      label: "Twitter/X",
      url: "https://twitter.com",
      username: "@sirtosinalao",
    },
  ];

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Sir Tosin Alao for bookings, ministry enquiries, and collaborations. Contact Trinity House Music Pastor for events in Lagos, Nigeria."
        keywords="contact Sir T, book Sir Tosin Alao, gospel artist booking Lagos, Trinity House contact, music ministry enquiries"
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
              Get in Touch
            </h1>
            <p className="text-xl text-brand-muted">
              Let's connect about bookings, ministry, or collaborations
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_400px] gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-brand-cream mb-8">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label
                    htmlFor="fullName"
                    className="text-brand-cream mb-2 block"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    className={`bg-brand-card border-brand-gold/30 text-brand-cream placeholder:text-brand-muted ${
                      errors.fullName ? "border-red-500" : ""
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="email"
                    className="text-brand-cream mb-2 block"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={`bg-brand-card border-brand-gold/30 text-brand-cream placeholder:text-brand-muted ${
                      errors.email ? "border-red-500" : ""
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="phone" className="text-brand-cream mb-2 block">
                    Phone Number (Optional)
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="bg-brand-card border-brand-gold/30 text-brand-cream placeholder:text-brand-muted"
                    placeholder="+234 123 456 7890"
                  />
                </div>

                <div>
                  <Label className="text-brand-cream mb-2 block">
                    Enquiry Type *
                  </Label>
                  <Select
                    value={formData.enquiryType}
                    onValueChange={(value) =>
                      handleChange("enquiryType", value)
                    }
                  >
                    <SelectTrigger
                      className={`bg-brand-card border-brand-gold/30 text-brand-cream ${
                        errors.enquiryType ? "border-red-500" : ""
                      }`}
                    >
                      <SelectValue placeholder="Select an enquiry type" />
                    </SelectTrigger>
                    <SelectContent className="bg-brand-card border-brand-gold/30">
                      <SelectItem
                        value="general"
                        className="text-brand-cream focus:bg-brand-gold focus:text-brand-bg"
                      >
                        General
                      </SelectItem>
                      <SelectItem
                        value="booking"
                        className="text-brand-cream focus:bg-brand-gold focus:text-brand-bg"
                      >
                        Booking
                      </SelectItem>
                      <SelectItem
                        value="press"
                        className="text-brand-cream focus:bg-brand-gold focus:text-brand-bg"
                      >
                        Press
                      </SelectItem>
                      <SelectItem
                        value="ministry"
                        className="text-brand-cream focus:bg-brand-gold focus:text-brand-bg"
                      >
                        Ministry Partnership
                      </SelectItem>
                      <SelectItem
                        value="other"
                        className="text-brand-cream focus:bg-brand-gold focus:text-brand-bg"
                      >
                        Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.enquiryType && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.enquiryType}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="message"
                    className="text-brand-cream mb-2 block"
                  >
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={`bg-brand-card border-brand-gold/30 text-brand-cream placeholder:text-brand-muted min-h-[150px] ${
                      errors.message ? "border-red-500" : ""
                    }`}
                    placeholder="Tell us about your enquiry..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-bg font-semibold"
                >
                  Send Message
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-brand-card border border-brand-gold/30 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-brand-cream mb-6">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <Mail
                      size={24}
                      className="text-brand-gold mt-1 flex-shrink-0"
                    />
                    <div>
                      <p className="text-brand-muted text-sm mb-1">Email</p>
                      <a
                        href="mailto:info@tosinalao.com"
                        className="text-brand-cream hover:text-brand-gold transition-colors"
                      >
                        info@tosinalao.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare
                      size={24}
                      className="text-brand-gold mt-1 flex-shrink-0"
                    />
                    <div>
                      <p className="text-brand-muted text-sm mb-2">WhatsApp</p>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-bg"
                      >
                        <a
                          href="https://wa.me/2341234567890"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Send WhatsApp Message
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      size={24}
                      className="text-brand-gold mt-1 flex-shrink-0"
                    />
                    <div>
                      <p className="text-brand-muted text-sm mb-1">Based In</p>
                      <p className="text-brand-cream">Lagos, Nigeria</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-brand-gold/20">
                  <p className="text-brand-muted text-sm mb-4">
                    Follow Sir T on social media:
                  </p>
                  <div className="space-y-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-brand-cream hover:text-brand-gold transition-colors group"
                      >
                        <social.icon
                          size={20}
                          className="text-brand-gold group-hover:scale-110 transition-transform"
                        />
                        <div>
                          <p className="text-sm font-medium">{social.label}</p>
                          <p className="text-xs text-brand-muted">
                            {social.username}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-xl p-6">
                <p className="text-brand-cream leading-relaxed">
                  <span className="font-semibold text-brand-gold">
                    Booking Enquiries:
                  </span>{" "}
                  For booking requests, please expect a response within 48
                  hours. Include event details, date, location, and any specific
                  requirements in your message.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <div className="bg-brand-card border border-brand-gold/30 rounded-xl overflow-hidden">
              <div className="aspect-[21/9] bg-gradient-to-br from-brand-gold/20 to-brand-card flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-brand-gold mx-auto mb-3" />
                  <p className="text-brand-cream text-xl font-semibold">
                    Lagos, Nigeria
                  </p>
                  <p className="text-brand-muted">Trinity House Church</p>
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
