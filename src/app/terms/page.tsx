import LegalPage from "@/components/LegalPage";
import { info } from "@/data/info";
import { buildMetadata } from "@/data/seo";

export const metadata = buildMetadata("terms");

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="January 1, 2027"
      intro={`By accessing this website or using the services of ${info.name}, you agree to these Terms of Service. If you do not agree, please do not use the site.`}
      sections={[
        { heading: "Use of the Website", body: [
          "You agree to use the site only for lawful purposes and not to interfere with its operation or submit false or misleading information.",
        ]},
        { heading: "Services and Quotes", body: [
          "Descriptions of services on this site are for general information. Specific services, prices and timelines are confirmed in a written quote or agreement, which takes priority.",
        ]},
        { heading: "Intellectual Property", body: [
          `All text, images, logos and design on this site belong to ${info.name} or its licensors and may not be copied or reused without written permission.`,
        ]},
        { heading: "Limitation of Liability", body: [
          "To the fullest extent permitted by law, we are not liable for indirect or consequential losses arising from your use of this website.",
        ]},
        { heading: "Third-Party Links", body: [
          "Our site may link to third-party websites. We do not control and are not responsible for their content or privacy practices.",
        ]},
        { heading: "Changes to These Terms", body: [
          "We may update these terms from time to time. Continued use of the site means you accept the updated terms.",
        ]},
        { heading: "Governing Law and Contact", body: [
          `These terms are governed by the laws of [your state/country]. Questions can be sent to ${info.email}.`,
        ]},
      ]}
    />
  );
}