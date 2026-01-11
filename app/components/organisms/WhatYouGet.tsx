import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { FeatureCard } from "../molecules/FeatureCard";

export function WhatYouGet() {
  const benefits = [
    {
      icon: "Speed",
      title: "Save 10 Hours Per Week",
      description:
        "Automate repetitive tasks and focus on what matters most for your business growth",
    },
    {
      icon: "Growth",
      title: "Scale Without Limits",
      description:
        "Handle 10x the workload without hiring additional team members or resources",
    },
    {
      icon: "Insights",
      title: "Make Better Decisions",
      description:
        "Get actionable insights from your data to drive strategic business outcomes",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading level={2} className="mb-4">
            What You Get
          </Heading>
          <Text size="lg" color="muted">
            Real outcomes that transform your business operations
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <FeatureCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
