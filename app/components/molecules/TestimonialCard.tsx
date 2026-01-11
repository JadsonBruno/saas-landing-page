import { Text } from "../atoms/Text";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export function TestimonialCard({
  quote,
  name,
  role,
  company,
}: TestimonialCardProps) {
  return (
    <div className="flex flex-col gap-4 p-6 bg-white border border-gray-200 rounded-lg">
      <Text size="lg" color="default" className="italic">
        &ldquo;{quote}&rdquo;
      </Text>

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center font-bold text-gray-600">
          {name.charAt(0)}
        </div>
        <div>
          <Text size="base" weight="semibold" color="default">
            {name}
          </Text>
          <Text size="sm" color="muted">
            {role} at {company}
          </Text>
        </div>
      </div>
    </div>
  );
}
