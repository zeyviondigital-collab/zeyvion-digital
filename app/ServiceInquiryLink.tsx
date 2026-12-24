"use client";

import type { ReactNode } from "react";

type ServiceInquiryLinkProps = {
  serviceName: string;
  className: string;
  children: ReactNode;
};

export function ServiceInquiryLink({ serviceName, className, children }: ServiceInquiryLinkProps) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("zeyvion:service-selected", { detail: serviceName }));
      }}
    >
      {children}
    </a>
  );
}
