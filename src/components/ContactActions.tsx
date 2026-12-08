import type { ReactNode } from "react";
import type { EnquiryTopic } from "../data/contact";
import { whatsappUrl } from "../data/contact";

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="whatsapp-icon"
      viewBox="0 0 32 32"
      width={size}
      height={size}
    >
      <path
        fill="currentColor"
        d="M16.04 3.2A12.72 12.72 0 0 0 5.3 22.75L3.5 28.8l6.2-1.62a12.8 12.8 0 1 0 6.34-23.98Zm0 2.15a10.63 10.63 0 1 1-5.43 19.77l-.4-.24-3.68.96 1-3.57-.26-.42a10.57 10.57 0 0 1 8.77-16.5Zm-4.63 4.7c-.24 0-.62.09-.95.45-.32.36-1.24 1.21-1.24 2.96 0 1.74 1.27 3.43 1.45 3.67.18.23 2.5 3.81 6.05 5.35.85.36 1.5.58 2.02.75.85.27 1.62.23 2.23.14.68-.1 2.09-.86 2.39-1.68.3-.83.3-1.54.2-1.68-.08-.15-.32-.24-.68-.42-.35-.18-2.08-1.03-2.4-1.15-.33-.12-.57-.18-.8.18-.24.35-.93 1.15-1.14 1.38-.2.24-.41.27-.77.1-.35-.19-1.5-.56-2.86-1.77a10.7 10.7 0 0 1-1.98-2.46c-.2-.36-.02-.55.16-.73.16-.16.35-.41.53-.62.18-.2.24-.35.36-.59.11-.24.06-.44-.03-.62-.1-.18-.8-1.93-1.1-2.64-.29-.7-.58-.6-.8-.61h-.68Z"
      />
    </svg>
  );
}

export function WhatsAppLink({
  topic = "general",
  className = "button whatsapp-cta",
  children = "Chat with us on WhatsApp",
}: {
  topic?: EnquiryTopic;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href={whatsappUrl(topic)}
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon />
      <span>{children}</span>
    </a>
  );
}
