import { PageHead, Panel } from "@/components/dash";
import { PasswordForm } from "@/components/password-form";
import { requireRole } from "@/lib/auth";

export const metadata = { title: "Contraseña" };
export const dynamic = "force-dynamic";

export default async function PasswordPage() {
  const user = await requireRole(["colaborador", "empleado"], "/panel/contrasena");
  return (
    <>
      <PageHead title="Contraseña" sub={`Elige o cambia la contraseña de ${user.email}. Si la olvidas, en la página de acceso pide un enlace por email y vuelve aquí.`} />
      <Panel>
        <PasswordForm email={user.email} />
      </Panel>
    </>
  );
}
