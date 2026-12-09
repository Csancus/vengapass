import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";
import { getUser } from "@/lib/auth";
import { ProfileForm } from "./form";

export async function generateMetadata({ params }: PageProps<"/[lang]/mi-cuenta/perfil">): Promise<Metadata> {
  return privateMeta("profile", (await params).lang as Lang, { robots: { index: false } });
}

export default async function Profile() {
  const user = (await getUser())!;
  // Preview demo users without a stored choice count as opted in (same as the Admin › Emails audience).
  return <ProfileForm name={user.name} email={user.email} city={user.city ?? ""} marketing={user.marketing ?? true} />;
}
