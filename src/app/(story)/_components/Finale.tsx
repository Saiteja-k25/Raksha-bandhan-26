"use client";

import { useState } from "react";
import type { Story } from "../_data/story";
import { RevealGroup, RevealItem } from "./Reveal";
import { StoryImage } from "./StoryImage";
import { Diya } from "./Diya";

type FinaleProps = {
  finale: Story["finale"];
  share: Story["share"];
};

export function Finale({ finale, share }: FinaleProps) {
  return (
    <footer className="px-6 pb-4 sm:px-10">
      <RevealGroup stagger={0.1} amount={0.2}>
        <RevealItem distance={16} duration={0.9}>
          <Diya />
        </RevealItem>

        {finale.photo ? (
          <RevealItem distance={26} duration={0.9}>
            <figure className="bg-[#ece1cd] p-[3.5%] pb-[10%] shadow-[0_26px_60px_-26px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#241a1b]">
                <StoryImage
                  photo={finale.photo}
                  sizes="(max-width: 36rem) 92vw, 520px"
                />
              </div>
            </figure>
          </RevealItem>
        ) : null}

        <RevealItem as="div">
          <p
            className={`max-w-[20ch] text-balance font-serif text-[clamp(1.9rem,8.5vw,2.5rem)] leading-[1.12] text-ivory ${
              finale.photo ? "mt-10" : "mt-8"
            }`}
          >
            {finale.line}
          </p>
        </RevealItem>

        {finale.footnote ? (
          <RevealItem
            as="p"
            className="mt-4 font-sans text-[0.88rem] text-ivory-soft/65"
          >
            {finale.footnote}
          </RevealItem>
        ) : null}
      </RevealGroup>

      <div className="h-16" />

      <ShareLink share={share} />
    </footer>
  );
}

function ShareLink({ share }: { share: Story["share"] }) {
  const [copied, setCopied] = useState(false);

  const onShare = async () => {
    const url = typeof window === "undefined" ? "" : window.location.href;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: share.title, text: share.text, url });
        return;
      } catch {
        /* Dismissed by the reader — nothing to report. */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex justify-center pb-14">
      <button
        type="button"
        onClick={onShare}
        aria-label={share.label}
        className="inline-flex min-h-[44px] items-center px-3 font-sans text-[0.78rem] tracking-[0.16em] text-ivory-soft/45 uppercase underline decoration-brass/40 underline-offset-[6px] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-ivory-soft/80"
      >
        {copied ? "Link copied" : share.label}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied to the clipboard" : ""}
      </span>
    </div>
  );
}
