import React from 'react';
import Icon from '../components/Icon';
import LegalSafetyPanel from '../components/LegalSafetyPanel';
import resourceLinks from '@content/ui/resources-links.json';

export default function Resources() {
  const primary = resourceLinks.filter((r) => r.type === 'primary');
  const secondary = resourceLinks.filter((r) => r.type === 'secondary');

  return (
    <div className="space-y-6 py-4">
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-sea-900 dark:text-sea-100">
        Resources & Policies
      </h1>

      <p className="text-sm text-gray-600 dark:text-gray-400">
        Official links for youth safety, media rights, and communication training. These open in a new tab.
      </p>

      {/* Primary resources */}
      <section>
        <h2 className="section-heading mb-3">Primary Resources</h2>
        <div className="space-y-2">
          {primary.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-center gap-3 hover:shadow-md transition-shadow group"
            >
              <div className="shrink-0 w-8 h-8 rounded-lg bg-sea-100 dark:bg-sea-800 flex items-center justify-center">
                <Icon name="link" size={16} className="text-sea-600 dark:text-sea-400" />
              </div>
              <span className="text-sm text-gray-800 dark:text-gray-200 group-hover:text-sea-600 dark:group-hover:text-sea-400 transition-colors">
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Secondary resources */}
      <section>
        <h2 className="section-heading mb-3">Additional Resources</h2>
        <div className="space-y-2">
          {secondary.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-center gap-3 hover:shadow-md transition-shadow group"
            >
              <div className="shrink-0 w-8 h-8 rounded-lg bg-sand-100 dark:bg-sand-900 flex items-center justify-center">
                <Icon name="link" size={16} className="text-sand-600 dark:text-sand-400" />
              </div>
              <span className="text-sm text-gray-800 dark:text-gray-200 group-hover:text-sea-600 dark:group-hover:text-sea-400 transition-colors">
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Printable downloads */}
      <section>
        <h2 className="section-heading mb-3">Printable Downloads</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <a href="/print/guide" target="_blank" className="card text-center hover:shadow-md transition-shadow">
            <Icon name="printer" size={24} className="mx-auto text-sea-500 mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Guide</span>
          </a>
          <a href="/print/checklist" target="_blank" className="card text-center hover:shadow-md transition-shadow">
            <Icon name="clipboard" size={24} className="mx-auto text-sea-500 mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">One-Page Checklist</span>
          </a>
          <a href="/print/certificate" target="_blank" className="card text-center hover:shadow-md transition-shadow">
            <Icon name="flag" size={24} className="mx-auto text-sea-500 mb-2" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Certificate</span>
          </a>
        </div>
      </section>

      {/* Legal & safety panel */}
      <LegalSafetyPanel />
    </div>
  );
}
