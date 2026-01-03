import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { Card } from "@/components/ui";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  // Get statistics
  const [productCount, user] = await Promise.all([
    prisma.product.count({
      where: { userId: session.userId, isActive: true },
    }),
    prisma.user.findUnique({
      where: { id: session.userId },
      select: { username: true, businessName: true },
    }),
  ]);

  const catalogUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/c/${user?.username}`;

  return (
    <div>
      <h1 className="text-3xl font-bold text-dark-slate mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <h3 className="text-slate-gray text-sm font-medium mb-2">
            Total Products
          </h3>
          <p className="text-3xl font-bold text-dark-slate">{productCount}</p>
        </Card>

        <Card>
          <h3 className="text-slate-gray text-sm font-medium mb-2">
            Catalog URL
          </h3>
          <a
            href={catalogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-blue hover:underline text-sm break-all"
          >
            /c/{user?.username}
          </a>
        </Card>

        <Card>
          <h3 className="text-slate-gray text-sm font-medium mb-2">
            Quick Actions
          </h3>
          <div className="flex flex-col gap-2">
            <a
              href="/dashboard/products/new"
              className="text-primary-blue hover:underline text-sm"
            >
              + Add Product
            </a>
            <a
              href="/dashboard/qr-card"
              className="text-primary-blue hover:underline text-sm"
            >
              Generate QR Card
            </a>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold text-dark-slate mb-4">
          Getting Started
        </h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="bg-primary-blue text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
              1
            </span>
            <div>
              <h3 className="font-semibold text-dark-slate">Add Products</h3>
              <p className="text-slate-gray text-sm">
                Start by adding your products with images and descriptions
              </p>
              <a
                href="/dashboard/products/new"
                className="text-primary-blue hover:underline text-sm inline-block mt-1"
              >
                Add your first product →
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="bg-primary-blue text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
              2
            </span>
            <div>
              <h3 className="font-semibold text-dark-slate">
                Generate QR Card
              </h3>
              <p className="text-slate-gray text-sm">
                Create a printable QR code card for your events
              </p>
              <a
                href="/dashboard/qr-card"
                className="text-primary-blue hover:underline text-sm inline-block mt-1"
              >
                Generate QR card →
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="bg-primary-blue text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
              3
            </span>
            <div>
              <h3 className="font-semibold text-dark-slate">
                Share Your Catalog
              </h3>
              <p className="text-slate-gray text-sm">
                Customers can access your catalog offline after the first visit
              </p>
              <a
                href={catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-blue hover:underline text-sm inline-block mt-1 break-all"
              >
                View your catalog →
              </a>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
