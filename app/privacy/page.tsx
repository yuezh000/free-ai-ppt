import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-metadata";

export const metadata = legalMetadata("privacy", "en");

export default function PrivacyPage() {
  return <LegalPage kind="privacy" locale="en" />;
}
