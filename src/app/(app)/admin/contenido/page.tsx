import { redirect } from "next/navigation";

// The blog moved to Admin › Blog (editable engine).
export default function Content() {
  redirect("/admin/blog");
}
