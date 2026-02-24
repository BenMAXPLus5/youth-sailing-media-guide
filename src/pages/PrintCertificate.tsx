import React, { useState } from 'react';
import Icon from '../components/Icon';

export default function PrintCertificate() {
  const [name, setName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div className="max-w-2xl mx-auto py-8 print:py-0">
      {/* Form (hidden in print) */}
      <div className="no-print mb-8 card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-3">Customize Certificate</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Sailor nickname or first name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sailor A"
              maxLength={40}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-sea-700 bg-white dark:bg-sea-900 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-sea-700 bg-white dark:bg-sea-900 text-sm"
            />
          </div>
        </div>
        <button onClick={() => window.print()} className="btn-primary mt-4">
          <Icon name="printer" size={16} />
          Print certificate
        </button>
      </div>

      {/* Certificate */}
      <div className="border-4 border-sea-600 rounded-2xl p-8 sm:p-12 text-center bg-white">
        <div className="mb-4">
          <Icon name="sailboat" size={48} className="mx-auto text-sea-600" aria-hidden="false" />
        </div>

        <h1 className="text-3xl font-display font-bold text-sea-800 mb-2">
          Certificate of Completion
        </h1>

        <p className="text-gray-500 text-sm mb-6">Youth Sailing Media Training</p>

        <p className="text-lg text-gray-700 mb-1">This certifies that</p>

        <p className="text-2xl font-display font-bold text-sea-700 border-b-2 border-sea-300 inline-block px-8 pb-1 mb-6">
          {name || '________________________'}
        </p>

        <p className="text-gray-700 max-w-md mx-auto leading-relaxed mb-8">
          has successfully completed the Media Training and Communication Guide for Youth Sailors,
          demonstrating skills in interview communication, social media safety, crisis response, and
          youth protection awareness.
        </p>

        <div className="flex justify-center gap-12 text-sm text-gray-500">
          <div>
            <p className="border-t border-gray-300 pt-2 px-8">{date || 'Date'}</p>
          </div>
          <div>
            <p className="border-t border-gray-300 pt-2 px-8">Coach / Instructor</p>
          </div>
        </div>
      </div>
    </div>
  );
}
