import { LEGAL_DATE } from "@/content/legal";
import { PageHeader } from "@/components/ui/States";

export function LegalPage({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Huquqiy ma'lumot" title={title} text={text} />
      <div className="container-page max-w-3xl py-14">
        <p className="mb-6 text-sm text-muted">Kuchga kirgan sana: {LEGAL_DATE}</p>
        <div className="prose-nv">{children}</div>
      </div>
    </>
  );
}
