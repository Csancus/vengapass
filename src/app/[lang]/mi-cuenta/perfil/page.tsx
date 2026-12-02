import { getUser } from "@/lib/auth";
import { ProfileForm } from "./form";

export default async function Profile() {
  const user = (await getUser())!;
  return <ProfileForm name={user.name} email={user.email} city={user.city ?? ""} />;
}
