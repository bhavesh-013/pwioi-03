import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCampus } from '../context/CampusContext';
import { CityCampusId } from '../types';

export function FeedbackPage() {
  const { activeCampus } = useCampus();
  const [campus, setCampus] = useState<CityCampusId>(activeCampus === 'all' ? 'bengaluru' : activeCampus);
  const [topic, setTopic] = useState('Curriculum & Learning Outcomes');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState<number>(4);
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
      setError('Please share at least a short sentence (15+ characters) so your feedback is actionable.');
      return;
    }
    try {
      const key = 'pwioi_parent_feedback_v1';
      const existingRaw = window.localStorage.getItem(key);
      const existing = existingRaw ? (JSON.parse(existingRaw) as Array<unknown>) : [];
      window.localStorage.setItem(
        key,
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
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Parent Feedback' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4 items-start">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Parent & Family Input</p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Was this information clear and helpful?
              </h1>
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">
                Help us improve semester transparency, mentor credential clarity, and campus updates across Bengaluru, Noida, Pune, and Lucknow.
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--campus-body)] pt-3 border-t border-[var(--campus-border)]">
                Privacy notice: This form collects no personal contact details (name, email, or phone). Responses in this preview are saved locally in your browser rather than sent to a remote server.
              </p>
            </div>

            {/* Right Clean Accessible Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              {submitted ? (
                <div className="p-8 bg-white border border-[var(--campus-border)] rounded-[12px] surface-card space-y-4">
                  <div className="flex items-center gap-3 text-[#35654A]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <h2 className="type-card text-xl text-[var(--campus-ink)]">Thank you — feedback recorded</h2>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[var(--campus-body)]">
                    Your {rating}/5 rating for <span className="capitalize font-medium text-[var(--campus-ink)]">{campus}</span> on <em>{topic}</em> has been saved in this browser.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="h-[46px] px-5 rounded-[8px] border border-[var(--campus-border)] text-[14px] font-medium text-[var(--campus-ink)] hover:border-[var(--campus-primary)] cursor-pointer"
                  >
                    Submit Another Response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 bg-white border border-[var(--campus-border)] p-6 sm:p-8 rounded-[12px] surface-card">
                  {error && (
                    <p className="p-3.5 text-[13.5px] text-[#8B1D1D] bg-[#FDF2F2] border border-[#E5B8B8] rounded-[8px]">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                      Campus
                      <select
                        value={campus}
                        onChange={(e) => setCampus(e.target.value as CityCampusId)}
                        className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white font-normal capitalize"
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
                        className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white font-normal"
                      >
                        <option>Curriculum & Learning Outcomes</option>
                        <option>Faculty & Mentor Credentials</option>
                        <option>Placements & Reports Sheet</option>
                        <option>Events & Campus Life</option>
                      </select>
                    </label>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-[13.5px] font-medium text-[var(--campus-ink)]">
                      Clarity Rating (1–5)
                    </legend>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setRating(num)}
                          aria-pressed={rating === num}
                          className={`w-11 h-11 rounded-[8px] border text-[14px] font-semibold tabular-nums cursor-pointer transition-colors ${
                            rating === num
                              ? 'bg-[var(--campus-primary)] border-[var(--campus-primary)] text-white'
                              : 'bg-white border-[var(--campus-border)] text-[var(--campus-ink)] hover:border-[var(--campus-primary)]'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                    Suggestions or Questions (no personal data required)
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What worked well, and what would help you evaluate PWIOI more confidently?"
                      className="w-full p-3.5 rounded-[8px] border border-[var(--campus-border)] font-normal resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="h-[48px] px-6 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors cursor-pointer"
                  >
                    Submit Feedback
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
