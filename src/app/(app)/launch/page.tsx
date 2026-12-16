import type { Metadata } from "next";
import { LAUNCH_SUMMARY_COPY } from "@/lib/constants";
import { LaunchView } from "./launch-view";

export const metadata: Metadata = {
  title: LAUNCH_SUMMARY_COPY.title,
};

export default function LaunchPage() {
  return <LaunchView />;
}
