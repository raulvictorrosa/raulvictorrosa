import { Mail } from 'lucide-react';

import { BrandIcon } from '@/components/brand-icons';
import { Button } from '@/components/ui/button';

const links = [
  { href: 'https://www.linkedin.com/in/raulvictorrosa', label: 'LinkedIn' },
  { href: 'https://github.com/raulvictorrosa', label: 'GitHub' },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t pt-8 pb-12">
      <div className="wrap">
        <h2 className="m-0 text-[1.3rem] wide:m-0">Want to talk about frontend?</h2>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <a href="mailto:raulvictorrosa@gmail.com">
              <Mail aria-hidden="true" />
              Email me
            </a>
          </Button>
          {links.map((link) => (
            <Button key={link.href} asChild variant="outline">
              <a href={link.href}>
                <BrandIcon name={link.label} />
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
