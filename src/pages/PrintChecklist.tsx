import React from 'react';

export default function PrintChecklist() {
  return (
    <div className="max-w-2xl mx-auto py-8 print:py-0">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-display font-bold">Youth Sailing Media Guide</h1>
        <h2 className="text-lg text-gray-600">Quick-Reference Checklist</h2>
      </div>

      <div className="space-y-5 text-sm">
        <section>
          <h3 className="font-bold text-sea-700 border-b border-gray-300 pb-1 mb-2">Before an Interview</h3>
          <ul className="space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Ask: "Is this approved by my coach/parent/event media desk?"</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Pick 2–3 key messages.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Breathe. Slow down.</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-sea-700 border-b border-gray-300 pb-1 mb-2">During an Interview</h3>
          <ul className="space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Speak in 1–2 short sentences.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> If you don't know: say so. Don't guess.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Don't speak for others. Redirect.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Use one bridge phrase.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Avoid "no comment." Say what you can, safely.</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-sea-700 border-b border-gray-300 pb-1 mb-2">After an Interview</h3>
          <ul className="space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Tell your coach/parent what you were asked (especially if it felt weird).</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-sea-700 border-b border-gray-300 pb-1 mb-2">Before You Post</h3>
          <ul className="space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Pause. If emotional, wait.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Check: no private location, no injury details, no minors without permission.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Write: 1 fact + 1 lesson + 1 thank you.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> If you hesitate, don't post.</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-coral-600 border-b border-gray-300 pb-1 mb-2">If Something Serious Happens</h3>
          <ul className="space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Safety first.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Be kind. Don't guess.</li>
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Point to official updates.</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-coral-600 border-b border-gray-300 pb-1 mb-2">If an Adult Messages You Privately</h3>
          <ul className="space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-400">&#9744;</span> Add a parent/guardian or move to an approved channel.</li>
          </ul>
        </section>
      </div>

      <div className="mt-8 text-center text-xs text-gray-400 border-t pt-4">
        Youth Sailing Media Guide — youthsailingmediaguide.com
      </div>

      {/* Print button (hidden in print) */}
      <div className="mt-6 text-center no-print">
        <button onClick={() => window.print()} className="btn-primary">
          Print this checklist
        </button>
      </div>
    </div>
  );
}
