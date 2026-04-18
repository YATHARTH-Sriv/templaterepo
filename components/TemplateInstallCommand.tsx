"use client";

import { useEffect, useState } from "react";
import { IoCopy } from "react-icons/io5";

const BASE_COMMAND = "npx create-starkzap-template ";
const TEMPLATE_SUFFIXES = ["privy", "staking", "tx-builder"];

const TYPE_SPEED_MS = 90;
const DELETE_SPEED_MS = 55;
const HOLD_FULL_WORD_MS = 1100;
const HOLD_EMPTY_MS = 260;

function TemplateInstallCommand() {
  const [templateIndex, setTemplateIndex] = useState(0);
  const [typedSuffix, setTypedSuffix] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeTemplate = TEMPLATE_SUFFIXES[templateIndex];
  const visibleCommand = `${BASE_COMMAND}${typedSuffix}`;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedSuffix.length < activeTemplate.length) {
      timer = setTimeout(() => {
        setTypedSuffix(activeTemplate.slice(0, typedSuffix.length + 1));
      }, TYPE_SPEED_MS);
    } else if (!isDeleting && typedSuffix.length === activeTemplate.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, HOLD_FULL_WORD_MS);
    } else if (isDeleting && typedSuffix.length > 0) {
      timer = setTimeout(() => {
        setTypedSuffix(activeTemplate.slice(0, typedSuffix.length - 1));
      }, DELETE_SPEED_MS);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setTemplateIndex((current) => (current + 1) % TEMPLATE_SUFFIXES.length);
      }, HOLD_EMPTY_MS);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [activeTemplate, isDeleting, typedSuffix]);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timer = setTimeout(() => {
      setCopied(false);
    }, 1200);

    return () => {
      clearTimeout(timer);
    };
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(visibleCommand);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-10 mx-auto flex w-fit max-w-full items-center gap-1.5 rounded-lg border border-white/12 bg-[#0b0b0c]/88 px-2 py-2 shadow-[0_10px_32px_rgba(0,0,0,0.3)] backdrop-blur-sm sm:gap-2 sm:px-3">
      <div className="max-w-[62vw] overflow-x-auto whitespace-nowrap text-left font-mono text-[12px] tracking-[-0.01em] text-zinc-200 sm:max-w-none sm:text-[13px] md:text-[15px]">
        <span className="text-zinc-300">{BASE_COMMAND}</span>
        <span className="text-orange-400">{typedSuffix}</span>
        <span aria-hidden="true" className="template-caret ml-0.5 text-zinc-100">
          |
        </span>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-white/12 bg-white/8 px-2.5 text-[12px] font-medium tracking-[-0.01em] text-zinc-100 transition-all duration-200 hover:bg-white/14 sm:h-9 sm:gap-2 sm:px-3 sm:text-[13px]"
        aria-live="polite"
      >
        <IoCopy className="text-[13px] sm:text-[14px]" aria-hidden="true" />
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default TemplateInstallCommand;
