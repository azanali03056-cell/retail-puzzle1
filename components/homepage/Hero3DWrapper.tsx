'use client';

import dynamic from 'next/dynamic';
import React from 'react';

const Hero3DDynamic = dynamic(
  () => import('./Hero3D').then((mod) => mod.Hero3D),
  {
    ssr: false,
    loading: () => <div className="min-h-[50vh] md:min-h-screen bg-[#F8F4EE] w-full" />,
  }
);

export function Hero3DWrapper({ initialModel }: { initialModel: string }) {
  return <Hero3DDynamic initialModel={initialModel} />;
}
