import { useState } from "react";
import { Link, Share2, Check, ArrowUpCircle } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [shared, setShared] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.error("Failed to copy link: ", err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Sourjyendu Kumar Barik | Full Stack Portfolio",
          text: "Check out Sourjyendu’s elegant full stack developer portfolio.",
          url: window.location.href,
        });
      } catch (err) {
        console.log("User cancelled or share failed", err);
      }
    } else {
      // Fallback copy
      handleCopyLink();
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="main-footer"
      className="w-full py-16 border-t border-border-subtle bg-white relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Left Side: Brand & Copyright */}
        <div className="space-y-2">
          <div className="font-sans text-lg font-bold tracking-tight text-primary">
            SOURJYENDU
          </div>
          <p className="font-sans text-xs text-secondary/70">
            © 2026 Portfolio. Designed for excellence.
          </p>
        </div>

        {/* Middle: Fast Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <button
            onClick={() => onNavigate("work")}
            className="font-sans text-xs font-semibold text-secondary hover:text-primary hover:underline underline-offset-8 decoration-border-subtle cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => onNavigate("tech-stack")}
            className="font-sans text-xs font-semibold text-secondary hover:text-primary hover:underline underline-offset-8 decoration-border-subtle cursor-pointer"
          >
            Process
          </button>
          {/* <button
            onClick={() => onNavigate('philosophy')}
            className="font-sans text-xs font-semibold text-secondary hover:text-primary hover:underline underline-offset-8 decoration-border-subtle cursor-pointer"
          >
            Experience
          </button>  */}
          <button
            onClick={() => onNavigate("contact")}
            className="font-sans text-xs font-semibold text-secondary hover:text-primary hover:underline underline-offset-8 decoration-border-subtle cursor-pointer"
          >
            Contact
          </button>
        </div>

        {/* Right Side: Interactive Action Icons */}
        <div className="flex items-center gap-3">
          {/* Copy Portfolio Link */}
          <button
            id="footer-copy-btn"
            onClick={handleCopyLink}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
              copiedLink
                ? "bg-emerald-500 text-white border-emerald-500 shadow-md"
                : "border-border-subtle text-secondary hover:bg-primary hover:text-white"
            }`}
            title="Copy website link"
          >
            {copiedLink ? <Check size={16} /> : <Link size={16} />}
          </button>

          {/* Share Portfolio */}
          <button
            id="footer-share-btn"
            onClick={handleShare}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
              shared
                ? "bg-emerald-500 text-white border-emerald-500 shadow-md"
                : "border-border-subtle text-secondary hover:bg-primary hover:text-white"
            }`}
            title="Share portfolio website"
          >
            {shared ? <Check size={16} /> : <Share2 size={16} />}
          </button>

          {/* Scroll to Top */}
          <button
            id="footer-scroll-top-btn"
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-border-subtle text-secondary hover:bg-primary hover:text-white transition-all cursor-pointer"
            title="Back to Top"
          >
            <ArrowUpCircle size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
