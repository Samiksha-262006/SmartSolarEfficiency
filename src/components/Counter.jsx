import React, { useState, useEffect, useRef } from 'react';
import { useInView, animate } from 'framer-motion';

const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const match = typeof value === 'string' ? value.match(/\d+/) : null;
  const numericValue = match ? parseInt(match[0], 10) : 0;
  const prefix = match ? value.substring(0, match.index) : '';
  const suffix = match ? value.substring(match.index + match[0].length) : value;

  useEffect(() => {
    if (isInView && match) {
      const controls = animate(0, numericValue, {
        duration,
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, duration, !!match]);

  return <span ref={ref}>{match ? `${prefix}${count}${suffix}` : value}</span>;
};

export default Counter;
