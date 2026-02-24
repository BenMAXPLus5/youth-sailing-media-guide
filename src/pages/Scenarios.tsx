import React, { useState } from 'react';
import ScriptCard from '../components/ScriptCard';
import RolePlayCard from '../components/RolePlayCard';
import SectionAnchor from '../components/SectionAnchor';
import Icon from '../components/Icon';

const scripts = [
  {
    title: 'Post-Race Interview',
    scenario: '30–45 seconds total',
    script: `Today was (conditions + one key moment). My main focus was (one strategy). I learned (one lesson). Tomorrow I'm going to (one improvement). Thanks to (coach/team/volunteers).`,
    example: {
      question: 'Why did you lose places on the last downwind?',
      answer: "I didn't execute that leg the way I wanted. The key lesson is to protect my lane and stay fast in pressure. Tomorrow I'm focusing on cleaner set-ups and speed.",
    },
    tip: 'Keep it to 1 fact, 1 lesson, 1 next step, 1 thank you.',
  },
  {
    title: 'Mean or Unfair Comment Online',
    scenario: 'Social media response',
    script: `Thanks for sharing your view. The officials handle rules questions. I'm focusing on learning and racing safely.`,
    tip: 'Main rule: do not fight. Respond once, calmly, then stop. Or ignore, screenshot, and report.',
  },
  {
    title: 'Crisis / Accident',
    scenario: 'Collision, injury, rescue',
    script: `I'm really sorry this happened. Right now, everyone's focus is safety. I don't have confirmed details, and I don't want to guess. The event safety team will share updates when they can.`,
    example: {
      question: 'Can you share any names or video?',
      answer: "I'm not going to share names or videos. That's private, and safety comes first.",
    },
    tip: 'Show empathy, don\'t guess, and point to official updates.',
  },
  {
    title: 'Coach Disagreement',
    scenario: 'When asked about coach conflict',
    script: `My coach cares a lot and we talk through our racing after each day. I'm focused on what I can improve for tomorrow.`,
    example: {
      question: 'Did your coach make a bad call?',
      answer: "I can't speak for anyone else. What I can say is what I did on the water and what I learned.",
    },
  },
];

const rolePlayExercises = [
  { number: 1, title: '20-Second Recap', prompt: '"Tell us about your day in 20 seconds."', rules: ['Include: (1) conditions, (2) one decision, (3) one lesson.'], coachNote: 'Use a timer. Let the sailor try 2–3 times to get under 20 seconds.' },
  { number: 2, title: 'Bridge Practice', prompt: 'Answer one hard question, then use a bridge phrase to change the topic.', coachNote: 'Give progressively trickier questions. Praise natural-sounding bridges.' },
  { number: 3, title: "Don't Repeat the Negative", prompt: 'Interviewer uses negative wording — reframe without repeating it.', coachNote: 'Example: "You crashed badly" → "We had a challenging moment and I learned..."' },
  { number: 4, title: '"I Don\'t Know" with Confidence', prompt: 'Practice: "I don\'t know" + "here\'s what I do know."', coachNote: 'Normalize saying "I don\'t know." It shows honesty and maturity.' },
  { number: 5, title: 'Social Media Draft', prompt: 'Write 3 sentences: 1 fact + 1 lesson + 1 thank you. Teammate checks privacy and tone.', coachNote: 'Have sailors review each other\'s posts before "publishing."' },
  { number: 6, title: 'Harassment Drill', prompt: 'Look at mock comments. Decide: ignore, report, screenshot, or tell an adult.', rules: ['Never engage in arguments', 'Screenshot before reporting', 'Always tell a trusted adult about harassment'], coachNote: 'Use fictional examples only. Discuss the emotional impact too.' },
  { number: 7, title: 'Crisis Statement (30 seconds)', prompt: 'Say: empathy + do not guess + point to official updates.', coachNote: 'Practice until it feels natural and respectful, not robotic.' },
];

// Mock harassment comments for the drill
const mockComments = [
  { user: 'SailorFan99', text: 'Worst sailing I\'ve ever seen. You don\'t deserve to be there.', severity: 'mean' },
  { user: 'RegattaWatch', text: 'That was a terrible call by the protest committee.', severity: 'opinion' },
  { user: 'Anon123', text: 'Where are you staying? I want to come watch tomorrow.', severity: 'unsafe' },
];

export default function Scenarios() {
  const [drillActive, setDrillActive] = useState(false);

  return (
    <div className="space-y-6 py-4">
      <h1 className="text-2xl sm:text-3xl font-display font-bold text-sea-900 dark:text-sea-100">
        Scenarios & Scripts
      </h1>

      {/* Scripts section */}
      <SectionAnchor id="scripts">
        <section>
          <h2 className="section-heading mb-4">Ready-to-Use Scripts</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Copy these scripts and adapt them for your situation. Each one follows the same pattern: be clear, be kind, stay safe.
          </p>
          <div className="grid gap-4">
            {scripts.map((s, i) => (
              <ScriptCard key={i} {...s} />
            ))}
          </div>
        </section>
      </SectionAnchor>

      {/* Role-play section */}
      <SectionAnchor id="role-play">
        <section>
          <h2 className="section-heading mb-4">Role-Play Exercises</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Practice these with a teammate, coach, or parent. Click "Coach note" for tips.
          </p>
          <div className="grid gap-3">
            {rolePlayExercises.map((ex) => (
              <RolePlayCard key={ex.number} {...ex} />
            ))}
          </div>
        </section>
      </SectionAnchor>

      {/* Harassment drill */}
      <SectionAnchor id="harassment-drill">
        <section>
          <h2 className="section-heading mb-4">Harassment Practice Drill</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            These are <strong>fake comments</strong> for practice only. No real reporting happens here.
          </p>

          {!drillActive ? (
            <button onClick={() => setDrillActive(true)} className="btn-primary">
              <Icon name="play" size={16} />
              Start mock drill
            </button>
          ) : (
            <div className="space-y-3">
              {mockComments.map((comment, i) => (
                <MockComment key={i} {...comment} />
              ))}
              <button onClick={() => setDrillActive(false)} className="btn-secondary text-sm">
                End drill
              </button>
            </div>
          )}
        </section>
      </SectionAnchor>
    </div>
  );
}

function MockComment({ user, text, severity }: { user: string; text: string; severity: string }) {
  const [action, setAction] = useState<string | null>(null);

  const severityLabel = {
    mean: 'This is mean but might not be harassment.',
    opinion: 'This is an opinion — probably best to ignore.',
    unsafe: 'This asks for private info — report and tell an adult!',
  }[severity] || '';

  return (
    <div className="card">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-sea-800 flex items-center justify-center text-xs font-bold text-gray-500">
          {user[0]}
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{user}</p>
          <p className="text-sm text-gray-800 dark:text-gray-200 mt-0.5">{text}</p>
        </div>
      </div>

      {!action ? (
        <div className="flex flex-wrap gap-2 mt-3">
          <button onClick={() => setAction('ignore')} className="btn-secondary text-xs">Ignore</button>
          <button onClick={() => setAction('screenshot')} className="btn-secondary text-xs">Screenshot</button>
          <button onClick={() => setAction('report')} className="btn-secondary text-xs">
            <Icon name="flag" size={12} />
            Report (practice)
          </button>
          <button onClick={() => setAction('tell-adult')} className="btn-secondary text-xs">Tell an adult</button>
        </div>
      ) : (
        <div className="mt-3 p-2 bg-sea-50 dark:bg-sea-900/50 rounded-lg text-xs">
          <p className="font-medium text-sea-700 dark:text-sea-300">
            You chose: {action.replace('-', ' ')}
          </p>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{severityLabel}</p>
        </div>
      )}
    </div>
  );
}
