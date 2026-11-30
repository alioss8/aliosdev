import { Download } from "lucide-react";

/** public/ altındaki hazır CV PDF'ini indirir. */
export const cvPdfPath = "/Ali-Osman-Ilik-CV.pdf";

export function DownloadCvButton({ label }: { label: string }) {
  return (
    <a
      href={cvPdfPath}
      download
      className="focus-visible:ring-foreground/40 flex w-fit items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none print:hidden dark:border-white/15 dark:hover:bg-white/8"
    >
      <Download size={16} />
      {label}
    </a>
  );
}
