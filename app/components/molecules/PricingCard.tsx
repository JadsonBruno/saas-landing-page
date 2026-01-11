import { Button } from "../atoms/Button";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
}

export function PricingCard({
  name,
  price,
  period,
  features,
  highlighted = false,
  ctaText = "Get Started",
}: PricingCardProps) {
  return (
    <div
      className={`flex flex-col p-8 rounded-lg border-2 ${
        highlighted ? "border-blue-600 shadow-xl" : "border-gray-200"
      }`}
    >
      <div className="mb-6">
        <Text size="lg" weight="semibold" color="muted" className="mb-2">
          {name}
        </Text>
        <div className="flex items-baseline gap-2 mb-1">
          <Heading level={2}>{price}</Heading>
          <Text size="base" color="muted">
            /{period}
          </Text>
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">✓</span>
            <Text size="base" color="default">
              {feature}
            </Text>
          </li>
        ))}
      </ul>

      <Button
        variant={highlighted ? "primary" : "outline"}
        size="lg"
        className="w-full"
      >
        {ctaText}
      </Button>
    </div>
  );
}
