import { motion } from 'framer-motion';
import { KeyRound, LogOut, ShieldCheck } from 'lucide-react';
import {
  SegmentedEnergyBar,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import type { SecurityPreferences } from '../types';

interface SecurityPreferencesCardProps {
  securityScore: number;
  referralCode: string;
  preferences: SecurityPreferences;
  onTogglePreference: (key: keyof SecurityPreferences) => void;
  onRequestSignOut: () => void;
}

export function SecurityPreferencesCard({
  securityScore,
  referralCode,
  preferences,
  onTogglePreference,
  onRequestSignOut,
}: SecurityPreferencesCardProps) {
  const toggleItems: Array<{
    key: keyof SecurityPreferences;
    title: string;
    description: string;
    badge?: string;
  }> = [
    {
      key: 'payoutChangeLock',
      title: 'Payout Address Change Lock',
      description: 'Requires visual diff & confirmation before updating destination.',
      badge: '+15%',
    },
    {
      key: 'payoutAlerts',
      title: 'On-Chain Payout Alerts',
      description: 'Instant notifications when withdrawals are reviewed or settled.',
      badge: '+5%',
    },
    {
      key: 'referralDigest',
      title: 'Referral & Activation Digest',
      description: `Alerts when new team members join with your code ${referralCode}.`,
    },
  ];

  return (
    <TiltCard variant="sapphire" className="h-full p-5 sm:p-6">
      <div className="relative z-10 flex h-full flex-col gap-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <VaultMedallion size="md">
              <ShieldCheck className="h-4 w-4 text-[#F5B942]" />
            </VaultMedallion>
            <div>
              <h3 className="vault-gold-title">SECURITY &amp; PREFERENCES</h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Cryptographic access posture &amp; alert controls
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38D4FF]/35 bg-[#071A33]/90 px-3 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] text-[#38D4FF] uppercase">
            <KeyRound className="h-3 w-3 shrink-0" />
            <span>SIGNATURE AUTH</span>
          </span>
        </div>

        {/* Plain-language Passwordless Wallet-Signature Assurance Box */}
        <div className="rounded-xl border border-[#38D4FF]/24 bg-[#07182E]/85 p-3.5">
          <p className="font-mono-num text-[10px] font-bold tracking-[0.11em] text-[#38D4FF] uppercase">
            Why no password?
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            Access is proven cryptographically by signing with your bound wallet — zero
            stored passwords to phish or leak.
          </p>
        </div>

        {/* Segmented Energy Bar */}
        <div className="vault-titanium rounded-xl p-3.5">
          <SegmentedEnergyBar
            label="SECURITY POSTURE"
            currentText={`${securityScore}%`}
            targetText="100%"
            percent={securityScore}
            tone={securityScore >= 95 ? 'emerald' : 'gold'}
            segments={16}
          />
        </div>

        {/* 3 Tactile Toggle Switches */}
        <div className="space-y-2.5">
          {toggleItems.map((item) => {
            const checked = preferences[item.key];
            return (
              <button
                key={item.key}
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={() => onTogglePreference(item.key)}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-700/75 bg-[#071022]/85 px-3.5 py-2.5 text-left transition hover:border-[#F5B942]/45"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-white sm:text-[13px]">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span
                        className={`rounded-md border px-1.5 py-0.5 font-mono-num text-[9px] font-bold ${
                          checked
                            ? 'border-[#10B981]/35 bg-[#10B981]/14 text-[#34D399]'
                            : 'border-[#F5B942]/35 bg-[#F5B942]/10 text-[#FCD377]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    {item.description}
                  </p>
                </div>

                {/* Physical Spring Switch */}
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-colors ${
                    checked
                      ? 'border-[#10B981]/60 bg-[#10B981]/28 shadow-[inset_0_1px_3px_rgba(0,0,0,0.45),0_0_12px_-3px_rgba(16,185,129,0.5)]'
                      : 'border-slate-600/80 bg-[#0A1529] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)]'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className={`h-5 w-5 rounded-full shadow-md ${
                      checked
                        ? 'ml-auto bg-gradient-to-b from-[#6EE7B7] to-[#10B981]'
                        : 'bg-gradient-to-b from-slate-300 to-slate-500'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Session Control Footer */}
        <div className="mt-auto border-t border-white/10 pt-3.5">
          <button
            type="button"
            onClick={onRequestSignOut}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-4 py-2.5 text-xs font-semibold text-[#FDA4AF] transition hover:border-[#F43F5E]/70 hover:bg-[#F43F5E]/18 hover:text-white active:translate-y-[1px]"
          >
            <LogOut className="h-4 w-4 shrink-0 text-[#F43F5E]" />
            <span>Sign out of member session</span>
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
