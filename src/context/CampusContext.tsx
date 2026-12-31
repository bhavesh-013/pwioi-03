import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ACTIVE_CAMPUS_STORAGE_KEY, normalizeCampusId } from '../config/site';
import { CAMPUSES } from '../data/campusData';
import { CampusId, CampusInfo } from '../types';

interface CampusContextValue {
  activeCampus: CampusId;
  activeCampusInfo: CampusInfo | null;
  setActiveCampus: (campus: CampusId) => void;
  campuses: CampusInfo[];
  getCampusLabel: (campus: CampusId) => string;
}

const CampusContext = createContext<CampusContextValue | null>(null);

function resolveStoredCampus(): CampusId {
  try {
    const saved = window.localStorage.getItem(ACTIVE_CAMPUS_STORAGE_KEY);
    if (saved) return normalizeCampusId(saved);
  } catch {
    // ignore storage errors
  }
  return 'all';
}

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeCampus, setActiveCampusState] = useState<CampusId>(() => {
    if (typeof window === 'undefined') return 'all';
    const params = new URLSearchParams(window.location.search);
    const urlCampus = params.get('campus');
    if (urlCampus !== null) {
      return normalizeCampusId(urlCampus);
    }
    return resolveStoredCampus();
  });

  // Sync URL query param changes (e.g., browser back/forward or direct deep link ?campus=pune)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlCampus = params.get('campus');
    if (urlCampus !== null) {
      const normalized = normalizeCampusId(urlCampus);
      if (urlCampus.toLowerCase() !== normalized) {
        const nextParams = new URLSearchParams(location.search);
        if (normalized === 'all') nextParams.delete('campus');
        else nextParams.set('campus', normalized);
        const search = nextParams.toString();
        navigate(`${location.pathname}${search ? `?${search}` : ''}`, { replace: true });
      }
      if (normalized !== activeCampus) {
        setActiveCampusState(normalized);
        try {
          window.localStorage.setItem(ACTIVE_CAMPUS_STORAGE_KEY, normalized);
        } catch {
          // noop
        }
      }
    }
  }, [location.pathname, location.search, navigate, activeCampus]);

  useEffect(() => {
    document.documentElement.setAttribute('data-campus', activeCampus);
  }, [activeCampus]);

  const setActiveCampus = useCallback(
    (campus: CampusId) => {
      const normalized = normalizeCampusId(campus);
      setActiveCampusState(normalized);
      document.documentElement.setAttribute('data-campus', normalized);
      try {
        window.localStorage.setItem(ACTIVE_CAMPUS_STORAGE_KEY, normalized);
      } catch {
        // noop
      }

      const params = new URLSearchParams(location.search);
      if (normalized === 'all') {
        params.delete('campus');
      } else {
        params.set('campus', normalized);
      }
      const query = params.toString();
      navigate(`${location.pathname}${query ? `?${query}` : ''}`, { replace: true });
    },
    [location.pathname, location.search, navigate]
  );

  const activeCampusInfo = useMemo(
    () => (activeCampus === 'all' ? null : CAMPUSES.find((c) => c.id === activeCampus) ?? null),
    [activeCampus]
  );

  const getCampusLabel = useCallback((campus: CampusId) => {
    if (campus === 'all') return 'All Campuses';
    return CAMPUSES.find((c) => c.id === campus)?.name ?? 'All Campuses';
  }, []);

  const value = useMemo(
    () => ({ activeCampus, activeCampusInfo, setActiveCampus, campuses: CAMPUSES, getCampusLabel }),
    [activeCampus, activeCampusInfo, setActiveCampus, getCampusLabel]
  );

  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>;
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) throw new Error('useCampus must be used inside CampusProvider');
  return ctx;
}
