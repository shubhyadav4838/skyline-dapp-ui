import {
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  KeyRound,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  GoldParticleBurst,
  OrbitalProgressRing,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import type { ProfileSnapshot, SecurityCheckItem } from '../types';
import { CopyActionButton } from './CopyActionButton';

interface ProfileIdentityHeroProps {
  snapshot: ProfileSnapshot;
  securityScore: number;
  securityChecks: SecurityCheckItem[];
  burstId: number;
  onCopied: (message: string) => void;
}

export function ProfileIdentityHero({
  snapshot,
  securityScore,
  securityChecks,
  burstId,
  onCopied,
}: ProfileIdentityHeroProps) {
  const isActive = snapshot.status === 'Active';
  const checklistPreview = securityChecks.slice(0, 4);

  return (
    <TiltCard variant="gold" heroSweep className="p-5 sm:p-6">
      <GoldParticleBurst burstId={burstId} />

      <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left/Main — Private Vault Member Identity */}
        <div className="min-w-0 space-y-5 lg:col-span-8">
          {/* Institutional Trust & VIP Tier Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-3 py-1 font-mono-num text-[10px] font-semibold tracking-[0.06em] text-[#34D399]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>End-to-End Encrypted • Verified On-Chain Identity</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B942]/38 bg-[#F5B942]/12 px-3 py-1 font-mono-num text-[10px] font-bold tracking-[0.12em] text-[#F5B942]">
              {snapshot.tierLabel}
            </span>
          </div>

          {/* Avatar Monogram + Member Name + Role/Status Badges */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <VaultMedallion
              size="lg"
              className="h-16 w-16 rounded-2xl border-[#F5B942]/55 text-xl shadow-[inset_0_1px_0_rgba(255,245,205,0.45),0_12px_28px_-8px_rgba(245,185,66,0.35)]"
            >
              <span className="font-mono-num text-xl font-extrabold tracking-tight text-[#F5B942]">
                {snapshot.initials}
              </span>
            </VaultMedallion>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="truncate text-2xl font-bold tracking-tight text-white sm:text-[30px]">
                  {snapshot.name}
                </h2>
                <span className="inline-flex items-center rounded-full border border-slate-600/70 bg-[#0A1529]/90 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold tracking-[0.08em] text-slate-300 uppercase">
                  {snapshot.role}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-bold tracking-[0.08em] uppercase ${
                    isActive
                      ? 'border-[#10B981]/45 bg-[#10B981]/14 text-[#34D399]'
                      : 'border-slate-600/80 bg-slate-800/75 text-slate-300'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive
                        ? 'bg-[#10B981] shadow-[0_0_8px_#10B981]'
                        : 'bg-slate-400'
                    }`}
                  />
                  {snapshot.status}
                </span>
              </div>
              <p className="mt-1 truncate font-mono-num text-xs text-slate-400 sm:text-[13px]">
                {snapshot.email}
              </p>
            </div>
          </div>

          {/* One-Tap Copy Identity Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#F5B942]/24 bg-[#071022]/85 p-1.5 pl-3">
              <div className="min-w-0">
                <span className="block font-mono-num text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  Member ID
                </span>
                <span className="font-mono-num text-xs font-bold text-white">
                  #{snapshot.memberId}
                </span>
              </div>
              <CopyActionButton
                value={snapshot.memberId}
                label="Copy"
                compact
                onCopied={() => onCopied(`Member ID #${snapshot.memberId} copied`)}
              />
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#38D4FF]/24 bg-[#071022]/85 p-1.5 pl-3">
              <div className="min-w-0">
                <span className="block font-mono-num text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  Referral Code
                </span>
                <span className="font-mono-num text-xs font-bold text-[#F5B942]">
                  {snapshot.referralCode}
                </span>
              </div>
              <CopyActionButton
                value={snapshot.referralCode}
                label="Copy"
                compact
                onCopied={() => onCopied(`Referral code ${snapshot.referralCode} copied`)}
              />
            </div>
          </div>

          {/* Compact Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3.5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#F5B942]" />
              <span className="text-slate-400">Joined</span>
              <span className="font-mono-num font-medium text-white">
                {snapshot.registeredAt}
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#38D4FF]" />
              <span className="text-slate-400">Sponsor:</span>
              <span className="font-medium text-white">
                {snapshot.sponsor.name}{' '}
                <span className="font-mono-num text-slate-400">
                  (#{snapshot.sponsor.id})
                </span>
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-[#38D4FF]">
              <KeyRound className="h-3.5 w-3.5 shrink-0" />
              <span className="font-mono-num text-[11px] font-medium">
                Passwordless Wallet Auth
              </span>
            </span>
          </div>
        </div>

        {/* Right — Live Account Security Orbital Ring */}
        <div className="lg:col-span-4">
          <div className="vault-titanium vault-noise rounded-2xl p-4 sm:p-5">
            <div className="relative z-10 flex flex-col items-center text-center">
              <p className="vault-gold-title text-[10px]">ACCOUNT SECURITY</p>

              <div className="mt-3">
                <OrbitalProgressRing
                  percent={securityScore}
                  size={136}
                  label="SECURITY"
                  sublabel={
                    securityScore === 100
                      ? 'All safeguards active'
                      : 'Wallet Bound • Sig Auth'
                  }
                />
              </div>

              <div className="mt-3 grid w-full grid-cols-2 gap-2">
                {checklistPreview.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium ${
                      item.done
                        ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#A7F3D0]'
                        : 'border-[#F5B942]/30 bg-[#F5B942]/10 text-[#FCD377]'
                    }`}
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    ) : (
                      <CircleDashed className="h-3.5 w-3.5 shrink-0 text-[#F5B942]" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
