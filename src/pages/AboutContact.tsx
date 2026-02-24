import React from 'react';
import Icon from '../components/Icon';
import { clearAllLocalData } from '../lib/consent';

export default function AboutContact() {
  const handleClearData = () => {
    if (confirm('Delete all local data? This removes saved preferences, consent records, and cached content from your browser.')) {
      clearAllLocalData();
      alert('Local data cleared. The page will reload.');
      window.location.reload();
    }
  };

  const githubIssueUrl =
    'https://github.com/BenMAXPLus5/youth-sailing-media-guide/issues/new?title=Issue%20report&body=Please%20describe%20the%20issue%3A%0A%0A';

  return (
    <div className="space-y-6 py-4 max-w-2xl">
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-sea-900 dark:text-sea-100">
        About & Contact
      </h1>

      {/* About */}
      <section className="card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-2">About This Guide</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          The Youth Sailing Media Guide helps young sailors (ages 12–18) learn clear, safe, and respectful communication
          for interviews, social media, and challenging situations. It was designed to be used by any sailing community worldwide.
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-2">
          This is an open-source project. No personal information is collected by default.
        </p>
      </section>

      {/* Report an issue */}
      <section className="card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-2">Report an Issue</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Found a bug or have feedback? Open an issue on GitHub (no account info is shared).
        </p>
        <a
          href={githubIssueUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-sm inline-flex"
        >
          <Icon name="flag" size={16} />
          Report an issue on GitHub
        </a>
      </section>

      {/* Request help */}
      <section className="card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-2">Request Media Help</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          If you need help preparing for a media situation, talk to your coach or program leader first.
          They can connect you with the right support.
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 italic">
          This site does not provide direct media consulting. Use the guide and practice tools to build your skills.
        </p>
      </section>

      {/* Privacy & data */}
      <section className="card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-2">Your Data</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          This site stores preferences (dark mode, text size) and practice progress locally on your device.
          No data is sent to any server unless you choose to upload a recording.
        </p>
        <div className="flex flex-wrap gap-2">
          <button onClick={handleClearData} className="btn-danger text-sm">
            <Icon name="x" size={16} />
            Delete my local data
          </button>
          <a href="/resources" className="btn-secondary text-sm">
            <Icon name="shield" size={16} />
            View privacy policy
          </a>
        </div>
      </section>

      {/* Delete uploaded recordings */}
      <section className="card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-2">Delete Uploaded Clips</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          If you uploaded any practice recordings, you can request their deletion here.
          Recordings are automatically deleted after the retention period (default: 30 days).
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500">
          To delete specific uploads, contact your coach or site administrator.
        </p>
      </section>
    </div>
  );
}
