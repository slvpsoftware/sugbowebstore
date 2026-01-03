import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { Navigation } from "@/components/dashboard/Navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Get user data
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      username: true,
      businessName: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation username={user.username} businessName={user.businessName} />
      <main className="w-full px-6 md:px-12 lg:px-16 py-8">{children}</main>
    </div>
  );
}
