import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { PRD_BASELINES } from '../data/campusData';
import { GalleryItem, StudentShowcaseItem } from '../types';
import { EditorialImage } from '../components/EditorialImage';
import { HomeHero } from '../components/home/HomeHero';
import { HomeAcademicSection, HomeShowcaseSection } from '../components/home/HomeShowcaseAndAcademic';
import {
  HomeClubsSection,
  HomeEventsSection,
  HomeGallerySection,
  HomeMentorsSection,
} from '../components/home/HomeEditorialSections';
import { HomeFeedbackSection } from '../components/home/HomeFeedbackSection';

interface HomePageProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
  onOpenReport: (records: StudentShowcaseItem[]) => void;
}

export function HomePage({ onOpenLightbox, onOpenReport }: HomePageProps) {
  const { activeCampus, activeCampusInfo, campuses, setActiveCampus } = useCampus();

  const stats = activeCampusInfo
    ? [
        { value: '1', label: 'Selected Campus' },
        { value: String(activeCampusInfo.studentCount), label: 'Students (SOT + SOM)' },
        { value: String(activeCampusInfo.clubCount), label: 'Active Student Clubs' },
        { value: String(activeCampusInfo.mentorCount), label: 'Campus-Linked Mentors' },
      ]
    : [
        { value: String(PRD_BASELINES.campuses), label: 'Active Campuses' },
        { value: String(PRD_BASELINES.students), label: 'Students (SOT + SOM)' },
        { value: String(PRD_BASELINES.clubs), label: 'Student-Led Clubs' },
        { value: String(PRD_BASELINES.mentors), label: 'Industry Mentors' },
      ];

  const campusGridStyles = [
    { aspect: 'aspect-[4/3]', offset: 'md:mt-0' },
    { aspect: 'aspect-[5/4]', offset: 'md:mt-10' },
    { aspect: 'aspect-[5/4]', offset: 'md:mt-2' },
    { aspect: 'aspect-[4/3]', offset: 'md:mt-12' },
  ];

  return (
    <div>
      {/* 01. Full-Screen Immersive Video Hero */}
      <HomeHero activeCampus={activeCampus} activeCampusInfo={activeCampusInfo} />

      {/* Institutional Statistics Strip */}
      <section
        aria-label="Key institutional figures"
        className="bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)] campus-transition"
      >
        <div className="editorial-container py-7 md:py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-0 lg:px-8 first:lg:pl-0 last:lg:pr-0 ${
                  idx > 0 ? 'lg:border-l lg:border-[var(--campus-border)]' : ''
                } ${idx % 2 === 1 ? 'border-l border-[var(--campus-border)] pl-5 sm:pl-8 lg:pl-8' : 'pr-4'}`}
              >
                <div
                  className="font-display font-bold tracking-[-0.025em] leading-none text-[var(--campus-ink)] tabular-nums"
                  style={{ fontSize: 'clamp(1.875rem, 3vw, 2.65rem)' }}
                >
                  {stat.value}
                </div>
                <p className="mt-1.5 text-[13.5px] font-medium text-[var(--campus-body)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Campus Exploration */}
      <section aria-labelledby="campuses-heading" className="section-space bg-white">
        <div className="editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-10 md:mb-14">
            <div className="md:col-span-6 space-y-2.5">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
                Four cities · One shared standard
              </p>
              <h2 id="campuses-heading" className="type-section text-[var(--campus-ink)]">
                Four campuses. One community.
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 space-y-3">
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">
                Select any campus below to open its dedicated page, colour palette, active clubs, mentors, and event schedule.
              </p>
              <Link
                to="/campuses"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--campus-primary)] hover:underline"
              >
                View All Campuses
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-10 md:gap-y-6 items-start">
            {campuses.map((campus, idx) => {
              const isSelected = activeCampus === campus.id;
              return (
                <article
                  key={campus.id}
                  className={`${campusGridStyles[idx].offset} group bg-white border border-[var(--campus-border)] p-4 sm:p-5 surface-card`}
                >
                  <Link
                    to={`/campuses/${campus.id}`}
                    onClick={() => setActiveCampus(campus.id)}
                    className="block focus-visible:outline-2 rounded-[8px]"
                  >
                    <EditorialImage
                      src={campus.image}
                      alt={campus.imageAlt}
                      className={`${campusGridStyles[idx].aspect} w-full rounded-[8px]`}
                      imgClassName="group-hover:scale-[1.03]"
                    />
                    <div
                      className="mt-4 pt-3.5 border-t flex items-start justify-between gap-4"
                      style={{ borderColor: isSelected ? campus.primaryColor : 'var(--campus-border)' }}
                    >
                      <div className="space-y-1">
                        <h3 className="type-card text-[21px] sm:text-[22px] text-[var(--campus-ink)] flex items-center gap-2.5">
                          <span>{campus.name}</span>
                          {isSelected && (
                            <span className="text-[12px] font-semibold" style={{ color: campus.primaryColor }}>
                              Active
                            </span>
                          )}
                        </h3>
                        <p className="text-[13.5px] text-[var(--campus-body)]">
                          {campus.cityState} · {campus.clubCount} clubs · {campus.studentCount} students
                        </p>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 pt-1 transition-transform group-hover:translate-x-1"
                        style={{ color: campus.primaryColor }}
                      >
                        Explore
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03. Internships & Placements / Rockstar Students */}
      <HomeShowcaseSection onOpenReport={onOpenReport} />

      {/* 04. Events and Clubs */}
      <HomeEventsSection />
      <HomeClubsSection />

      {/* 05. Academics */}
      <HomeAcademicSection />

      {/* 06. Meet Our Leadership & Our Mentors */}
      <HomeMentorsSection />

      {/* 07. Campus Gallery */}
      <HomeGallerySection onOpenLightbox={onOpenLightbox} />

      {/* 08. Parent Feedback */}
      <HomeFeedbackSection />
    </div>
  );
}
