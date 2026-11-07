import type { Metadata } from "next";
import { VERIFICATION_COPY } from "@/lib/constants";
import { VerificationView } from "./verification-view";

export const metadata: Metadata = { title: `${VERIFICATION_COPY.title} · Jodiyaan` };

export default function VerificationPage() {
  return <VerificationView />;
}
