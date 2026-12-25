"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ShareCardFormProps {
  onReplay: () => void;
}

export function ShareCardForm({ onReplay }: ShareCardFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [friendInput, setFriendInput] = useState("");
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const trimmedName = friendInput.replace(/\s+/g, " ").trim().slice(0, 40);
  const sharePath = trimmedName ? `/?ami=${encodeURIComponent(trimmedName)}` : "/";
  const shareUrl = origin ? `${origin}${sharePath}` : sharePath;

  const whatsappMessage = trimmedName
    ? `Joyeux Noël, ${trimmedName} ! J'ai préparé une petite surprise pour toi : ${shareUrl}`
    : `Joyeux Noël ! J'ai préparé une petite surprise pour toi : ${shareUrl}`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = shareUrl;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-5 w-full max-w-sm">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-midnight-light/80 px-4 py-2 text-xs font-medium text-ivory/90 transition hover:border-gold/60 hover:text-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <i className="bx bx-share-alt text-sm text-gold" aria-hidden="true" />
          <span>Personnaliser pour un ami</span>
          <i
            className={`bx ${isOpen ? "bx-chevron-up" : "bx-chevron-down"} text-sm text-ivory/70`}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-transparent px-3.5 py-2 text-xs font-medium text-ivory/70 transition hover:border-ivory/35 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <i className="bx bx-reset text-sm" aria-hidden="true" />
          <span>Rejouer</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-2xl border border-gold/20 bg-midnight-light/85 p-4 text-left shadow-xl backdrop-blur-sm">
              <label
                htmlFor="friend-name-input"
                className="mb-1.5 block text-xs font-medium text-ivory/80"
              >
                Prénom de votre ami
              </label>

              <div className="relative">
                <i
                  className="bx bx-user pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-gold/80"
                  aria-hidden="true"
                />
                <input
                  id="friend-name-input"
                  type="text"
                  value={friendInput}
                  onChange={(e) => setFriendInput(e.target.value)}
                  maxLength={40}
                  placeholder="Ex. Paul"
                  className="w-full rounded-xl border border-ivory/15 bg-midnight/80 py-2.5 pl-9 pr-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                />
              </div>

              <p className="mt-2 truncate text-[11px] text-ivory/55" title={shareUrl}>
                {shareUrl}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-pine px-3 py-2.5 text-xs font-semibold text-ivory transition hover:bg-pine-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <i className="bx bxl-whatsapp text-base text-gold-light" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/35 bg-crimson/90 px-3 py-2.5 text-xs font-semibold text-ivory transition hover:bg-crimson-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <i
                    className={`bx ${copied ? "bx-check" : "bx-copy"} text-base text-gold-light`}
                    aria-hidden="true"
                  />
                  <span>{copied ? "Lien copié" : "Copier"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
