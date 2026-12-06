"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { copyTextToClipboard } from "@/lib/clipboard";

interface CopyCodeButtonProps {
  code: string;
  label?: string;
  variant?: "primary" | "secondary";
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
    "inline-flex items-center justify-center gap-1.5 rounded-[10px] px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap";

  const variantStyles =
    variant === "primary"
      ? copied
        ? "bg-[#111827] text-white"
        : "bg-[#2855EB] text-white hover:bg-[#1D4ED8]"
      : copied
        ? "border border-[#111827] bg-[#111827] text-white"
        : "border border-[#E2E8F0] bg-white text-[#111827] hover:bg-[#F8FAFC]";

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
