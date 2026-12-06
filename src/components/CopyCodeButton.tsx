"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { copyTextToClipboard } from "@/lib/clipboard";

interface CopyCodeButtonProps {
  code: string;
  label?: string;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
}

export function CopyCodeButton({
  code,
  label = "Copy Code",
  variant = "primary",
  className = "",
}: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await copyTextToClipboard(code);
    if (!ok) {
      showToast("Unable to copy code. Please copy manually.", "error");
      return;
    }
    setCopied(true);
    showToast("Code copied to clipboard!");
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }

  const baseStyles =
    "inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap";

  let variantStyles = "";
  if (variant === "primary") {
    variantStyles = copied
      ? "bg-[#059669] text-white shadow-xs"
      : "bg-[#1D4ED8] text-white shadow-xs hover:bg-[#1E40AF]";
  } else if (variant === "dark") {
    variantStyles = copied
      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
      : "border border-[#30363D] bg-[#21262D] text-[#E6EDF3] hover:border-[#8B949E]/50 hover:bg-[#30363D]";
  } else {
    variantStyles = copied
      ? "border border-[#059669] bg-[#059669] text-white"
      : "border border-[#E4E1DA] bg-white text-[#121316] hover:border-[#CFCAC0] hover:bg-[#F7F6F2]";
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${baseStyles} ${variantStyles} ${className}`}
      aria-label={copied ? "Copied to clipboard" : label}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
