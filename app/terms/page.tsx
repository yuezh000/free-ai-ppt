import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-metadata";

export const metadata = legalMetadata("terms", "en");

export default function TermsPage() {
  return <LegalPage kind="terms" locale="en" />;
}
