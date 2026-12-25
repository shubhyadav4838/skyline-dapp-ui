import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Copy,
  Link2,
  QrCode,
  Share2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  DarkGlassButton,
  GoldParticleBurst,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { ATTRIBUTION_RULES } from '../data/mockData';
import type { TeamSnapshot } from '../types';

interface ReferralVaultHeroProps {
  snapshot: TeamSnapshot;
  copied: boolean;
  burstId: number;
  tickKey: number;
  onCopyLink: () => void;
  onOpenShare: () => void;
  onOpenQr: () => void;
}

export function ReferralVaultHero({
  snapshot,
  copied,
  burstId,
  tickKey,
  onCopyLink,
  onOpenShare,
  onOpenQr,
}: ReferralVaultHeroProps) {
  const [rulesOpen, setRulesOpen] = useState(false);

  return (
    <TiltCard variant="gold" heroSweep enableTilt={false} className="h-full p-5 sm:p-6">
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Top Section: YOUR REFERRAL LINK + A2 Invite Kit */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <VaultMedallion size="sm">
                <Link2 className="h-3.5 w-3.5" />
              </VaultMedallion>
              <h2 className="vault-gold-title">YOUR REFERRAL LINK</h2>
            </div>
            <span className="font-mono-num rounded-full border border-[#F5B942]/30 bg-[#F5B942]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#F5B942]">
              CODE: {snapshot.member.referralCode}
            </span>
          </div>

          {/* Read-only URL field */}
          <div className="space-y-2.5">
            <label htmlFor="team-referral-url" className="sr-only">
              Your referral URL
            </label>
            <input
              id="team-referral-url"
              type="text"
              readOnly
              value={snapshot.member.referralUrl}
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
              className="vault-titanium font-mono-num w-full rounded-xl px-3.5 py-3 text-xs text-slate-100 outline-none transition focus:border-[#F5B942]/60 sm:text-[13px]"
            />

            {/* A2 One-Tap Executive Invite Kit */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative sm:flex-1">
                <button
                  type="button"
                  onClick={onCopyLink}
                  className={`relative flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl px-4 py-2.5 text-sm font-bold tracking-tight transition-all duration-200 active:translate-y-[2px] active:scale-[0.98] ${
                    copied
                      ? 'border border-[#34D399]/70 bg-gradient-to-b from-[#10B981] to-[#059669] text-[#03130E] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_28px_-6px_rgba(16,185,129,0.55)]'
                      : 'btn-vault-gold'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 6, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.92 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Check className="h-4 w-4 stroke-[2.6]" />
                        <span>Copied ✓</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy className="h-4 w-4" />
                        <span>Copy link</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
                <GoldParticleBurst burstId={burstId} />
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:shrink-0">
                <DarkGlassButton onClick={onOpenShare} className="w-full sm:w-auto">
                  <Share2 className="h-3.5 w-3.5 text-[#38D4FF]" />
                  <span>Share</span>
                </DarkGlassButton>
                <DarkGlassButton onClick={onOpenQr} className="w-full sm:w-auto">
                  <QrCode className="h-3.5 w-3.5 text-[#F5B942]" />
                  <span>QR Pass</span>
                </DarkGlassButton>
              </div>
            </div>
          </div>

          {/* T2 Mutual-Benefit Attribution Strip */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#38D4FF]/18 bg-[#071326]/75 px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] text-[#38D4FF] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38D4FF]" />
                <span>Your Attribution</span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-300">
                Permanent 15-level tracking &amp; live team volume updates.
              </p>
            </div>
            <div className="rounded-xl border border-[#10B981]/20 bg-[#06181F]/75 px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] text-[#10B981] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span>Invitee Access</span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-300">
                Direct verified vault onboarding with zero manual code entry.
              </p>
            </div>
          </div>
        </div>

        {/* TEAM OVERVIEW — 2-Col KPI Sub-Grid (always 50/50 on 390px and 1440px) */}
        <div className="space-y-3 border-t border-white/[0.06] pt-4">
          <div className="flex items-center justify-between gap-2">
            <p className="vault-gold-title">TEAM OVERVIEW</p>
            <span className="inline-flex items-center gap-1 font-mono-num text-[10px] text-slate-400">
              <Users className="h-3 w-3 text-[#F5B942]/80" />
              {snapshot.directReferralsCount} direct
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* TeamKpiSubCard 1: TEAM BUSINESS */}
            <div className="vault-titanium vault-noise rounded-xl p-3.5 sm:p-4">
              <div className="relative z-10">
                <OdometerNumber
                  value={snapshot.teamBusinessUsd}
                  decimals={2}
                  prefix="$"
                  pulseTone="gold"
                  tickKey={tickKey}
                  className="text-lg font-bold tracking-tight text-white sm:text-2xl"
                />
                <p className="mt-1.5 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  TEAM BUSINESS
                </p>
              </div>
            </div>

            {/* TeamKpiSubCard 2: ACTIVE TEAM */}
            <div className="vault-titanium vault-noise rounded-xl p-3.5 sm:p-4">
              <div className="relative z-10">
                <div className="flex flex-wrap items-baseline gap-2">
                  <OdometerNumber
                    value={snapshot.activeTeamCount}
                    decimals={0}
                    prefix=""
                    pulseTone="emerald"
                    tickKey={tickKey}
                    className="text-lg font-bold tracking-tight text-white sm:text-2xl"
                  />
                  <span className="font-mono-num text-[11px] text-slate-400">
                    {snapshot.totalTeamCount > 0
                      ? `of ${snapshot.totalTeamCount} total`
                      : '0 registered'}
                  </span>
                </div>
                <p className="mt-1.5 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  ACTIVE TEAM
                </p>
              </div>
            </div>
          </div>

          {/* T1 Collapsible Disclosure */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setRulesOpen((open) => !open)}
              aria-expanded={rulesOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-[11px] font-medium text-slate-300 transition hover:bg-white/[0.04] hover:text-white"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38D4FF]" />
                <span>How attribution &amp; 15-level depth work</span>
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                  rulesOpen ? 'rotate-180 text-[#F5B942]' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {rulesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 grid grid-cols-1 gap-2 rounded-xl border border-[#38D4FF]/16 bg-[#061121]/85 p-3 sm:grid-cols-2">
                    {ATTRIBUTION_RULES.map((rule) => (
                      <div key={rule.title} className="space-y-0.5">
                        <p className="font-mono-num text-[10px] font-bold tracking-[0.06em] text-[#38D4FF]">
                          {rule.title}
                        </p>
                        <p className="text-[11px] leading-relaxed text-slate-400">
                          {rule.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
