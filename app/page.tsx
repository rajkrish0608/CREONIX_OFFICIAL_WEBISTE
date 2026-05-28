'use client';

import { useState, useCallback } from 'react';
import Loading from '@/components/sections/Loading';
import Hero from '@/components/sections/Hero';
import Proof from '@/components/sections/Proof';
import Story from '@/components/sections/Story';
import Library from '@/components/sections/Library';
import SocialProof from '@/components/sections/SocialProof';
import Pricing from '@/components/sections/Pricing';
import FinalCTA from '@/components/sections/FinalCTA';
import SectionDivider from '@/components/effects/SectionDivider';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <Loading onComplete={handleLoadingComplete} />}

      <main id="main-content">
        <Hero />
        <SectionDivider />
        <Proof />
        <SectionDivider />
        <Story />
        <SectionDivider />
        <Library />
        <SectionDivider />
        <SocialProof />
        <SectionDivider />
        <Pricing />
        <SectionDivider />
        <FinalCTA />
      </main>
    </>
  );
}
