import { Icon } from "../atoms/Icon";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-start gap-4 p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
      <Icon name={icon} size="lg" />
      <div className="space-y-2">
        <Heading level={4}>{title}</Heading>
        <Text size="base" color="muted">
          {description}
        </Text>
      </div>
    </div>
  );
}
