import { useState, useEffect } from 'react';

interface UseButterflyAnimationOptions {
  defaultEnabled?: boolean;
  storageKey?: string;
}

// v2 stores explicit choices only. The old key stored automatic defaults too,
// so only an old false is migrated (respect an earlier opt-out).
export const useButterflyAnimation = ({
  defaultEnabled = true,
  storageKey = 'fjaripartiet-butterfly-animation'
}: UseButterflyAnimationOptions = {}) => {
  const [preference, setPreference] = useState<boolean | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(media.matches);
    update();
    try {
      const stored = window.localStorage.getItem(`${storageKey}:v2`);
      if (stored === 'true' || stored === 'false') {
        setPreference(stored === 'true');
      } else {
        setPreference(window.localStorage.getItem(storageKey) === 'false' ? false : null);
      }
    } catch {
      setPreference(null);
    }
    setIsHydrated(true);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [storageKey]);

  const isEnabled = isHydrated && (preference ?? (defaultEnabled && !reduceMotion));
  const choose = (enabled: boolean) => {
    setPreference(enabled);
    try {
      window.localStorage.setItem(`${storageKey}:v2`, JSON.stringify(enabled));
    } catch {
      // A blocked storage setting must not prevent use during this visit.
    }
  };
  return { isEnabled, enable: () => choose(true), disable: () => choose(false), toggle: () => choose(!isEnabled), isHydrated };
};
