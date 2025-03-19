'use client';

import React from 'react';
import ScrollButton from './ScrollButton';

export default function ScrollButtonWrapper({ targetId, children }) {
  return (
    <ScrollButton targetId={targetId}>
      {children}
    </ScrollButton>
  );
}
