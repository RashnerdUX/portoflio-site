import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Policy({ content }: { content: string }) {
  return (
    <main className="grass-main grass-document">
      <p className="grass-eyebrow">Grass / The details</p>
      <article className="grass-policy">
        <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
      </article>
    </main>
  );
}
