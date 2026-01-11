import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { FeatureCard } from "../molecules/FeatureCard";

export function Features() {
  const features = [
    {
      icon: "Auto",
      title: "Smart Automation",
      description:
        "Automate workflows and eliminate manual tasks with intelligent rules",
    },
    {
      icon: "Team",
      title: "Real-time Collaboration",
      description:
        "Work together seamlessly with your team from anywhere in the world",
    },
    {
      icon: "Data",
      title: "Advanced Analytics",
      description:
        "Track performance with detailed reports and actionable metrics",
    },
    {
      icon: "Lock",
      title: "Enterprise Security",
      description:
        "Bank-level encryption and compliance with industry standards",
    },
    {
      icon: "API",
      title: "Powerful API",
      description:
        "Integrate with your existing tools and build custom workflows",
    },
    {
      icon: "Support",
      title: "24/7 Support",
      description:
        "Get help whenever you need it from our dedicated support team",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading level={2} className="mb-4">
            Features You&apos;ll Love
          </Heading>
          <Text size="lg" color="muted">
            Everything you need to run your business efficiently
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
