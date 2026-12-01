import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatedButterfly } from './AnimatedButterfly';

interface ButterflyAnimationProps {
  enabled?: boolean;
  maxButterflies?: number;
  minInterval?: number;
  maxInterval?: number;
}

export const ButterflyAnimation: React.FC<ButterflyAnimationProps> = ({
  enabled = true,
  maxButterflies = 2,
  minInterval = 120000, // 2 minutes
  maxInterval = 480000, // 8 minutes
}) => {
  const [butterflies, setButterflies] = useState<number[]>([]);
  const nextId = useRef(0);

  const handleAnimationComplete = useCallback((id: number) => {
    setButterflies(prev => prev.filter(butterflyId => butterflyId !== id));
  }, []);

  useEffect(() => {
    if (!enabled) {
      setButterflies([]);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    const spawnButterfly = () => {
      // Do not update another state from inside a state updater.
      // A ref keeps IDs unique without restarting this effect on every spawn.
      const id = nextId.current++;
      setButterflies(prev => prev.length < maxButterflies ? [...prev, id] : prev);
      timeout = setTimeout(spawnButterfly, minInterval + Math.random() * (maxInterval - minInterval));
    };

    timeout = setTimeout(spawnButterfly, 3000);
    return () => clearTimeout(timeout);
  }, [enabled, maxButterflies, minInterval, maxInterval]);

  if (!enabled) return null;

  return (
    <>
      {butterflies.map(id => (
        <AnimatedButterfly
          key={id}
          id={id}
          onAnimationComplete={handleAnimationComplete}
        />
      ))}
    </>
  );
};
