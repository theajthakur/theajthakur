import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { highlight } from "sugar-high";

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([\w-]{11})/);
  return m?.[1] || null;
}

/** Server-rendered markdown: crawlers get the full article HTML, readers get zero extra JS. */
export function Markdown({ content }: { content: string }) {
  return (
    <div className="prose-v">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          a: ({ href = "", children }) => {
            const id = youtubeId(href);
            const text = typeof children === "string" ? children : Array.isArray(children) ? children.join("") : "";
            // A bare YouTube link on its own becomes an embed, as on the old site.
            if (id && (text === href || !text)) {
              return (
                <span className="embed block">
                  <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title="YouTube video" loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </span>
              );
            }
            const external = /^https?:\/\//.test(href);
            return <a href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{children}</a>;
          },
          table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={typeof src === "string" ? src : ""} alt={alt || ""} loading="lazy" decoding="async" />
          ),
          code: ({ className, children }) => {
            const code = String(children ?? "");
            const block = /language-/.test(className || "") || code.includes("\n");
            if (!block) return <code>{children}</code>;
            return <code className={className} dangerouslySetInnerHTML={{ __html: highlight(code.replace(/\n$/, "")) }} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
