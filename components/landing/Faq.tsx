"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronIcon } from "./icons";
import { card, focusRing, sectionTitle } from "./ui";

const faqs = [
  { q: "Are my files private?", a: "Your library is only visible to you. Files are stored with our media provider, Cloudinary, and are not listed publicly." },
  { q: "How long do you keep my files?", a: "Until you delete them. You can delete any image or video from your library at any time, and it is removed from storage." },
  { q: "What file types and sizes work?", a: "Images (JPG, PNG, WEBP) up to 10 MB and videos (MP4, MOV, AVI) up to 40 MB on the free plan." },
  { q: "Is it really free?", a: "Yes. The free plan includes 10 exports a month and 300 MB of storage, with no card needed. Paid plans will come later." },
  { q: "Do you use my content for anything else?", a: "No. Your files are only processed to give you the results you asked for." },
  { q: "Does the demo upload my photo?", a: "No. The preview runs entirely in your browser, and nothing is sent anywhere until you create an account and upload." },
];

export default function Faq() {
  const [open, setOpen] = useState<number[]>([]);
  const reduced = useReducedMotion();
  return (
    <section id="faq" className="scroll-mt-20 px-6 py-20">
      <h2 className={`text-center ${sectionTitle}`}>Questions</h2>
      <div className={`${card} mx-auto mt-10 max-w-3xl divide-y divide-line overflow-hidden`}>
        {faqs.map((f, i) => {
          const expanded = open.includes(i);
          return (
            <div key={f.q}>
              <h3><button type="button" id={`faq-trigger-${i}`} aria-expanded={expanded} aria-controls={`faq-panel-${i}`} onClick={() => setOpen(previous => expanded ? previous.filter(n => n !== i) : [...previous, i])} className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium hover:bg-canvas/60 ${focusRing}`}>
                {f.q}
                <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }}><ChevronIcon className="h-4 w-4 shrink-0 text-muted" /></motion.span>
              </button></h3>
              <div id={`faq-panel-${i}`} aria-labelledby={`faq-trigger-${i}`} aria-hidden={!expanded}>
                <AnimatePresence initial={false}>
                  {expanded && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden"><p className="px-5 pb-4 text-sm text-ink-2">{f.a}</p></motion.div>}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
