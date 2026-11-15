
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import img23 from "../assets/img23.jpg";

import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  Send,
  ChevronDown,
  CheckCircle2,
  Compass,
  Headphones,
  Sparkles,
  
  ShieldCheck,
 
} from "lucide-react";

function Contact() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  // SEND ENQUIRY THROUGH EMAIL
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const phone = formData.get("phone")?.trim();
    const safariType = formData.get("vehicle");
    const travelDate = formData.get("travelDate")?.trim();
    const guests = formData.get("guests")?.trim();
    const message = formData.get("message")?.trim();

    if (!name || !email || !phone || !safariType) {
      alert("Please complete all required fields.");
      return;
    }

    const recipient = "dengrayadventures@gmail.com";

    const subject = `Safari Enquiry | ${name}`;

    const emailBody = `
Hello DenGray Tours & Safaris,

I would like to make a safari enquiry.

━━━━━━━━━━━━━━━━━━━━
PERSONAL INFORMATION
━━━━━━━━━━━━━━━━━━━━

Full Name: ${name}
Email Address: ${email}
Phone Number: ${phone}

━━━━━━━━━━━━━━━━━━━━
SAFARI REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━

Preferred Safari Experience: ${safariType}
Preferred Travel Date: ${travelDate || "Not specified"}
Number of Guests: ${guests || "Not specified"}

━━━━━━━━━━━━━━━━━━━━
ADDITIONAL INFORMATION
━━━━━━━━━━━━━━━━━━━━

${message || "I would like to receive more information about your safari packages."}

Please get back to me with availability, pricing and booking information.

Kind regards,
${name}
    `.trim();

    const mailtoURL = `mailto:${recipient}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoURL;
  };

  const faqs = [
    {
      q: "Is East Africa safe to visit?",
      a: "Yes. Safari destinations are well established, and travelling with experienced guides and professional operators helps ensure a safe and enjoyable experience.",
    },
    {
      q: "When is the best time to go on safari?",
      a: "June to October is particularly popular for wildlife viewing and the Great Migration. However, Kenya offers rewarding safari experiences throughout the year.",
    },
    {
      q: "What is included in your safari packages?",
      a: "Depending on your selected package, inclusions may cover transport, a professional guide, park fees, accommodation and game drives. We will clarify all inclusions when preparing your quotation.",
    },
    {
      q: "How do I book a safari?",
      a: "Send us an enquiry with your preferred destination, dates and group size. Our team will help you select a suitable package and guide you through the booking process.",
    },
    {
      q: "Can I request a customised safari?",
      a: "Absolutely. We can discuss a safari experience based on your destinations, travel dates, group size, interests and budget.",
    },
  ];

  const contactDetails = [
    {
      icon: MapPin,
      title: "Our Location",
      detail: "Nairobi, Kenya",
      subtitle: "Serving safari destinations across Kenya",
    },
    {
      icon: Phone,
      title: "Call Our Team",
      detail: "+254 112 277 671",
      subtitle: "Speak with us about your journey",
      href: "tel:+254112277671",
    },
    {
      icon: Mail,
      title: "Email Our Team",
      detail: "dengrayadventures@gmail.com",
      subtitle: "Send us your safari enquiry",
      href: "mailto:dengrayadventures@gmail.com",
    },
  ];

  const benefits = [
    {
      icon: CheckCircle2,
      title: "Share your requirements",
      text: "Tell us about your preferred destinations, dates and safari experience.",
    },
    {
      icon: Mail,
      title: "Send your enquiry",
      text: "Your enquiry is prepared in your default email application.",
    },
    {
      icon: Compass,
      title: "Plan your adventure",
      text: "Our team will help you explore suitable options and plan your journey.",
    },
  ];

  return (
    <div className="overflow-hidden bg-[#faf9f5] text-[#17251d]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#071d13] sm:min-h-[540px]">

        <div className="absolute inset-0">
          <img
            src={img23}
            alt="African safari landscape"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#061b11]/95 via-[#061b11]/75 to-[#061b11]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061b11]/70 via-transparent to-black/20" />
        </div>

        <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-12 top-24 h-[300px] w-[300px] rounded-full border border-white/10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-12"
        >
          <div className="max-w-3xl">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#d4af37]/40 bg-white/5 px-5 py-2.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#e8c76a]">
                Connect with DenGray
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-7xl">
              Let's Plan Your
              <span className="mt-2 block font-light italic text-[#d4af37]">
                Next Adventure.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
              Every unforgettable safari begins with a conversation.
              Tell us what you have in mind and let our team help you
              create an extraordinary African experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 rounded-xl bg-[#d4af37] px-7 py-4 text-sm font-bold text-[#102d1c] transition hover:bg-white"
              >
                Send an Enquiry
                <ArrowUpRight size={18} />
              </a>

              <a
                href="mailto:dengrayadventures@gmail.com"
                className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                <Mail size={18} />
                Email Us
              </a>
            </div>

          </div>
        </motion.div>
      </section>

      {/* CONTACT INTRO */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#a88727]">
              We are here to help
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#123522] sm:text-4xl lg:text-5xl">
              Let's make your safari happen.
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-500 sm:text-base">
              Have a question, need a quotation or ready to book?
              Get in touch with our team. We are ready to help you
              plan your next journey.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.href || undefined}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="group rounded-2xl border border-gray-100 bg-[#faf9f5] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#d4af37]/50 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf0e9] text-[#17472c] transition group-hover:bg-[#123522] group-hover:text-[#d4af37]">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-bold text-[#123522]">
                    {item.title}
                  </h3>

                  <p className="mt-3 break-words text-base font-semibold text-gray-800 sm:text-lg">
                    {item.detail}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {item.subtitle}
                  </p>

                  {item.href && (
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a88727]">
                      Contact Us
                      <ArrowRight size={15} />
                    </span>
                  )}
                </motion.a>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="relative overflow-hidden bg-[#f2f1e9] px-6 py-20 sm:px-10 lg:px-12 lg:py-28"
      >
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full border border-[#c7b77e]/30" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full border border-[#c7b77e]/20" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

          {/* LEFT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pt-5"
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#a88727]">
              Start your journey
            </p>

            <h2 className="text-4xl font-bold leading-tight text-[#123522] sm:text-5xl">
              Tell us about your
              <span className="block font-light italic text-[#a88727]">
                dream safari.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-600">
              Complete our enquiry form and send your safari requirements
              directly to our reservations email. Our team will review
              your request and help you take the next step.
            </p>

            <div className="mt-10 space-y-7">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#123522] text-[#d4af37]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#123522]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-7 text-gray-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* EMAIL SUPPORT CARD */}
            <div className="mt-12 rounded-2xl bg-[#123522] p-7 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <Headphones className="text-[#d4af37]" size={25} />
                <h3 className="font-bold">
                  Need assistance?
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-white/65">
                Our team is available to discuss your safari plans,
                destinations and booking requirements.
              </p>

              <a
                href="mailto:dengrayadventures@gmail.com"
                className="mt-5 inline-flex items-center gap-2 font-bold text-[#e8c76a] transition hover:text-white"
              >
                Email Our Team
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* EMAIL ENQUIRY FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white bg-white p-6 shadow-xl sm:p-10 lg:p-11"
          >
            <div className="mb-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf0e9] text-[#17472c]">
                <Send size={23} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#a88727]">
                Let's get started
              </p>

              <h2 className="text-2xl font-bold text-[#123522] sm:text-3xl">
                Request a Safari Quote
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Share your details below. Your enquiry will be prepared
                in your email application and addressed directly to
                our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME AND EMAIL */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                  >
                    Full Name *
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                  />
                </div>
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                >
                  Phone Number *
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+254 7XX XXX XXX"
                  autoComplete="tel"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                />
              </div>

              {/* SAFARI TYPE */}
              <div>
                <label
                  htmlFor="contact-vehicle"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                >
                  Preferred Safari Experience *
                </label>

                <select
                  id="contact-vehicle"
                  name="vehicle"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-700 outline-none transition focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                >
                  <option value="" disabled>
                    Select your safari type
                  </option>
                  <option value="Private Safari">Private Safari</option>
                  <option value="Group Safari">Group Safari</option>
                  <option value="Luxury Safari">Luxury Safari</option>
                  <option value="Budget Safari">Budget Safari</option>
                  <option value="Family Safari">Family Safari</option>
                  <option value="Wildlife Photography Safari">
                    Wildlife Photography Safari
                  </option>
                  <option value="Safari Vehicle Hire">
                    Safari Vehicle Hire
                  </option>
                  <option value="Airport Transfers">
                    Airport Transfers
                  </option>
                  <option value="Other">Other Enquiry</option>
                </select>
              </div>

              {/* TRAVEL DATE AND GUESTS */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="contact-date"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                  >
                    Preferred Travel Date
                  </label>

                  <input
                    id="contact-date"
                    name="travelDate"
                    type="date"
                    className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-700 outline-none transition focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-guests"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                  >
                    Number of Guests
                  </label>

                  <select
                    id="contact-guests"
                    name="guests"
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-700 outline-none transition focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                  >
                    <option value="">Select group size</option>
                    <option value="1 Person">1 Person</option>
                    <option value="2 People">2 People</option>
                    <option value="3-5 People">3–5 People</option>
                    <option value="6-10 People">6–10 People</option>
                    <option value="More than 10 People">
                      More than 10 People
                    </option>
                  </select>
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-600"
                >
                  Tell Us About Your Safari
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Preferred destination, travel dates, budget, accommodation or any other requirements..."
                  className="w-full resize-y rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#b89636] focus:ring-2 focus:ring-[#d4af37]/15"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#123522] px-6 py-5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#1c5033] hover:shadow-xl"
              >
                <Mail size={20} />
                Send Email Enquiry
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <div className="flex items-start justify-center gap-2 text-center text-xs leading-6 text-gray-400">
                <ShieldCheck size={15} className="mt-1 shrink-0 text-[#a88727]" />
                <p>
                  Your details will be included in an email addressed to
                  dengrayadventures@gmail.com. Review and send the email
                  from your email application.
                </p>
              </div>

            </form>
          </motion.div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#a88727]">
              Find us
            </p>

            <h2 className="text-3xl font-bold text-[#123522] sm:text-5xl">
              Our Location
            </h2>

            <p className="mt-5 text-sm text-gray-500 sm:text-base">
              Connect with DenGray Tours & Safaris in Kenya.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-xl">
            <iframe
              title="DenGray Adventures Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8121989644346!2d34.76524771073757!3d-0.10036579989821968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182aa50a19822da1%3A0xed5a397ac38f77eb!2sDENGRAY%20ADVENTURES!5e0!3m2!1sen!2ske!4v1785064870527!5m2!1sen!2ske"
              className="h-[350px] w-full sm:h-[500px]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-[#092619] px-6 py-20 text-white sm:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d4af37]">
              Helpful information
            </p>

            <h2 className="text-3xl font-bold sm:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/55 sm:text-base">
              Find answers to common questions about planning your
              next African safari.
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-4">
            {faqs.map((item, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition duration-300 ${
                  openFAQ === index
                    ? "border-[#d4af37]/50 bg-white/[0.08]"
                    : "border-white/10 bg-white/[0.035]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openFAQ === index}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                >
                  <span
                    className={`font-semibold transition ${
                      openFAQ === index
                        ? "text-[#e8c76a]"
                        : "text-white"
                    }`}
                  >
                    {item.q}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#d4af37] transition-transform duration-300 ${
                      openFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-white/10 px-6 py-5 text-sm leading-8 text-white/60">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#f2efe5] px-6 py-20 text-center sm:px-10 lg:py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#c7b77e]/30" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full border border-[#c7b77e]/30" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-3xl"
        >
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123522] text-[#d4af37]">
            <Sparkles size={28} />
          </div>

          <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#a88727]">
            Your next adventure starts here
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#123522] sm:text-5xl">
            Ready for Your African Adventure?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
            Let us help you create a safari experience worth remembering.
            Reach out today and let's start planning your journey.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="mailto:dengrayadventures@gmail.com?subject=Safari%20Enquiry"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#123522] px-8 py-4 font-bold text-white transition hover:bg-[#1c5033]"
            >
              <Mail size={19} />
              Email Our Team
            </a>

            <a
              href="tel:+254112277671"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#123522]/20 px-8 py-4 font-bold text-[#123522] transition hover:bg-white"
            >
              <Phone size={18} />
              Call Our Team
            </a>
          </div>

          <p className="mt-7 text-xs text-gray-400">
            Personalised safari enquiries · Professional assistance · Unforgettable journeys
          </p>
        </motion.div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/254112277671"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-110 hover:bg-[#1ebe5d]"
      >
        <MessageCircle size={27} />
      </a>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-black py-16 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <h2 className="mb-2 text-3xl font-bold text-yellow-500">
              DenGray Tours & Safaris
            </h2>

            <p className="mb-1 text-xs text-gray-500">
              Website designed & developed by Dennis Musa
            </p>

            <p className="mb-3 leading-8 text-gray-400">
              Professional safari vehicle hire services in Nairobi, Kenya.
              Safe, comfortable, and unforgettable safari experiences.
            </p>

            <a
              href="https://dennismusa.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-yellow-500 hover:underline"
            >
              View Developer Portfolio
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>
                <Link to="/" className="transition hover:text-yellow-500">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/vehicles" className="transition hover:text-yellow-500">
                  Fleet
                </Link>
              </li>

              <li>
                <Link to="/gallery" className="transition hover:text-yellow-500">
                  Gallery
                </Link>
              </li>

              <li>
                <Link to="/contact" className="transition hover:text-yellow-500">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              Services
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>Safari Vehicle Hire</li>
              <li>Airport Transfers</li>
              <li>Group Tours</li>
              <li>Private Safari Trips</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              Contact Info
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>📍 Nairobi, Kenya</li>
              <li>
                <a href="tel:+254112277671" className="transition hover:text-yellow-500">
                  📞 +254112277671
                </a>
              </li>
              <li>
                <a
                  href="mailto:dengrayadventures@gmail.com"
                  className="break-all transition hover:text-yellow-500"
                >
                  ✉ dengrayadventures@gmail.com
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/254112277671"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-lg bg-green-500 px-6 py-3 font-bold text-black transition hover:bg-green-400"
            >
              WhatsApp Booking
            </a>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} DenGray Tours & Safaris. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

export default Contact;
