import Link from "next/link";
import { PageHead, Panel, Table } from "@/components/dash";
import { posts } from "@/lib/data/posts";
import { fmtDate } from "@/lib/queries";
import { DemoButton } from "../actions";
import { staff } from "../guard";

export const metadata = { title: "Blog" };

export default async function Content() {
  await staff("/admin/contenido");
  return (
    <>
      <PageHead title="Blog y guías" sub="Artículos para captar búsquedas informativas y enlazar a ofertas." action={<DemoButton label="Nuevo artículo" />} />
      <Panel>
        <Table head={["Título", "Categoría", "Fecha", "Ofertas enlazadas", ""]}>
          {posts.map((p) => (
            <tr key={p.slug}>
              <td className="px-5 py-3 font-medium">{p.title}</td>
              <td className="px-5 py-3 text-xs">{p.category}</td>
              <td className="px-5 py-3 text-xs">{fmtDate(p.date)}</td>
              <td className="px-5 py-3">{p.related?.length ?? 0}</td>
              <td className="px-5 py-3 text-right"><Link href={`/blog/${p.slug}`} target="_blank" className="text-xs font-semibold text-brand-600">Ver</Link></td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
