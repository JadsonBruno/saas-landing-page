import { Icon } from "../atoms/Icon";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

export function ForWho() {
  const audiences = [
    {
      icon: "Startup",
      title: "Startups",
      description:
        "Move fast and validate ideas without building everything from scratch",
    },
    {
      icon: "Agency",
      title: "Agencies",
      description:
        "Deliver more client projects while maintaining quality and profitability",
    },
    {
      icon: "Enterprise",
      title: "Enterprises",
      description:
        "Modernize operations and integrate seamlessly with existing tools",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading level={2} className="mb-4">
            Built For Teams Like Yours
          </Heading>
          <Text size="lg" color="muted">
            Trusted by innovative companies across industries
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="flex justify-center">
                <Icon name={audience.icon} size="xl" />
              </div>
              <Heading level={4}>{audience.title}</Heading>
              <Text size="base" color="muted">
                {audience.description}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
