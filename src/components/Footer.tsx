import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CONTACT_EMAIL,
  COPYRIGHT_YEAR,
  CORE_POLICIES,
  INSTITUTION_NAME,
  OFFICIAL_ADDRESS,
  OFFICIAL_PORTALS,
  OFFICIAL_SOCIALS,
  OTHER_POLICIES,
} from '../config/site';
import { BRAND_MEDIA } from '../data/media';
import { useCampus } from '../context/CampusContext';

export function Footer() {
  const { campuses, setActiveCampus } = useCampus();

  const quickLinks = [
    { label: 'Gallery', to: '/gallery', external: false },
    { label: 'Holidays', to: '/campus-life#holidays', external: false },
    { label: 'External Scholarships', to: '/campus-life#resources', external: false },
    { label: 'Startup Grants', to: '/showcase', external: false },
    { label: 'Student Portal', to: '/login', external: false },
    { label: 'Teacher Portal', to: OFFICIAL_PORTALS.teacher, external: true },
    { label: 'Admin Portal', to: OFFICIAL_PORTALS.admin, external: true },
  ];

  return (
    <footer className="bg-[var(--campus-dark)] text-[var(--campus-on-dark)] border-t border-white/10 campus-transition">
      <div className="editorial-container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: About PWIOI & Socials */}
          <div className="lg:col-span-3 space-y-5">
            <Link to="/" className="inline-flex items-center rounded-[6px]">
              <img
                src={BRAND_MEDIA.logo}
                alt="PW Institute of Innovation"
                className="h-9 w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-[var(--campus-on-dark-muted)]/90">
              Empowering innovation and leadership through excellence in education, research, and community engagement across Bengaluru, Noida, Pune, and Lucknow.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-[13px]">
              {OFFICIAL_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/85 hover:text-[#FFD990] transition-colors font-medium"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links & Portals */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[14px] font-semibold text-[#FFD990]">Quick Links</h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.to}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-white/85 hover:text-[#FFD990] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-white/85 hover:text-[#FFD990] transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[14px] font-semibold text-[#FFD990]">Policies</h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {CORE_POLICIES.map((policy) => (
                <li key={policy.label}>
                  <a
                    href={policy.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-white/85 hover:text-[#FFD990] transition-colors"
                  >
                    <span>{policy.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Other Policies */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[14px] font-semibold text-[#FFD990]">Other Policies</h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {OTHER_POLICIES.map((policy) => (
                <li key={policy.label}>
                  <a
                    href={policy.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-white/85 hover:text-[#FFD990] transition-colors"
                  >
                    <span>{policy.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Official Contact & Campuses */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[14px] font-semibold text-[#FFD990]">Contact & Campuses</h3>
            <div className="space-y-3 text-[13.5px] text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD990] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-medium text-white">{OFFICIAL_ADDRESS.title}</div>
                  <p className="text-[12.5px] leading-relaxed text-white/75 mt-0.5">
                    {OFFICIAL_ADDRESS.line}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFD990] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-white hover:text-[#FFD990] transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <div className="text-[12px] font-medium text-[#FFD990] mb-2">Active Campuses</div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
                {campuses.map((campus) => (
                  <Link
                    key={campus.id}
                    to={`/campuses/${campus.id}`}
                    onClick={() => setActiveCampus(campus.id)}
                    className="text-white/85 hover:text-[#FFD990] transition-colors"
                  >
                    {campus.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-white/75">
          <p>© {COPYRIGHT_YEAR} {INSTITUTION_NAME}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/academics/sot" className="hover:text-[#FFD990] transition-colors">
              School of Technology
            </Link>
            <Link to="/academics/som" className="hover:text-[#FFD990] transition-colors">
              School of Management
            </Link>
            <Link to="/feedback" className="hover:text-[#FFD990] transition-colors">
              Parent Feedback
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
