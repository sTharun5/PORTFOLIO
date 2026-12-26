'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ResumeModal } from './ResumeModal';
import { CommandPalette } from './CommandPalette';

interface ResumeContextValue {
  openResume: () => void;
  closeResume: () => void;
}

const ResumeContext = createContext<ResumeContextValue>({
  openResume: () => {},
  closeResume: () => {},
});

export function useResume() {
  return useContext(ResumeContext);
}

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resumeOpen, setResumeOpen] = useState(false);

  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <ResumeContext.Provider value={{ openResume, closeResume }}>
        {children}
        <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
        <CommandPalette onOpenResume={openResume} />
      </ResumeContext.Provider>
    </MotionConfig>
  );
};
