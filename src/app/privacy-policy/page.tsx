import LegalPage from "@/components/LegalPage";
import { info } from "@/data/info";
import { buildMetadata } from "@/data/seo";

export const metadata = buildMetadata("privacy");

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="January 1, 2027"
      intro={`This Privacy Policy explains how ${info.name} ("we", "us") collects, uses and protects information when you visit our website or contact us.`}
      sections={[
        { heading: "Information We Collect", body: [
          "Information you give us: your name, email address, phone number and the content of messages you send through our contact form.",
          "Information collected automatically: IP address, browser type, device information and pages visited, through server logs and cookies.",
        ]},
        { heading: "How We Use Your Information", body: [
          "To respond to your enquiries and provide quotes or services you request.",
          "To improve our website, prevent fraud and spam, and comply with legal obligations.",
        ]},
        { heading: "Cookies and Analytics", body: [
          "We may use cookies and similar technologies to understand how visitors use our site. You can disable cookies in your browser settings.",
        ]},
        { heading: "Sharing of Information", body: [
          "We do not sell your personal information. We may share it with service providers who help us operate the website or deliver services, or when required by law.",
        ]},
        { heading: "Data Retention and Security", body: [
          "We keep personal information only as long as needed for the purposes described above or as required by law, and we use reasonable measures to protect it.",
        ]},
        { heading: "Your Rights", body: [
          "Depending on where you live, you may have the right to access, correct or delete your personal information. Contact us using the details below.",
        ]},
        { heading: "Contact Us", body: [
          `${info.name}, ${info.address}`,
          `Email: ${info.email} | Phone: ${info.phone}`,
        ]},
      ]}
    />
  );
}