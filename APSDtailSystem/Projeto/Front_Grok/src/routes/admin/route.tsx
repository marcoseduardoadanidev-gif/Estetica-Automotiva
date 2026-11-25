import { Outlet, createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/aps/admin-shell";
import { Spinner } from "@/components/aps/ui";
import { useGuard } from "@/lib/aps/hooks";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user, ready } = useGuard("funcionario");
  if (!ready || !user) {
    return (
      <div className="min-h-screen bg-bg">
        <Spinner />
      </div>
    );
  }
  return (
    <AdminShell user={user}>
      <Outlet />
    </AdminShell>
  );
}
