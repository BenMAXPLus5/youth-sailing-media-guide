import React, { useState, useEffect, useCallback } from 'react';
import CoachRubricForm from '../components/CoachRubricForm';
import CsvImportExport from '../components/CsvImportExport';
import Icon from '../components/Icon';

interface Assessment {
  id: string;
  createdAt: string;
  sailorNickname: string;
  ageRange: string;
  scenarioId: string | null;
  keyMessages: number;
  brevity: number;
  bridging: number;
  accuracy: number;
  respect: number;
  safetyPrivacy: number;
  totalScore: number;
  notes: string | null;
}

export default function Dashboard() {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [pinRequired, setPinRequired] = useState(false);
  const [pin, setPin] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  const fetchAssessments = useCallback(async () => {
    try {
      const headers: Record<string, string> = {};
      if (pin) headers['x-coach-pin'] = pin;

      const res = await fetch('/api/assessments', { headers });
      if (res.status === 401) {
        setPinRequired(true);
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setAssessments(data.data || []);
      setAuthenticated(true);
    } catch {
      // Server might not be running in dev
    } finally {
      setLoading(false);
    }
  }, [pin]);

  useEffect(() => {
    fetchAssessments();
  }, [fetchAssessments]);

  const handleSubmitAssessment = async (scores: any) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (pin) headers['x-coach-pin'] = pin;

    const res = await fetch('/api/assessments', {
      method: 'POST',
      headers,
      body: JSON.stringify(scores),
    });
    if (res.ok) {
      fetchAssessments();
    } else {
      const data = await res.json();
      alert(data.error || 'Failed to save assessment');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this assessment?')) return;
    const headers: Record<string, string> = {};
    if (pin) headers['x-coach-pin'] = pin;

    await fetch(`/api/assessments/${id}`, { method: 'DELETE', headers });
    fetchAssessments();
  };

  // PIN gate
  if (pinRequired && !authenticated) {
    return (
      <div className="space-y-4 py-4 max-w-sm mx-auto">
        <h1 className="text-2xl font-display font-bold text-sea-900 dark:text-sea-100 text-center">
          Coach Dashboard
        </h1>
        <div className="card text-center">
          <Icon name="shield" size={32} className="mx-auto text-sea-500 mb-3" />
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Enter the coach PIN to access the dashboard.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchAssessments();
            }}
            className="flex gap-2"
          >
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Coach PIN"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-sea-700 bg-white dark:bg-sea-900 text-sm"
            />
            <button type="submit" className="btn-primary text-sm">Enter</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-4">
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-sea-900 dark:text-sea-100">
        Trainer Dashboard
      </h1>

      {/* Rubric form */}
      <CoachRubricForm onSubmit={handleSubmitAssessment} />

      {/* CSV tools */}
      <div className="card">
        <h2 className="font-semibold text-sea-800 dark:text-sea-200 mb-3">Import / Export</h2>
        <CsvImportExport onImportComplete={fetchAssessments} />
      </div>

      {/* Assessment list */}
      <section>
        <h2 className="section-heading mb-3">
          Assessments ({assessments.length})
        </h2>

        {loading ? (
          <p className="text-gray-500 text-sm">Loading...</p>
        ) : assessments.length === 0 ? (
          <div className="card text-center text-gray-500 dark:text-gray-400 py-8">
            <Icon name="clipboard" size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No assessments yet. Use the form above to create one.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {assessments.map((a) => (
              <div key={a.id} className="card flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-sea-800 dark:text-sea-200 truncate">
                      {a.sailorNickname || 'Sailor'}
                    </span>
                    <span className="text-xs text-gray-400">{a.ageRange}</span>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {[
                      { label: 'Key', value: a.keyMessages },
                      { label: 'Brev', value: a.brevity },
                      { label: 'Brdg', value: a.bridging },
                      { label: 'Acc', value: a.accuracy },
                      { label: 'Resp', value: a.respect },
                      { label: 'Safe', value: a.safetyPrivacy },
                    ].map((s) => (
                      <span
                        key={s.label}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-sea-800 text-gray-600 dark:text-gray-400"
                      >
                        {s.label}:{s.value}
                      </span>
                    ))}
                  </div>
                  {a.notes && (
                    <p className="text-xs text-gray-500 mt-1 truncate">{a.notes}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-lg font-bold text-sea-600 dark:text-sea-400">
                    {a.totalScore}/24
                  </span>
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="p-1.5 text-gray-400 hover:text-coral-500 transition-colors"
                    aria-label="Delete assessment"
                  >
                    <Icon name="x" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
