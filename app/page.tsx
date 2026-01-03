import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await getSession();

  // Redirect to dashboard if already logged in
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-light-gray p-4">
      <div className="card max-w-2xl w-full text-center p-6 md:p-8 lg:p-12">
        <h1 className="text-3xl font-bold text-dark-slate mb-4">
          Catalog PWA
        </h1>
        <p className="text-slate-gray mb-6">
          Offline-first product catalog for exhibitions and events
        </p>
        <div className="flex flex-col gap-3">
          <a
            href="/login"
            className="bg-primary-blue text-white px-6 py-3 rounded-button font-semibold hover:bg-blue-600 transition-colors"
          >
            Login
          </a>
          <a
            href="/register"
            className="bg-white border-2 border-primary-blue text-primary-blue px-6 py-3 rounded-button font-semibold hover:bg-blue-50 transition-colors"
          >
            Register
          </a>
        </div>
      </div>
    </main>
  );
}
