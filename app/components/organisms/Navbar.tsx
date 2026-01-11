import { Button } from "../atoms/Button";
import { Text } from "../atoms/Text";
import { NavItem } from "../molecules/NavItem";

export function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-12">
            <Text as="span" size="lg" weight="semibold" color="default">
              YourSaaS
            </Text>

            <div className="hidden md:flex items-center gap-8">
              <NavItem href="#features">Features</NavItem>
              <NavItem href="#pricing">Pricing</NavItem>
              <NavItem href="#testimonials">Testimonials</NavItem>
              <NavItem href="#faq">FAQ</NavItem>
            </div>
          </div>

          <Button variant="primary" size="sm">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
}
