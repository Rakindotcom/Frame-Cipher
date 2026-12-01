'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    "question": "Do you build custom APIs, or just connect to existing ones?",
    "answer": "Both. We build custom REST and GraphQL APIs for applications and internal systems. We also integrate third-party APIs such as payment, CRM, ERP, banking, ecommerce, and other business services."
  },
  {
    "question": "What is the difference between API development and API integration?",
    "answer": "API development means building an API that exposes your application's data or functionality. API integration means connecting your application with an existing API provided by another system. Many projects require both."
  },
  {
    "question": "What happens if a third-party API changes or goes down?",
    "answer": "We cannot control changes or outages on another provider's system. However, we can build appropriate retry logic, timeout handling, monitoring, error handling, and recovery workflows to reduce the impact. Ongoing third-party API changes can be handled through maintenance support."
  },
  {
    "question": "Should we use REST or GraphQL?",
    "answer": "It depends on the application. REST is often a practical choice for conventional resource-based APIs. GraphQL can be useful when clients need flexible data queries through a defined schema. We choose the approach based on your data model, consumers, integration requirements, and long-term maintenance needs."
  },
  {
    "question": "Do you provide OpenAPI or Swagger documentation?",
    "answer": "Yes, where appropriate. Documentation can cover endpoints, authentication, parameters, request and response structures, and error behavior. The exact documentation format depends on the project."
  },
  {
    "question": "Can you build a public or partner API?",
    "answer": "Yes. We can design APIs for controlled access by customers, vendors, developers, or business partners. The implementation can include authentication, authorization, scopes, rate limits, versioning, and documentation."
  },
  {
    "question": "Can you modernize an existing API?",
    "answer": "Yes. We can review an existing API for architecture, documentation, security, performance, reliability, and maintainability. Depending on the system, we can refactor, optimize, document, version, or modernize parts of the existing implementation."
  },
  {
    "question": "Can you integrate local Bangladeshi payment systems like bKash or Nagad?",
    "answer": "Yes. bKash, Nagad, and similar local payment integrations can be part of API integration projects, alongside international payment platforms where the project requires them."
  },
  {
    "question": "How do you prevent duplicate API requests?",
    "answer": "For workflows where duplicate processing creates a problem, we can use appropriate idempotency patterns. This is especially useful for transaction and webhook workflows where the same event may be delivered more than once."
  },
  {
    "question": "How do you handle breaking API changes?",
    "answer": "We plan versioning and backward compatibility around the API's consumers. For third-party services, we monitor relevant changes when ongoing maintenance is included. For custom APIs, we can establish versioning and deprecation approaches so existing consumers have a controlled migration path."
  },
  {
    "question": "Do you work with clients outside Bangladesh?",
    "answer": "Yes. Framecipher is based in Dhaka and works with businesses in Bangladesh as well as clients in the US, UK, Australia, Canada, and UAE."
  }
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : defaultFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
