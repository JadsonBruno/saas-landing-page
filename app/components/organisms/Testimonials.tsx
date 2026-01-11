import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";
import { TestimonialCard } from "../molecules/TestimonialCard";

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "This platform transformed how we work. We've saved countless hours and can focus on growing our business instead of managing operations.",
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechCorp",
    },
    {
      quote:
        "The best investment we made this year. Our team productivity increased by 3x and client satisfaction has never been higher.",
      name: "Michael Chen",
      role: "Operations Director",
      company: "Digital Agency",
    },
    {
      quote:
        "Simple, powerful, and intuitive. We were up and running in minutes, and the results speak for themselves.",
      name: "Emily Rodriguez",
      role: "Founder",
      company: "StartupCo",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading level={2} className="mb-4">
            Loved By Teams Everywhere
          </Heading>
          <Text size="lg" color="muted">
            See what our customers are saying
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              company={testimonial.company}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
