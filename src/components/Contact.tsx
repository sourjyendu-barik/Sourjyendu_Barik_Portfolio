import { useState, ChangeEvent, FormEvent } from "react";
import {
  Mail,
  Github,
  // Send,
  Clipboard,
  Check,
  //  Sparkles,
  Linkedin,
} from "lucide-react";
import { emailAddress, gitProfile, linkedinUrl } from "../Data/urls";
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };

  // const handleInputChange = (
  //   e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  // ) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({ ...prev, [name]: value }));
  // };

  // const handleSubmit = (e: FormEvent) => {
  //   e.preventDefault();
  //   if (!formData.name || !formData.email || !formData.message) return;

  //   setIsSubmitting(true);
  //   // Simulate API request delay
  //   setTimeout(() => {
  //     setIsSubmitting(false);
  //     setIsSubmitted(true);
  //     // Save submission in local storage for developer reference/sanity
  //     const submissions = JSON.parse(
  //       localStorage.getItem("contact_submissions") || "[]",
  //     );
  //     submissions.push({
  //       ...formData,
  //       date: new Date().toISOString(),
  //     });
  //     localStorage.setItem("contact_submissions", JSON.stringify(submissions));
  //     setFormData({ name: "", email: "", subject: "", message: "" });
  //   }, 1200);
  // };

  return (
    <section id="contact" className="py-24 px-6 bg-background">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-primary pl-6">
          <span className="font-mono text-xs text-system-blue uppercase tracking-widest font-bold">
            Get In Touch
          </span>

          <h2 className="font-sans text-4xl font-semibold tracking-tight text-primary mt-1">
            Connect
          </h2>

          <p className="text-secondary text-base mt-2">
            Let's build something exceptional together.
          </p>
        </div>

        <div className="space-y-10">
          {/* Intro */}
          <p className="max-w-3xl font-sans text-sm text-secondary leading-relaxed">
            I am eager to contribute my full stack development and design skills
            to a real-world environment. If you are looking for a dedicated MERN
            developer, let's get in touch!
          </p>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Card */}
            <div
              id="contact-card-email"
              className="p-6 bg-white rounded-2xl border border-border-subtle shadow-sm flex items-start gap-4 hover:shadow-md hover:border-secondary/40 transition-all duration-300"
            >
              <div className="p-3 bg-system-blue/10 rounded-xl text-system-blue">
                <Mail size={22} />
              </div>

              <div className="space-y-1.5 flex-1 min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-secondary">
                  Direct Email
                </span>

                <span className="block font-sans text-sm md:text-base font-bold text-primary truncate">
                  {emailAddress}
                </span>

                <div className="flex gap-2.5 pt-1.5">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`}
                    target="_blank"
                    className="font-sans text-xs font-semibold text-system-blue hover:underline"
                  >
                    Send mail
                  </a>

                  <span className="text-secondary/30">•</span>

                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1 font-sans text-xs font-semibold text-secondary hover:text-primary"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={12} className="text-emerald-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Clipboard size={12} />
                        Copy address
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              id="contact-card-github"
              href={gitProfile}
              target="_blank"
              rel="noreferrer"
              className="p-6 bg-white rounded-2xl border border-border-subtle shadow-sm flex items-start gap-4 hover:shadow-md hover:border-secondary/40 transition-all duration-300 group"
            >
              <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Github size={22} />
              </div>

              <div className="space-y-1">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-secondary">
                  GitHub Profile
                </span>

                <span className="block font-sans text-base font-bold text-primary group-hover:text-system-blue transition-colors">
                  sourjyendubarik7798
                </span>

                <span className="block font-sans text-xs text-secondary">
                  Follow and review code repositories
                </span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              id="contact-card-linkedin"
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="p-6 bg-white rounded-2xl border border-border-subtle shadow-sm flex items-start gap-4 hover:shadow-md hover:border-secondary/40 transition-all duration-300 group"
            >
              <div className="p-3 bg-[#0A66C2]/10 rounded-xl text-[#0A66C2] group-hover:bg-[#0A66C2] group-hover:text-white transition-colors">
                <Linkedin size={22} />
              </div>

              <div className="space-y-1">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-secondary">
                  LinkedIn Profile
                </span>

                <span className="block font-sans text-base font-bold text-primary group-hover:text-[#0A66C2] transition-colors">
                  Connect on LinkedIn
                </span>

                <span className="block font-sans text-xs text-secondary">
                  View my experience and professional network
                </span>
              </div>
            </a>
          </div>

          {/* Contact Form
          <div className="max-w-4xl mx-auto w-full">
            <div className="p-8 bg-white border border-border-subtle rounded-2xl shadow-sm relative overflow-hidden">
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 animate-in fade-in duration-500">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <Check size={32} />
                  </div>

                  <h3 className="font-sans text-xl font-bold text-primary">
                    Message Sent Successfully!
                  </h3>

                  <p className="font-sans text-xs text-secondary max-w-sm">
                    Thank you for reaching out. I'll review your details and get
                    back to you within 24 hours.
                  </p>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-primary text-white font-sans text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-opacity-90"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-lg font-bold text-primary flex items-center gap-2">
                      <Sparkles size={16} className="text-system-blue" />
                      Start a project
                    </h3>

                    <span className="font-mono text-[9px] uppercase tracking-wider text-secondary bg-surface-container px-2 py-1 rounded">
                      Available for work
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block font-sans text-xs font-semibold text-secondary">
                        Your Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-surface-container-low border border-border-subtle rounded-lg text-sm focus:ring-2 focus:ring-system-blue/30"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block font-sans text-xs font-semibold text-secondary">
                        Your Email *
                      </label>

                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-surface-container-low border border-border-subtle rounded-lg text-sm focus:ring-2 focus:ring-system-blue/30"
                        placeholder="johndoe@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-sans text-xs font-semibold text-secondary">
                      Subject
                    </label>

                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-surface-container-low border border-border-subtle rounded-lg text-sm focus:ring-2 focus:ring-system-blue/30"
                      placeholder="Opportunity or Project proposal"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-sans text-xs font-semibold text-secondary">
                      Your Message *
                    </label>

                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-surface-container-low border border-border-subtle rounded-lg text-sm resize-none focus:ring-2 focus:ring-system-blue/30"
                      placeholder="Let's build something exceptional..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-white font-sans text-sm font-semibold rounded-lg hover:bg-opacity-90 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )} 
            </div> 
          </div>*/}
        </div>
      </div>
    </section>
  );
}
