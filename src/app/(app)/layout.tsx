import type { Metadata } from "next";
import { Suspense } from "react";
import { PRIVATE_ROBOTS } from "@/lib/constants";
import { AppShell } from "@/components/app-shell";
import { AuthGuard } from "@/components/auth-guard";
import { PageLoader } from "@/components/ui";

export const metadata: Metadata = { robots: PRIVATE_ROBOTS };

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <Suspense fallback={<PageLoader />}>
        <AppShell>{children}</AppShell>
      </Suspense>
    </AuthGuard>
  );
}
