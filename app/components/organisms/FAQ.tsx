import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { FAQItem } from "../molecules/FAQItem";

export function FAQ() {
  const faqs = [
    {
      question: "How does the free trial work?",
      answer:
        "You get full access to all features for 14 days. No credit card required. Cancel anytime.",
    },
    {
      question: "Can I change my plan later?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, and wire transfers for annual plans.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. We use bank-level encryption and comply with SOC 2, GDPR, and CCPA standards.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "Yes, we offer a 30-day money-back guarantee if you're not satisfied with our service.",
    },
    {
      question: "Can I integrate with my existing tools?",
      answer:
        "Yes, we offer native integrations with popular tools and a robust API for custom integrations.",
    },
    {
      question: "What kind of support do you provide?",
      answer:
        "All plans include email support. Professional and Enterprise plans get priority and dedicated support.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Heading level={2} className="mb-4">
            Frequently Asked Questions
          </Heading>
          <Text size="lg" color="muted">
            Everything you need to know about our platform
          </Text>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
