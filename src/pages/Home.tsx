import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const quickActions = [
  { to: '/practice', label: 'Start an interview practice', icon: 'mic' as const, color: 'bg-sea-100 dark:bg-sea-800 text-sea-700 dark:text-sea-300' },
  { to: '/scenarios#scripts', label: 'Copy a post-race script', icon: 'copy' as const, color: 'bg-sand-100 dark:bg-sand-900 text-sand-700 dark:text-sand-400' },
  { to: '/print/checklist', label: 'Open checklist', icon: 'clipboard' as const, color: 'bg-coral-100 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300' },
  { to: '/guide#core-principles', label: 'Learn the 3 key messages', icon: 'book' as const, color: 'bg-sea-100 dark:bg-sea-800 text-sea-700 dark:text-sea-300' },
];

export default function Home() {
  return (
    <div className="space-y-8 py-4">
      {/* Hero */}
      <section className="text-center space-y-4 py-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-sea-100 dark:bg-sea-800 mb-2">
          <Icon name="sailboat" size={40} className="text-sea-600 dark:text-sea-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-sea-900 dark:text-sea-100">
          Youth Sailing<br />Media Guide
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Learn to speak clearly, post safely, and handle tough questions — on and off the water.
        </p>
      </section>

      {/* Quick actions */}
      <section aria-label="Quick actions">
        <h2 className="section-heading mb-4">Get started</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="card flex items-center gap-3 hover:shadow-md transition-shadow"
            >
              <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`}>
                <Icon name={action.icon} size={20} />
              </div>
              <span className="font-medium text-sm text-gray-800 dark:text-gray-200">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Three key things */}
      <section className="card bg-sea-50 dark:bg-sea-900/50 border-sea-200 dark:border-sea-800">
        <h2 className="section-heading mb-3">Three things to remember</h2>
        <ol className="space-y-2">
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-sea-600 text-white flex items-center justify-center text-sm font-bold">1</span>
            <span className="text-sm text-gray-700 dark:text-gray-300">Know your 2–3 key messages before any interview.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-sea-600 text-white flex items-center justify-center text-sm font-bold">2</span>
            <span className="text-sm text-gray-700 dark:text-gray-300">Answer the question, then bridge back to your message.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 rounded-full bg-sea-600 text-white flex items-center justify-center text-sm font-bold">3</span>
            <span className="text-sm text-gray-700 dark:text-gray-300">Stay calm, kind, and factual — especially online or in a crisis.</span>
          </li>
        </ol>
      </section>

      {/* Navigation hints */}
      <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Link to="/guide" className="card text-center hover:shadow-md transition-shadow">
          <Icon name="book" size={24} className="mx-auto text-sea-500 mb-1" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Full Guide</span>
        </Link>
        <Link to="/scenarios" className="card text-center hover:shadow-md transition-shadow">
          <Icon name="play" size={24} className="mx-auto text-sea-500 mb-1" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Scenarios</span>
        </Link>
        <Link to="/practice" className="card text-center hover:shadow-md transition-shadow">
          <Icon name="mic" size={24} className="mx-auto text-sea-500 mb-1" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Practice</span>
        </Link>
        <Link to="/resources" className="card text-center hover:shadow-md transition-shadow">
          <Icon name="link" size={24} className="mx-auto text-sea-500 mb-1" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Resources</span>
        </Link>
        <Link to="/dashboard" className="card text-center hover:shadow-md transition-shadow">
          <Icon name="chart" size={24} className="mx-auto text-sea-500 mb-1" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Dashboard</span>
        </Link>
        <Link to="/about" className="card text-center hover:shadow-md transition-shadow">
          <Icon name="info" size={24} className="mx-auto text-sea-500 mb-1" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">About</span>
        </Link>
      </section>
    </div>
  );
}
