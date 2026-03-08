"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SignInButton } from "@/components/SignInButton";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (user) {
      router.replace("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (user) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <h1 className="text-2xl font-semibold text-gray-900">
        Automation Dashboard
      </h1>
      <p className="text-gray-600 text-center">
        Sign in to view your automation runs
      </p>
      <SignInButton />
    </div>
  );
}
