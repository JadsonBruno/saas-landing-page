import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { PricingCard } from "../molecules/PricingCard";

export function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "month",
      features: [
        "Up to 5 team members",
        "10 GB storage",
        "Basic analytics",
        "Email support",
        "Core features",
      ],
    },
    {
      name: "Professional",
      price: "$79",
      period: "month",
      features: [
        "Up to 20 team members",
        "100 GB storage",
        "Advanced analytics",
        "Priority support",
        "All core features",
        "API access",
        "Custom integrations",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "$199",
      period: "month",
      features: [
        "Unlimited team members",
        "Unlimited storage",
        "Custom analytics",
        "Dedicated support",
        "All features",
        "Advanced API",
        "SLA guarantee",
        "Custom contracts",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading level={2} className="mb-4">
            Simple, Transparent Pricing
          </Heading>
          <Text size="lg" color="muted">
            Choose the plan that fits your needs. No hidden fees.
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              name={plan.name}
              price={plan.price}
              period={plan.period}
              features={plan.features}
              highlighted={plan.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
