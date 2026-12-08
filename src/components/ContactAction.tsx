import {
  whatsappHref,
  type EnquiryContext,
  type EnquiryTopic,
} from "../data/contact";
export function ContactAction({
  topic = "general",
  children = "Ask the SHE.AI team",
  context,
  className = "button",
}: {
  topic?: EnquiryTopic;
  context?: EnquiryContext;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={whatsappHref(topic, context)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
