'use client';

import dynamic from 'next/dynamic';

const GameStage = dynamic(() => import('@/components/GameStage'), { 
  ssr: false 
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900">
      <h1 className="text-4xl font-bold text-white mb-8">Kitchen Chaos POC</h1>
      <div className="border-4 border-slate-700 rounded-lg overflow-hidden shadow-2xl">
        <GameStage />
      </div>
    </main>
  );
}
