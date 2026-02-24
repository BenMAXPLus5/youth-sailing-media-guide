import React from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import Icon from './Icon';

interface AccordionItem {
  id: string;
  title: string;
  children: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string;
}

export default function Accordion({ items, defaultOpen }: AccordionProps) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <Disclosure key={item.id} defaultOpen={item.id === defaultOpen}>
          {({ open }) => (
            <div className="card overflow-hidden" id={item.id}>
              <DisclosureButton className="flex w-full items-center justify-between gap-3 text-left py-1">
                <h3 className="text-base sm:text-lg font-semibold text-sea-800 dark:text-sea-200">
                  {item.title}
                </h3>
                <Icon
                  name="chevron-down"
                  size={20}
                  className={`shrink-0 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </DisclosureButton>
              <DisclosurePanel className="pt-3 text-gray-700 dark:text-gray-300 prose prose-sm dark:prose-invert max-w-none">
                {item.children}
              </DisclosurePanel>
            </div>
          )}
        </Disclosure>
      ))}
    </div>
  );
}
