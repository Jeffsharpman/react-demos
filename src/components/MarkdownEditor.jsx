import React, { useState } from "react";
import { Edit3, Eye, Sparkles, Terminal, Copy, Check } from "lucide-react";
import { usePopover } from "../libs/PopoverContext";

const MarkdownEditor = () => {
  const [markdown, setMarkdown] = useState(
    `# Sharpman.SYS // Live Previewer\n\nWelcome to the real-time parsing terminal. Type Markdown, HTML, or CSS syntax on the left, watch the compiled output on the right.\n\n## Core Features\n- **Live Parsing:** Instant visual feedback\n- **HTML/CSS Support:** <span style="color: var(--color-primary); font-weight: bold;">Custom styled elements</span>\n- **Cyberpunk UI:** Glassmorphic styling & neon accents\n\n> "Specializing in robust backend architectures & immersive frontend experiences."\n\n\`\`\`javascript\nconst developer = {\n  name: "Oyenuga Joshua",\n  alias: "Sharpman",\n  stack: ["Laravel", "React", "Filament v3"]\n};\n\`\`\`\n\n<div style="padding: 10px; border: 1px dashed var(--color-primary); border-radius: 8px; margin-top: 10px;">\n  <b>HTML Container:</b> Live embedded markup rendered successfully.\n</div>`,
  );

  const [copied, setCopied] = useState(false);
  const { showPopover } = usePopover();

  // Enhanced parser supporting Markdown syntax + basic HTML/CSS rendering
  const renderMarkdown = (text) => {
    return text.split("\n").map((line, index) => {
      // Handle Headings
      if (line.startsWith("# ")) {
        return (
          <h1
            key={index}
            className="text-lg sm:text-2xl font-black uppercase tracking-tight italic text-foreground mb-3"
          >
            {parseInlineStyles(line.replace("# ", ""))}
          </h1>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="text-base sm:text-lg font-black uppercase tracking-tight text-foreground mt-4 mb-2"
          >
            {parseInlineStyles(line.replace("## ", ""))}
          </h2>
        );
      }
      // Handle List Items
      if (line.startsWith("- ")) {
        return (
          <li
            key={index}
            className="ml-4 list-disc text-xs sm:text-sm text-muted-foreground my-1"
          >
            {parseInlineStyles(line.replace("- ", ""))}
          </li>
        );
      }
      // Handle Blockquotes
      if (line.startsWith("> ")) {
        return (
          <blockquote
            key={index}
            className="border-l-2 border-primary/60 bg-primary/5 px-3 py-2 my-3 rounded-r-xl text-xs sm:text-sm italic text-muted-foreground"
          >
            {parseInlineStyles(line.replace("> ", ""))}
          </blockquote>
        );
      }
      // Skip markdown code block markers
      if (line.startsWith("```")) {
        return null;
      }
      // Empty lines
      if (line.trim() === "") {
        return <div key={index} className="h-2" />;
      }

      // Check if line contains raw HTML tags or elements
      if (line.trim().startsWith("<") && line.trim().endsWith(">")) {
        return (
          <div
            key={index}
            className="text-xs sm:text-sm my-1 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: line }}
          />
        );
      }

      // Default paragraph line with inline HTML/Markdown support
      return (
        <p
          key={index}
          className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2"
        >
          {parseInlineStyles(line)}
        </p>
      );
    });
  };

  const parseInlineStyles = (text) => {
    // If string contains raw HTML tags, render safely with dangerouslySetInnerHTML
    if (/<[a-z][\s\S]*>/i.test(text)) {
      return <span dangerouslySetInnerHTML={{ __html: text }} />;
    }

    // Basic Markdown bold (**text**) & inline code (`code`) parser
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-foreground font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={i}
            className="rounded bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] text-primary"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    showPopover("Markdown source copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full space-y-6 sm:space-y-10 pb-12">
      {/* ==================================================
          COMPONENT HEADER HERO SECTION (Mobile First)
      ================================================== */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-card/40 backdrop-blur-2xl p-5 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-primary/5 blur-[60px] pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-[0_0_25px_-5px_var(--color-primary)]">
              <Edit3 className="h-7 w-7 sm:h-10 sm:w-10 animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 sm:px-3.5 sm:py-1 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                  <Sparkles className="h-3 w-3" />
                  Editor Component // v2.6
                </span>
              </div>
              <h2 className="text-xl sm:text-4xl font-black uppercase tracking-tight italic text-foreground">
                Markdown &{" "}
                <span className="text-primary drop-shadow-[0_0_15px_var(--color-primary)]">
                  HTML Previewer
                </span>
              </h2>
              <p className="mt-1 text-[11px] sm:text-sm uppercase font-mono tracking-widest text-muted-foreground">
                Split-screen syntax input with real-time rendering.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto rounded-xl sm:rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-lg font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)] animate-ping" />
            Stream: Active
          </div>
        </div>
      </div>

      {/* ==================================================
          SPLIT SCREEN EDITOR & PREVIEWER CONTAINER (Mobile Stacked, Desktop Split)
      ================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {/* Left Column: Markdown & HTML Input Area */}
        <div className="flex flex-col rounded-2xl sm:rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-4 sm:p-6 shadow-xl space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border/40">
            <div className="flex items-center gap-2 text-primary">
              <Terminal className="h-4 w-4" />
              <h3 className="text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] text-foreground font-mono">
                Input Stream (.md / .html)
              </h3>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-xl border border-border bg-card/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground hover:text-primary hover:border-primary/40 transition-all active:scale-95"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Copied" : "Copy Source"}</span>
            </button>
          </div>

          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            rows={12}
            placeholder="Type markdown, HTML, or CSS styles here..."
            className="w-full flex-1 rounded-xl sm:rounded-2xl border border-input bg-card/60 backdrop-blur-md p-3.5 sm:p-4 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-inner resize-y sm:resize-none leading-relaxed min-h-55 sm:min-h-90"
          />
        </div>

        {/* Right Column: Real-Time Rendered Output View */}
        <div className="flex flex-col rounded-2xl sm:rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-4 sm:p-6 shadow-xl space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border/40">
            <div className="flex items-center gap-2 text-primary">
              <Eye className="h-4 w-4" />
              <h3 className="text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] text-foreground font-mono">
                Live Compiled Output
              </h3>
            </div>
            <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-[9px] font-mono font-black uppercase tracking-wider text-primary">
              Rendered View
            </span>
          </div>

          <div className="w-full flex-1 rounded-xl sm:rounded-2xl border border-input/60 bg-card/80 backdrop-blur-md p-4 sm:p-5 overflow-y-auto min-h-55 max-h-90 sm:max-h-110 shadow-inner">
            <div className="space-y-2">{renderMarkdown(markdown)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarkdownEditor;
