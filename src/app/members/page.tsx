import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { CursorGlow } from '@/components/cursor-glow';
import { DustParticles } from '@/components/dust-particles';
import { DotMatrixBackground } from '@/components/dot-matrix-background';
import { MembersShowcase } from '@/components/members-showcase';

export const metadata: Metadata = {
  title: 'Members | Trajectory IR',
  description:
    'Meet the core maintainers, engineers, and contributors building durable semantic execution for autonomous AI agents.',
};

export default function MembersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#020b18] text-white relative overflow-x-clip">
      {/* Seamless Fixed Ambient Horizon & Deep Space Background (matches home page) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background:
              'linear-gradient(180deg, #020b18 0%, #05152d 35%, #071c3d 70%, #0a254f 100%)',
          }}
        />
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(56, 189, 248, 0.16), transparent 65%), radial-gradient(ellipse 65% 45% at 80% 85%, rgba(14, 165, 233, 0.10), transparent 60%)',
          }}
        />
      </div>

      <DotMatrixBackground />
      <CursorGlow />
      <DustParticles />
      <SiteHeader />

      <main className="relative z-10 flex-1">
        <MembersShowcase />
      </main>

      <div className="relative z-10">
        <SiteFooter />
      </div>
    </div>
  );
}
