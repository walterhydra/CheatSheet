"use client";

import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-markup-templating";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-java";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-go";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-css";
import "prismjs/components/prism-json";
import "prismjs/components/prism-php";
import "prismjs/components/prism-ruby";

import { useMemo } from "react";
import { CopyCodeButton } from "@/components/CopyCodeButton";
import { resolvePrismLanguage } from "@/lib/languages";

interface FlatSegment {
  text: string;
  className: string;
}

function flattenTokenStream(
  tokens: (string | Prism.Token)[],
  inheritedTypes: string[] = []
): FlatSegment[] {
  const segments: FlatSegment[] = [];

  for (const token of tokens) {
    if (typeof token === "string") {
      segments.push({
        text: token,
        className: inheritedTypes.length > 0 ? `code-token ${inheritedTypes.join(" ")}` : "",
      });
    } else {
      const nextTypes = [...inheritedTypes, token.type];
      if (typeof token.alias === "string") {
        nextTypes.push(token.alias);
      } else if (Array.isArray(token.alias)) {
        nextTypes.push(...token.alias);
      }

      if (typeof token.content === "string") {
        segments.push({
          text: token.content,
          className: `code-token ${nextTypes.join(" ")}`,
        });
      } else if (Array.isArray(token.content)) {
        segments.push(...flattenTokenStream(token.content, nextTypes));
      } else {
        segments.push(...flattenTokenStream([token.content], nextTypes));
      }
    }
  }

  return segments;
}

function splitSegmentsIntoLines(segments: FlatSegment[]): FlatSegment[][] {
  const lines: FlatSegment[][] = [[]];

  for (const segment of segments) {
    const parts = segment.text.split("\n");
    parts.forEach((part, idx) => {
      if (idx > 0) {
        lines.push([]);
      }
      if (part.length > 0) {
        lines[lines.length - 1].push({
          text: part,
          className: segment.className,
        });
      }
    });
  }

  return lines;
}

interface CodeViewerProps {
  code: string;
  language: string;
}

export function CodeViewer({ code, language }: CodeViewerProps) {
  const normalizedCode = useMemo(() => code.replace(/\r\n/g, "\n"), [code]);
  const prismKey = resolvePrismLanguage(language);

  const lines = useMemo(() => {
    const grammar = prismKey !== "plain" ? Prism.languages[prismKey] : undefined;
    if (!grammar) {
      return normalizedCode.split("\n").map((line) => (line ? [{ text: line, className: "" }] : []));
    }
    const tokenized = Prism.tokenize(normalizedCode, grammar);
    const flat = flattenTokenStream(tokenized);
    return splitSegmentsIntoLines(flat);
  }, [normalizedCode, prismKey]);

  return (
    <div className="mt-4 overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#64748B]">
          <span className="rounded-md border border-[#E2E8F0] bg-[#F5F6F8] px-2 py-0.5 font-medium text-[#111827]">
            {language}
          </span>
          <span>
            {lines.length} {lines.length === 1 ? "line" : "lines"}
          </span>
        </div>
        <CopyCodeButton code={code} variant="secondary" />
      </div>

      <div className="overflow-x-auto bg-[#F8FAFC] py-3 font-mono text-[13px] leading-6">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((lineSegments, index) => (
              <tr key={index} className="hover:bg-[#F1F5F9]/70">
                <td
                  className="w-12 select-none border-r border-[#E2E8F0] pr-3 pl-4 text-right align-top text-xs leading-6 text-[#94A3B8]"
                  aria-hidden="true"
                >
                  {index + 1}
                </td>
                <td className="px-4 whitespace-pre text-[#111827]">
                  {lineSegments.length === 0 ? (
                    " "
                  ) : (
                    lineSegments.map((segment, segIdx) =>
                      segment.className ? (
                        <span key={segIdx} className={segment.className}>
                          {segment.text}
                        </span>
                      ) : (
                        <span key={segIdx}>{segment.text}</span>
                      )
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
