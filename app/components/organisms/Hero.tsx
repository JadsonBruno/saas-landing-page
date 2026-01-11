import { Button } from "../atoms/Button";
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <Heading level={1}>The Modern Solution for Your Business</Heading>

          <Text size="xl" color="muted" className="max-w-2xl mx-auto">
            Streamline your workflow, boost productivity, and grow faster with
            our powerful platform
          </Text>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="primary" size="lg">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>

          <div className="pt-12">
            <div className="bg-gray-200 rounded-lg h-64 md:h-96 flex items-center justify-center">
              <Text size="lg" color="muted">
                Product Demo / Screenshot
              </Text>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
