import React from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import Icon from './Icon';

export default function LegalSafetyPanel() {
  return (
    <Disclosure>
      {({ open }) => (
        <div className="card border-coral-200 dark:border-coral-900">
          <DisclosureButton className="flex w-full items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-2">
              <Icon name="shield" size={20} className="text-coral-500" />
              <h3 className="font-semibold text-sea-900 dark:text-sea-100">
                Legal & Safety Notes
              </h3>
            </div>
            <Icon
              name="chevron-down"
              size={20}
              className={`shrink-0 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </DisclosureButton>
          <DisclosurePanel className="pt-4 space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <div className="p-3 bg-sand-50 dark:bg-sea-900 rounded-lg">
              <p className="font-medium mb-1">Under 13?</p>
              <p>You need a parent or guardian to say "OK" before this site can save or upload any of your data. We will ask for that before recording or uploading.</p>
            </div>
            <div className="p-3 bg-sand-50 dark:bg-sea-900 rounded-lg">
              <p className="font-medium mb-1">All minors</p>
              <p>Do not share your full name, exact location, travel plans, hotel info, injuries, or other sailors' private stories.</p>
            </div>
            <div className="p-3 bg-sand-50 dark:bg-sea-900 rounded-lg">
              <p className="font-medium mb-1">Accidents</p>
              <p>Do not guess, blame, or share names or videos. Point people to official updates.</p>
            </div>
            <div className="p-3 bg-sand-50 dark:bg-sea-900 rounded-lg">
              <p className="font-medium mb-1">Messages from adults</p>
              <p>Keep it open (group chat or copy a guardian), unless your program's rules say otherwise.</p>
            </div>
          </DisclosurePanel>
        </div>
      )}
    </Disclosure>
  );
}
