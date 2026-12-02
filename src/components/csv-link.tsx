import { Download } from "lucide-react";

/** Plain link to a CSV route handler (a file download, not a page: next/link would try a client navigation). */
export function CsvLink({ href, children, className = "btn-ghost btn-sm" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} download className={className}>
      <Download className="size-3.5" /> {children}
    </a>
  );
}
