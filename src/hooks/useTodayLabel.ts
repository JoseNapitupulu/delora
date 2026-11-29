'use client';

import {useEffect, useState} from 'react';

export function useTodayLabel() {
  const [label, setLabel] = useState('');

  useEffect(() => {
    setLabel(
      new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date())
    );
  }, []);

  return label;
}
