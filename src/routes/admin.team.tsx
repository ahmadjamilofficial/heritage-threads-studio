import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  AdminBadge,
  AdminDangerButton,
  AdminField,
  AdminFrame,
  AdminInput,
  AdminPanel,
  AdminPrimaryButton,
  AdminSectionHeader,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { buildRobotsContent } from "@/lib/seo";

export const Route = createFileRoute("/admin/team")({
  head: () => ({
    meta: [
      { title: "Team & Admins | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: AdminTeamPage,
});

type AdminRow = { user_id: string; email: string | null; granted_at: string };

function AdminTeamPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [promoteEmail, setPromoteEmail] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [user, effectiveAdmin, loading, nav]);

  const loadAdmins = useCallback(async () => {
    const { data, error } = await supabase.rpc("admin_list_admins");
    if (error) {
      toast.error(error.message);
      return;
    }
    setAdmins((data as AdminRow[]) ?? []);
  }, []);

  useEffect(() => {
    if (effectiveAdmin) void loadAdmins();
  }, [effectiveAdmin, loadAdmins]);

  const handlePromote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoteEmail.trim()) return;
    setBusy(true);
    const { error } = await supabase.rpc("admin_promote_user_by_email", { _email: promoteEmail.trim() });
    setBusy(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(`Promoted ${promoteEmail} to admin`);
      setPromoteEmail("");
      await loadAdmins();
    }
  };

  const handleDemote = async (userId: string, email: string | null) => {
    if (!confirm(`Remove admin rights from ${email ?? "this user"}?`)) return;
    const { error } = await supabase.rpc("admin_demote_user", { _user_id: userId });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Admin rights removed");
      await loadAdmins();
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim() || newAdminPassword.length < 8) {
      toast.error("Enter an email and password of 8+ characters");
      return;
    }
    setBusy(true);
    // 1) create account via public sign-up
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: newAdminEmail.trim(),
      password: newAdminPassword,
      options: {
        emailRedirectTo: window.location.origin,
        data: { full_name: newAdminEmail.split("@")[0] },
      },
    });
    if (signUpError) {
      setBusy(false);
      toast.error(signUpError.message);
      return;
    }
    // 2) promote — works regardless of confirmation state (uses auth.users)
    const { error: promoteError } = await supabase.rpc("admin_promote_user_by_email", {
      _email: newAdminEmail.trim(),
    });
    setBusy(false);
    if (promoteError) {
      toast.error(`Account created but promotion failed: ${promoteError.message}`);
    } else {
      toast.success(
        signUpData.user?.confirmed_at
          ? `Admin ${newAdminEmail} created`
          : `Admin ${newAdminEmail} created — they must verify email before signing in`,
      );
      setNewAdminEmail("");
      setNewAdminPassword("");
      await loadAdmins();
    }
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ email: newEmail.trim() });
    setBusy(false);
    if (error) toast.error(error.message);
    else {
      toast.success("Confirmation sent to the new address");
      setNewEmail("");
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error("Password must be 8+ characters");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setBusy(false);
    if (error) toast.error(error.message);
    else {
      toast.success("Password updated");
      setNewPassword("");
    }
  };

  if (loading || !user || !effectiveAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa]">
        <div className="italic text-[#6b7280]">Loading…</div>
      </div>
    );
  }

  return (
    <AdminFrame
      title="Team & Admins"
      copy="Manage administrator accounts and your own credentials."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <div className="grid gap-5 xl:grid-cols-2">
        <AdminPanel title="My credentials">
          <div className="grid gap-5 p-5">
            <form onSubmit={handleUpdateEmail} className="grid gap-3">
              <AdminField label="Change email">
                <AdminInput
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder={user.email ?? ""}
                  autoComplete="email"
                />
              </AdminField>
              <AdminPrimaryButton disabled={busy}>Update email</AdminPrimaryButton>
            </form>
            <form onSubmit={handleUpdatePassword} className="grid gap-3 border-t border-[#eef0f2] pt-5">
              <AdminField label="Change password (min 8 chars)">
                <AdminInput
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                  autoComplete="new-password"
                />
              </AdminField>
              <AdminPrimaryButton disabled={busy}>Update password</AdminPrimaryButton>
            </form>
          </div>
        </AdminPanel>

        <AdminPanel title="Promote existing user">
          <form onSubmit={handlePromote} className="grid gap-3 p-5">
            <AdminField label="User email">
              <AdminInput
                type="email"
                value={promoteEmail}
                onChange={(e) => setPromoteEmail(e.target.value)}
                placeholder="user@example.com"
              />
            </AdminField>
            <p className="text-[11px] text-[#6b7280]">The user must already have an account on the site.</p>
            <AdminPrimaryButton disabled={busy}>Grant admin rights</AdminPrimaryButton>
          </form>
        </AdminPanel>

        <AdminPanel title="Create new admin account">
          <form onSubmit={handleCreateAdmin} className="grid gap-3 p-5">
            <AdminField label="Email">
              <AdminInput
                type="email"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                placeholder="new.admin@janjuatailors.com"
                autoComplete="off"
              />
            </AdminField>
            <AdminField label="Temporary password (min 8 chars)">
              <AdminInput
                type="password"
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                placeholder="Temporary password"
                autoComplete="off"
              />
            </AdminField>
            <p className="text-[11px] text-[#6b7280]">
              Creates a new account, sends a verification email, and grants admin rights immediately.
            </p>
            <AdminPrimaryButton disabled={busy}>Create admin</AdminPrimaryButton>
          </form>
        </AdminPanel>
      </div>

      <div className="mt-6">
        <AdminSectionHeader title="Current admins" />
        <AdminPanel>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#f9fafb] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b7280]">
                  <th className="border-b border-[#eef0f2] px-4 py-3">Email</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Granted</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Status</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {admins.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[12px] text-[#6b7280]">
                      No admins found yet.
                    </td>
                  </tr>
                ) : (
                  admins.map((row) => {
                    const isSelf = row.user_id === user.id;
                    return (
                      <tr key={row.user_id} className="text-[13px]">
                        <td className="border-b border-[#eef0f2] px-4 py-3 font-medium">{row.email ?? "—"}</td>
                        <td className="border-b border-[#eef0f2] px-4 py-3 text-[#6b7280]">
                          {new Date(row.granted_at).toLocaleDateString()}
                        </td>
                        <td className="border-b border-[#eef0f2] px-4 py-3">
                          {isSelf ? <AdminBadge tone="info">You</AdminBadge> : <AdminBadge tone="success">Admin</AdminBadge>}
                        </td>
                        <td className="border-b border-[#eef0f2] px-4 py-3 text-right">
                          {isSelf ? (
                            <span className="text-[11px] text-[#9ca3af]">—</span>
                          ) : (
                            <AdminDangerButton onClick={() => handleDemote(row.user_id, row.email)}>Remove</AdminDangerButton>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </AdminPanel>
      </div>
    </AdminFrame>
  );
}
