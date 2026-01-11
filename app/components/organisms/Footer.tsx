import { Text } from "../atoms/Text";

export function Footer() {
  const navigation = {
    product: ["Features", "Pricing", "Integrations", "API"],
    company: ["About", "Blog", "Careers", "Press"],
    resources: ["Documentation", "Help Center", "Contact", "Status"],
    legal: ["Privacy", "Terms", "Security", "Compliance"],
  };

  const socials = ["Twitter", "LinkedIn", "GitHub", "YouTube"];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <Text
              as="div"
              size="lg"
              weight="semibold"
              className="text-white mb-4"
            >
              YourSaaS
            </Text>
            <Text size="sm" className="text-gray-400">
              Modern solutions for modern teams
            </Text>
          </div>

          <div>
            <Text
              as="div"
              size="sm"
              weight="semibold"
              className="text-white mb-4"
            >
              Product
            </Text>
            <ul className="space-y-2">
              {navigation.product.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Text
              as="div"
              size="sm"
              weight="semibold"
              className="text-white mb-4"
            >
              Company
            </Text>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Text
              as="div"
              size="sm"
              weight="semibold"
              className="text-white mb-4"
            >
              Resources
            </Text>
            <ul className="space-y-2">
              {navigation.resources.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Text
              as="div"
              size="sm"
              weight="semibold"
              className="text-white mb-4"
            >
              Legal
            </Text>
            <ul className="space-y-2">
              {navigation.legal.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <Text size="sm" className="text-gray-400">
            © 2026 YourSaaS. All rights reserved.
          </Text>

          <div className="flex gap-6">
            {socials.map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
