import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: `Resume — ${PROFILE.name}`,
  description: `Interactive styled and ATS-friendly resume of ${PROFILE.name} — ${PROFILE.tagline}.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
