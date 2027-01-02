"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { RunnableCode } from "./RunnableCode";

type HastNode = { type: string; value?: string; children?: HastNode[]; properties?: { className?: unknown } };
const textOf = (n: HastNode): string => n.value ?? n.children?.map(textOf).join("") ?? "";

/**
 * Xavfsiz Markdown ko'rsatuvchi: xom HTML o'chirilgan (rehype-raw ishlatilmaydi),
 * react-markdown xavfli havolalarni (javascript: va h.k.) avtomatik tozalaydi.
 * Qo'llab-quvvatlanadi: sarlavhalar, ro'yxatlar, jadvallar, kod bloklari, $formula$.
 * `runnable`: ```python bloklarini sahifaning o'zida ishga tushirish mumkin.
 */
export function Markdown({ children, runnable = false }: { children: string; runnable?: boolean }) {
  return (
    <div className="prose-nv">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, [rehypeHighlight, { detect: true, ignoreMissing: true }]]}
        components={{
          a: ({ href, children }) => {
            const external = href?.startsWith("http");
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            );
          },
          pre: ({ node, children }) => {
            const code = node?.children[0] as HastNode | undefined;
            const cls = code?.properties?.className;
            if (runnable && code && Array.isArray(cls) && cls.includes("language-python"))
              return <RunnableCode code={textOf(code).trimEnd()}>{children}</RunnableCode>;
            return <pre tabIndex={0}>{children}</pre>;
          },
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt }) => <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" />,
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
