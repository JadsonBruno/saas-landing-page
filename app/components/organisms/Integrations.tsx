import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

export function Integrations() {
  const integrations = [
    "Slack",
    "Stripe",
    "Zapier",
    "Google",
    "Salesforce",
    "HubSpot",
    "Mailchimp",
    "Notion",
    "Airtable",
    "Asana",
    "Trello",
    "GitHub",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heading level={2} className="mb-4">
            Integrates With Your Tools
          </Heading>
          <Text size="lg" color="muted">
            Connect seamlessly with the tools you already use
          </Text>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg h-24 flex items-center justify-center border border-gray-200 hover:border-blue-300 transition-colors"
            >
              <Text size="base" weight="semibold" color="muted">
                {integration}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
