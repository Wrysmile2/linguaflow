import React, { useState } from 'react';
import type { GrammarRule } from '../../types';
import { Check, X, ChevronDown, ChevronUp } from 'lucide-react';

interface GrammarExerciseProps {
  rule: GrammarRule;
}

export const GrammarExercise: React.FC<GrammarExerciseProps> = ({ rule }) => {
  const [expanded, setExpanded] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (exampleIndex: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [exampleIndex]: answer }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const checkAnswer = (exampleIndex: number) => {
    const userAnswer = answers[exampleIndex]?.trim().toLowerCase();
    const correctAnswer = rule.examples[exampleIndex].text.trim().toLowerCase();
    return userAnswer === correctAnswer;
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-serif font-bold text-primary">{rule.title}</h3>
            <p className="mt-2 text-sm text-accent font-mono bg-accent/10 px-3 py-1 rounded-lg inline-block">
              {rule.pattern}
            </p>
          </div>
          {expanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </div>
        <p className="mt-3 text-text-light">{rule.explanation}</p>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 p-6 space-y-4">
          <h4 className="font-medium text-text">练习巩固</h4>
          {rule.examples.map((example, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-xl">
              <p className="text-text mb-3">{example.translation}</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={answers[index] || ''}
                  onChange={(e) => handleAnswer(index, e.target.value)}
                  disabled={submitted}
                  placeholder="输入英文..."
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
                {submitted && (
                  <div className="flex items-center px-3">
                    {checkAnswer(index) ? (
                      <Check size={24} className="text-success" />
                    ) : (
                      <X size={24} className="text-red-500" />
                    )}
                  </div>
                )}
              </div>
              {submitted && !checkAnswer(index) && (
                <p className="mt-2 text-sm text-success">
                  正确答案: {example.text}
                </p>
              )}
            </div>
          ))}
          {!submitted && (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length === 0}
              className="w-full btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              提交答案
            </button>
          )}
        </div>
      )}
    </div>
  );
};
