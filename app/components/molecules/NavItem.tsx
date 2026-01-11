import { Text } from "../atoms/Text";

interface NavItemProps {
  href: string;
  children: string;
}

export function NavItem({ href, children }: NavItemProps) {
  return (
    <a href={href} className="hover:text-blue-600 transition-colors">
      <Text as="span" size="base" weight="medium" color="default">
        {children}
      </Text>
    </a>
  );
}
