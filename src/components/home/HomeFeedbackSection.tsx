import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../../context/CampusContext';
import { CityCampusId } from '../../types';

const FEEDBACK_STORAGE_KEY = 'pwioi_parent_feedback_v1';

export function HomeFeedbackSection() {
  const { activeCampus } = useCampus();
  const [campus, setCampus] = useState<CityCampusId>(activeCampus === 'all' ? 'bengaluru' : activeCampus);
  const [topic, setTopic] = useState('Curriculum & Learning Outcomes');
  const [rating, setRating] = useState<number>(5);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeCampus !== 'all') {
      setCampus(activeCampus);
    }
  }, [activeCampus]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (message.trim().length < 15) {
      setError('Please write at least one short sentence (15+ characters) so we can act on your note.');
      return;
    }
    try {
      const existingRaw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as Array<unknown>) : [];
      window.localStorage.setItem(
        FEEDBACK_STORAGE_KEY,
        JSON.stringify([
          { campus, topic, rating, message: message.trim(), savedAt: new Date().toISOString() },
          ...existing,
        ])
      );
    } catch {
      // Ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby="parent-feedback-heading"
      className="section-space bg-[var(--campus-bg-soft)] border-t border-[var(--campus-border)] campus-transition"
    >
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Parent & Family Feedback</p>
          <h2 id="parent-feedback-heading" className="type-section text-[var(--campus-ink)]">
            Was this information clear and helpful?
          </h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">
            Parents and families can share quick feedback on curriculum clarity, mentor profiles, and campus transparency across Bengaluru, Noida, Pune, and Lucknow.
          </p>
          <div className="pt-2">
            <Link
              to="/feedback"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--campus-primary)] hover:underline"
            >
              Open Full Feedback Form
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-[12.5px] leading-relaxed text-[var(--campus-body)] pt-3 border-t border-[var(--campus-border)]">
            No personal contact information is requested. Responses in this preview are saved locally in your browser.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {submitted ? (
            <div className="p-7 bg-white border border-[var(--campus-border)] rounded-[12px] surface-card space-y-4">
              <div className="flex items-center gap-2.5 text-[#35654A]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3 className="type-card text-xl text-[var(--campus-ink)]">Thank you — feedback recorded</h3>
              </div>
              <p className="text-[14.5px] leading-relaxed text-[var(--campus-body)]">
                Your {rating}/5 note for <span className="capitalize font-medium text-[var(--campus-ink)]">{campus}</span> on <em>{topic}</em> has been saved in this browser.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="h-[44px] px-5 rounded-[8px] border border-[var(--campus-border)] text-[14px] font-medium text-[var(--campus-ink)] hover:border-[var(--campus-primary)] cursor-pointer"
              >
                Submit Another Note
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[var(--campus-border)] p-6 sm:p-7 rounded-[12px] surface-card space-y-5"
            >
              {error && (
                <p className="p-3 text-[13.5px] text-[#8B1D1D] bg-[#FDF2F2] border border-[#E5B8B8] rounded-[8px]">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                  Campus
                  <select
                    value={campus}
                    onChange={(e) => setCampus(e.target.value as CityCampusId)}
                    className="w-full h-[44px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white font-normal capitalize"
                  >
                    <option value="bengaluru">Bengaluru</option>
                    <option value="noida">Noida</option>
                    <option value="pune">Pune</option>
                    <option value="lucknow">Lucknow</option>
                  </select>
                </label>

                <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                  Topic
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-[44px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white font-normal"
                  >
                    <option>Curriculum & Learning Outcomes</option>
                    <option>Faculty & Mentor Credentials</option>
                    <option>Placements & Reports Sheet</option>
                    <option>Events & Campus Life</option>
                  </select>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[13.5px] font-medium text-[var(--campus-ink)]">Clarity Rating</span>
                <div className="flex items-center gap-2" role="group" aria-label="Clarity rating from 1 to 5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-pressed={rating === num}
                      className={`w-10 h-10 rounded-[8px] border text-[14px] font-semibold tabular-nums cursor-pointer transition-colors ${
                        rating === num
                          ? 'bg-[var(--campus-primary)] border-[var(--campus-primary)] text-white'
                          : 'bg-white border-[var(--campus-border)] text-[var(--campus-ink)] hover:border-[var(--campus-primary)]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                Your Note
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what was helpful or what could be explained more clearly…"
                  className="w-full p-3 rounded-[8px] border border-[var(--campus-border)] font-normal resize-y"
                />
              </label>

              <button
                type="submit"
                className="h-[46px] px-6 rounded-[8px] text-[14px] font-semibold shadow-xs cursor-pointer transition-all hover:brightness-95"
                style={{
                  backgroundColor: 'var(--campus-accent)',
                  color: 'var(--campus-accent-ink)',
                }}
              >
                Submit Feedback
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
