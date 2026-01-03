"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, Card } from "@/components/ui";
import { registerSchema, type RegisterInput } from "@/lib/auth/validation";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Registration failed");
        return;
      }

      // Redirect to dashboard on success
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-light-gray p-4">
      <Card className="max-w-xl w-full">
        <h1 className="text-2xl font-bold text-dark-slate mb-2">
          Create Your Account
        </h1>
        <p className="text-slate-gray mb-6">
          Register with your exclusive invite code
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Invite Code"
            type="text"
            placeholder="Enter your invite code"
            error={errors.inviteCode?.message}
            {...register("inviteCode")}
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Business Name"
            type="text"
            placeholder="Your Business Name"
            error={errors.businessName?.message}
            {...register("businessName")}
          />

          <Input
            label="Username"
            type="text"
            placeholder="yourbusiness (for catalog URL)"
            error={errors.username?.message}
            {...register("username")}
          />
          <p className="text-xs text-slate-gray -mt-2">
            Your catalog will be available at: /c/yourusername
          </p>

          <Input
            label="Password"
            type="password"
            placeholder="Create a strong password"
            error={errors.password?.message}
            {...register("password")}
          />
          <p className="text-xs text-slate-gray -mt-2">
            Must be at least 8 characters with uppercase, lowercase, and a number
          </p>

          {error && (
            <div className="bg-red-50 border border-error-red text-error-red px-4 py-3 rounded-input text-sm">
              {error}
            </div>
          )}

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-gray text-sm">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-primary-blue font-semibold hover:underline"
            >
              Login
            </a>
          </p>
        </div>
      </Card>
    </main>
  );
}
