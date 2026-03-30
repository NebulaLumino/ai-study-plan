'use client';

import { useState } from 'react';

export default function StudyPlanPage() {
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('Intermediate');
  const [hoursPerWeek, setHoursPerWeek] = useState('10');
  const [weeks, setWeeks] = useState('8');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!goal.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert academic planner and learning strategist. Create a personalized week-by-week study plan.

**Goal / Exam:** ${goal}
**Current Level:** ${level}
**Hours per Week:** ${hoursPerWeek}
**Duration:** ${weeks} weeks

Generate a comprehensive study plan including:

## Study Plan: ${goal}

### Overview
- Total study hours: [X hours]
- Weekly commitment: ${hoursPerWeek} hours
- Key milestones and checkpoints

### Week-by-Week Schedule
**Week 1:** [Topic] — [Focus areas] — [Activities]
[Repeat for all weeks]

### Weekly Structure Template
- Monday: [Topic/Subject]
- Tuesday: [Practice problems]
- Wednesday: [Review + active recall]
- Thursday: [New material]
- Friday: [Application + exercises]
- Weekend: [Light review or rest]

### Milestones
- Week [X]: [Major checkpoint]
- Week [X]: [Mid-point assessment]

### Review Days
Designate weekly review sessions to reinforce learning using spaced repetition.

### Tips for Success
- Active recall strategies
- How to use practice tests effectively
- Managing study fatigue
- Adapting the plan as needed

Format everything in clean, structured markdown.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">📅</div>
          <h1 className="text-4xl font-bold text-lime-400 mb-2">Personalized Study Plan</h1>
          <p className="text-gray-400">Generate a week-by-week study schedule with milestones</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Goal or Exam</label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., SAT exam, AWS Certification, MCAT, Learn Linear Algebra"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hours/Week</label>
              <select
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition"
              >
                <option value="5">5 hours</option>
                <option value="10">10 hours</option>
                <option value="15">15 hours</option>
                <option value="20">20 hours</option>
                <option value="30">30 hours</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Duration</label>
              <select
                value={weeks}
                onChange={(e) => setWeeks(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition"
              >
                <option value="4">4 weeks</option>
                <option value="6">6 weeks</option>
                <option value="8">8 weeks</option>
                <option value="12">12 weeks</option>
                <option value="16">16 weeks</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-lime-600 hover:bg-lime-500 disabled:bg-lime-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Generating Study Plan...' : 'Generate Study Plan'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-lime-400 mb-4">Your Study Plan</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
