import { readFile } from "node:fs/promises";
import { join } from "node:path";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

type DocumentSlug = "privacy" | "terms";

type DocumentMeta = {
  title: string;
  updatedAt: string;
};

const DOCUMENTS: Record<DocumentSlug, DocumentMeta> = {
  privacy: { title: "Политика обработки данных", updatedAt: "08.04.2026" },
  terms: { title: "Договор публичной оферты", updatedAt: "08.04.2026" },
};

async function loadMarkdownBySlug(slug: DocumentSlug): Promise<string | null> {
  const filePathBySlug: Record<DocumentSlug, string> = {
    privacy: join(process.cwd(), "legal_docs", "privacy-policy.md"),
    terms: join(process.cwd(), "legal_docs", "terms-of-service.md"),
  };

  try {
    return await readFile(filePathBySlug[slug], "utf8");
  } catch {
    return null;
  }
}

function normalizeMarkdown(raw: string): string {
  const lines = raw.split(/\r?\n/);
  if (lines[0]?.startsWith("# ")) {
    lines.shift();
    while (lines[0]?.trim() === "") lines.shift();
  }

  return lines.join("\n");
}

function stripTrailingDocumentMetaFromMarkdown(markdown: string): string {
  const lines = markdown.split(/\r?\n/);

  const isMetaLine = (line: string): boolean => {
    const plain = line
      .trim()
      .replaceAll("*", "")
      .replaceAll("_", "")
      .trim()
      .replace(/^[-*+]\s+/, "")
      .replace(/^\d+[.)]\s+/, "");

    if (!plain) return false;
    return /^Дата редакции\s*:/iu.test(plain) || /^Версия документа\s*:/iu.test(plain);
  };

  while (lines.length > 0) {
    const lastLine = (lines.at(-1) ?? "").trim();

    if (lastLine === "") {
      lines.pop();
      continue;
    }

    if (/^[\s*\-_]{3,}\s*$/u.test(lastLine)) {
      lines.pop();
      continue;
    }

    if (isMetaLine(lastLine)) {
      lines.pop();
      continue;
    }

    break;
  }

  return lines.join("\n").replace(/\s+$/u, "");
}

const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="mt-10 border-b border-zinc-200 pb-2 text-2xl font-semibold tracking-tight text-zinc-900">
      {children}
    </h2>
  ),
  p: ({ children }) => <p className="my-4 text-base leading-7 text-zinc-700">{children}</p>,
  ul: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-6 text-zinc-700">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 list-decimal space-y-2 pl-6 text-zinc-700">{children}</ol>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-4 hover:text-zinc-700"
    >
      {children}
    </a>
  ),
};

export default async function DocumentPage({ slug }: { slug: DocumentSlug }) {
  const meta = DOCUMENTS[slug];
  const markdownSource = await loadMarkdownBySlug(slug);
  const markdown = stripTrailingDocumentMetaFromMarkdown(
    normalizeMarkdown(markdownSource ?? ""),
  );

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
        {meta.title}
      </h1>
      <article className="prose prose-zinc mt-7 max-w-none leading-relaxed">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {markdown}
        </ReactMarkdown>
      </article>
      <p className="mt-12 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500">
        Дата редакции: {meta.updatedAt}
      </p>
    </main>
  );
}
