import { getUser } from "@/lib/auth";
import { ProfileForm } from "./form";

export default async function Profile() {
  const user = (await getUser())!;
  // Preview demo users without a stored choice count as opted in (same as the Admin › Emails audience).
  return <ProfileForm name={user.name} email={user.email} city={user.city ?? ""} marketing={user.marketing ?? true} />;
}
