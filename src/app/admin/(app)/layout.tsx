import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { AdminNav } from "@/components/admin/AdminNav";
import { LivePoll } from "@/components/admin/LivePoll";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [pending, unread] = await Promise.all([
    db.booking.count({ where: { status: "NOUVELLE" } }),
    db.contactMessage.count({ where: { read: false } }),
  ]);
  return (
    <div className="min-h-dvh lg:pl-60 print:pl-0">
      <AdminNav pending={pending} unread={unread} />
      <main className="mx-auto max-w-[1400px] px-4 pb-28 pt-6 sm:px-6 lg:pb-12 lg:pt-8">{children}</main>
      <LivePoll initial={pending} />
    </div>
  );
}
