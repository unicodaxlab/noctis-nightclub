"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState } from "react";
import { FacebookIcon } from "./icons/Social";
import { useToast } from "./Toast";
import { cn } from "@/lib/utils";

/**
 * Share via the native Web Share API where supported (most phones),
 * otherwise fall back to copying the link. Plus explicit Copy link + Facebook.
 */
export function ShareButtons({ title, text, className }: { title: string; text?: string; className?: string }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      toast({ kind: "success", title: "Link copied", description: "Paste it anywhere to share." });
    } catch {
      toast({ kind: "error", title: "Couldn't copy the link", description: url });
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        /* user cancelled */
      }
    } else {
      await copy();
    }
  };

  const fb = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank", "noopener,noreferrer");
  };

  const btn =
    "inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition hover:border-lilac hover:bg-lilac/10";

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <button onClick={share} className={btn}>
        <Share2 className="size-4" aria-hidden /> Share
      </button>
      <button onClick={copy} className={btn}>
        {copied ? <Check className="size-4 text-lilac" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <button onClick={fb} className={btn} aria-label="Share on Facebook">
        <FacebookIcon className="size-4" />
        <span className="sr-only sm:not-sr-only">Facebook</span>
      </button>
    </div>
  );
}
