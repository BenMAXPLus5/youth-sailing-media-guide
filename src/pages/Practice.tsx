import React, { useState } from 'react';
import Timer from '../components/Timer';
import Recorder from '../components/Recorder';
import Stepper from '../components/Stepper';
import Icon from '../components/Icon';
import { getItem, setItem } from '../lib/storage';

interface SessionCheck {
  weekIndex: number;
  sessionIndex: number;
  completed: boolean;
}

const schedule = [
  {
    week: 'Week 1: Basics',
    sessions: [
      { label: 'Session A', description: 'On-the-record, key messages, 20-second recap.' },
      { label: 'Session B', description: 'Bridging phrases + rapid questions.' },
    ],
  },
  {
    week: 'Week 2: Tough Questions',
    sessions: [
      { label: 'Session A', description: "Don't repeat negative language; \"I don't know\" practice." },
      { label: 'Session B', description: 'Coach conflict role-play + debrief.' },
    ],
  },
  {
    week: 'Week 3: Social Media & Safety',
    sessions: [
      { label: 'Session A', description: 'Posting flowchart + privacy check + comment drill.' },
      { label: 'Session B', description: 'Write 2 posts (win day and tough day).' },
    ],
  },
  {
    week: 'Week 4: Crisis + Final Assessment',
    sessions: [
      { label: 'Session A', description: 'Crisis communication basics + practice statement.' },
      { label: 'Session B', description: 'Final simulation: mixed interview + post draft + feedback.' },
    ],
  },
];

export default function Practice() {
  const [completedSessions, setCompletedSessions] = useState<Set<string>>(
    () => new Set(getItem<string[]>('completedSessions', []))
  );

  const toggleSession = (key: string) => {
    setCompletedSessions((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      setItem('completedSessions', [...next]);
      return next;
    });
  };

  const totalSessions = schedule.reduce((sum, w) => sum + w.sessions.length, 0);
  const completedCount = completedSessions.size;

  return (
    <div className="space-y-6 py-4">
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-sea-900 dark:text-sea-100">
        Practice
      </h1>

      {/* Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-sea-800 dark:text-sea-200">Your progress</h2>
          <span className="text-sm text-gray-500">{completedCount}/{totalSessions} sessions</span>
        </div>
        <div className="w-full h-3 bg-gray-200 dark:bg-sea-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-sea-500 rounded-full transition-all"
            style={{ width: `${(completedCount / totalSessions) * 100}%` }}
          />
        </div>
      </div>

      {/* Schedule */}
      <section>
        <h2 className="section-heading mb-4">4-Week Practice Schedule</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          2 sessions per week, 20–40 minutes each. Check off as you complete them.
        </p>

        <div className="space-y-4">
          {schedule.map((week, wi) => (
            <div key={wi} className="card">
              <h3 className="font-semibold text-sea-700 dark:text-sea-300 mb-3">{week.week}</h3>
              <div className="space-y-2">
                {week.sessions.map((session, si) => {
                  const key = `${wi}-${si}`;
                  const done = completedSessions.has(key);
                  return (
                    <label
                      key={si}
                      className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        done
                          ? 'bg-sea-50 dark:bg-sea-900/50'
                          : 'bg-gray-50 dark:bg-sea-950 hover:bg-gray-100 dark:hover:bg-sea-900'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleSession(key)}
                        className="mt-0.5 rounded border-gray-300"
                      />
                      <div>
                        <p className={`text-sm font-medium ${done ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}>
                          {session.label}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{session.description}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice tools */}
      <section>
        <h2 className="section-heading mb-4">Practice Tools</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Timer defaultSeconds={20} label="20-second recap timer" />
          <Timer defaultSeconds={45} label="45-second interview timer" />
        </div>
      </section>

      {/* Recorder */}
      <section>
        <h2 className="section-heading mb-4">Record Your Practice</h2>
        <Recorder />
      </section>
    </div>
  );
}
