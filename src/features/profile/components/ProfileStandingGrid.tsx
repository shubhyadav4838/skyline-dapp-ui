import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Edit3,
  Link2,
  Shield,
  TrendingUp,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import {
  DarkGlassButton,
  GoldVaultButton,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { truncateEvmAddress } from '../data/mockData';
import type { ProfileSnapshot } from '../types';
import { CopyActionButton } from './CopyActionButton';

interface ProfileStandingGridProps {
  snapshot: ProfileSnapshot;
  tickKey: number;
  onSaveAccountDetails: (next: { name: string; email: string }) => void;
  onCopied: (message: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ProfileStandingGrid({
  snapshot,
  tickKey,
  onSaveAccountDetails,
  onCopied,
}: ProfileStandingGridProps) {
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(snapshot.name);
  const [emailDraft, setEmailDraft] = useState(snapshot.email);
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  useEffect(() => {
    setNameDraft(snapshot.name);
    setEmailDraft(snapshot.email);
  }, [snapshot.name, snapshot.email]);

  const isActive = snapshot.status === 'Active';

  const handleOpenEdit = () => {
    setNameDraft(snapshot.name);
    setEmailDraft(snapshot.email);
    setNameError(null);
    setEmailError(null);
    setEditing(true);
  };

  const handleCancelEdit = () => {
    setNameDraft(snapshot.name);
    setEmailDraft(snapshot.email);
    setNameError(null);
    setEmailError(null);
    setEditing(false);
  };

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameDraft.trim();
    const cleanEmail = emailDraft.trim();

    let nextNameErr: string | null = null;
    let nextEmailErr: string | null = null;

    if (cleanName.length < 2) {
      nextNameErr = 'Enter at least 2 characters for your display name.';
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      nextEmailErr = 'Enter a valid email address (e.g. name@domain.com).';
    }

    setNameError(nextNameErr);
    setEmailError(nextEmailErr);
    if (nextNameErr || nextEmailErr) return;

    onSaveAccountDetails({ name: cleanName, email: cleanEmail });
    setEditing(false);
  };

  const kpiTiles = [
    {
      label: 'PRINCIPAL',
      value: snapshot.standing.principalUsd,
      tone: 'gold' as const,
      accent: 'text-white',
    },
    {
      label: 'ROI WALLET BALANCE',
      value: snapshot.standing.roiWalletBalanceUsd,
      tone: 'cyan' as const,
      accent: 'text-[#38D4FF]',
    },
    {
      label: 'MAIN WALLET BALANCE',
      value: snapshot.standing.mainWalletBalanceUsd,
      tone: 'gold' as const,
      accent: 'text-[#F5B942]',
    },
    {
      label: 'ROI EARNED SO FAR',
      value: snapshot.standing.roiEarnedSoFarUsd,
      tone: 'emerald' as const,
      accent: 'text-[#10B981]',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left Card — ACCOUNT (Progressive Disclosure Read-Only / Inline Edit) */}
      <div className="lg:col-span-6">
        <TiltCard variant="sapphire" className="h-full p-5 sm:p-6">
          <div className="relative z-10 flex h-full flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <VaultMedallion size="md">
                  <UserRound className="h-4 w-4 text-[#F5B942]" />
                </VaultMedallion>
                <div>
                  <h3 className="vault-gold-title">ACCOUNT</h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Wallet-linked member identity & registration metadata
                  </p>
                </div>
              </div>

              {!editing ? (
                <DarkGlassButton
                  size="sm"
                  onClick={handleOpenEdit}
                  className="min-h-[44px]"
                >
                  <Edit3 className="h-3.5 w-3.5 text-[#F5B942]" />
                  <span>Edit details</span>
                </DarkGlassButton>
              ) : (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  aria-label="Cancel editing account details"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0A1529]/90 px-3 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Close</span>
                </button>
              )}
            </div>

            {editing ? (
              <form onSubmit={handleSubmitEdit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="profile-edit-name"
                    className="mb-1.5 block font-mono-num text-[11px] font-semibold tracking-[0.08em] text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="profile-edit-name"
                    type="text"
                    value={nameDraft}
                    onChange={(e) => {
                      setNameDraft(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="Full name"
                    className={`min-h-[44px] w-full rounded-xl border bg-[#060E1F]/95 px-3.5 text-sm text-white placeholder-slate-500 outline-none transition ${
                      nameError
                        ? 'border-[#F43F5E]/70 focus:border-[#F43F5E]'
                        : 'border-slate-700/80 focus:border-[#F5B942]/70'
                    }`}
                  />
                  {nameError && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#F43F5E]">
                      {nameError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="profile-edit-email"
                    className="mb-1.5 block font-mono-num text-[11px] font-semibold tracking-[0.08em] text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="profile-edit-email"
                    type="email"
                    value={emailDraft}
                    onChange={(e) => {
                      setEmailDraft(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="name@example.com"
                    className={`min-h-[44px] w-full rounded-xl border bg-[#060E1F]/95 px-3.5 text-sm text-white placeholder-slate-500 outline-none transition ${
                      emailError
                        ? 'border-[#F43F5E]/70 focus:border-[#F43F5E]'
                        : 'border-slate-700/80 focus:border-[#F5B942]/70'
                    }`}
                  />
                  {emailError && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#F43F5E]">
                      {emailError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <GoldVaultButton type="submit" size="md" className="min-h-[44px]">
                    <span>Save changes</span>
                  </GoldVaultButton>
                  <DarkGlassButton
                    type="button"
                    size="md"
                    onClick={handleCancelEdit}
                    className="min-h-[44px]"
                  >
                    <span>Cancel</span>
                  </DarkGlassButton>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Row 1: Name | Email */}
                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Name
                  </span>
                  <p className="mt-1 text-sm font-semibold text-white">{snapshot.name}</p>
                </div>

                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Email
                  </span>
                  <p className="mt-1 break-all text-sm font-medium text-slate-200">
                    {snapshot.email}
                  </p>
                </div>

                {/* Row 2: Restored Occluded Row — Registration wallet + Copy */}
                <div className="vault-titanium rounded-xl p-3.5 sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <span className="flex items-center gap-1.5 font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                        <Shield className="h-3 w-3 text-[#38D4FF]" />
                        <span>Registration wallet</span>
                      </span>
                      <p className="mt-1 font-mono-num text-sm font-semibold text-[#38D4FF]">
                        {truncateEvmAddress(snapshot.registrationWallet, 10, 8)}
                      </p>
                    </div>
                    <CopyActionButton
                      value={snapshot.registrationWallet}
                      label="Copy"
                      compact
                      onCopied={() =>
                        onCopied('Registration wallet address copied to clipboard')
                      }
                    />
                  </div>
                </div>

                {/* Row 3: Role | Status */}
                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Role
                  </span>
                  <div className="mt-1.5">
                    <span className="inline-flex items-center rounded-full border border-slate-600/70 bg-[#071022] px-3 py-1 font-mono-num text-xs font-semibold text-slate-200">
                      {snapshot.role}
                    </span>
                  </div>
                </div>

                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Status
                  </span>
                  <div className="mt-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-num text-xs font-semibold ${
                        isActive
                          ? 'border-[#10B981]/45 bg-[#10B981]/14 text-[#34D399]'
                          : 'border-slate-600/75 bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#10B981]' : 'bg-slate-400'
                        }`}
                      />
                      {snapshot.status}
                    </span>
                  </div>
                </div>

                {/* Row 4: Sponsor | Referral code */}
                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Sponsor
                  </span>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {snapshot.sponsor.name}{' '}
                    <span className="font-mono-num text-xs text-slate-400">
                      (#{snapshot.sponsor.id})
                    </span>
                  </p>
                </div>

                <div className="vault-titanium rounded-xl p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                        Referral code
                      </span>
                      <p className="mt-1 font-mono-num text-sm font-bold text-[#F5B942]">
                        {snapshot.referralCode}
                      </p>
                    </div>
                    <CopyActionButton
                      value={snapshot.referralCode}
                      label="Copy"
                      compact
                      onCopied={() =>
                        onCopied(`Referral code ${snapshot.referralCode} copied`)
                      }
                    />
                  </div>
                </div>

                {/* Row 5: Registered | Activated */}
                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Registered
                  </span>
                  <p className="mt-1 font-mono-num text-xs font-semibold text-slate-200 sm:text-sm">
                    {snapshot.registeredAt}
                  </p>
                </div>

                <div className="vault-titanium rounded-xl p-3.5">
                  <span className="block font-mono-num text-[10px] tracking-[0.1em] text-slate-400 uppercase">
                    Activated
                  </span>
                  <p
                    className={`mt-1 font-mono-num text-xs font-semibold sm:text-sm ${
                      snapshot.activatedAt ? 'text-[#34D399]' : 'text-slate-400'
                    }`}
                  >
                    {snapshot.activatedAt ?? 'Not yet activated'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </TiltCard>
      </div>

      {/* Right Card — PLAN STANDING */}
      <div className="lg:col-span-6">
        <TiltCard variant="sapphire" className="h-full p-5 sm:p-6">
          <div className="relative z-10 flex h-full flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <VaultMedallion size="md">
                  <TrendingUp className="h-4 w-4 text-[#F5B942]" />
                </VaultMedallion>
                <div>
                  <h3 className="vault-gold-title">PLAN STANDING</h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Balances, earned yield & sponsor attribution
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] uppercase ${
                  isActive
                    ? 'border-[#10B981]/38 bg-[#10B981]/12 text-[#34D399]'
                    : 'border-[#F5B942]/35 bg-[#F5B942]/10 text-[#FCD377]'
                }`}
              >
                <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                {isActive ? 'Active Plan' : 'Awaiting Activation'}
              </span>
            </div>

            {/* 2x2 StandingKpiTile Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kpiTiles.map((tile) => (
                <div key={tile.label} className="vault-titanium rounded-xl p-4">
                  <OdometerNumber
                    value={tile.value}
                    pulseTone={tile.tone}
                    tickKey={tickKey}
                    className={`text-xl font-bold tracking-tight sm:text-2xl ${tile.accent}`}
                  />
                  <p className="mt-1.5 font-mono-num text-[10px] font-semibold tracking-[0.11em] text-slate-400 uppercase">
                    {tile.label}
                  </p>
                </div>
              ))}
            </div>

            {/* YOUR REFERRAL LINK */}
            <div className="rounded-xl border border-[#F5B942]/22 bg-[#060E1F]/88 p-4">
              <div className="flex items-center gap-2">
                <Link2 className="h-3.5 w-3.5 text-[#F5B942]" />
                <p className="vault-gold-title text-[10px]">YOUR REFERRAL LINK</p>
              </div>

              <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1 rounded-xl border border-slate-700/80 bg-[#040915] px-3 py-2.5 font-mono-num text-xs break-all text-slate-200">
                  {snapshot.referralLink}
                </div>
                <CopyActionButton
                  value={snapshot.referralLink}
                  label="Copy link"
                  onCopied={() => onCopied('Referral link copied to clipboard')}
                  className="w-full shrink-0 sm:w-auto"
                />
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                New members register with your code or link, then activate to start
                earning for themselves and for you.
              </p>
            </div>

            {/* SPONSOR — Properly Spaced SponsorSummaryBox */}
            <div className="mt-auto rounded-xl border border-[#38D4FF]/22 bg-[#060E1F]/88 p-4">
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[#38D4FF]" />
                <p className="font-mono-num text-[10px] font-bold tracking-[0.12em] text-[#38D4FF] uppercase">
                  SPONSOR
                </p>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    {snapshot.sponsor.name}
                  </span>
                  <span className="rounded-md border border-slate-700/80 bg-[#0A1529] px-2 py-0.5 font-mono-num text-[11px] font-semibold text-slate-300">
                    #{snapshot.sponsor.id}
                  </span>
                  <span className="rounded-md border border-[#38D4FF]/28 bg-[#071A33] px-2 py-0.5 font-mono-num text-[11px] font-medium text-[#38D4FF]">
                    {snapshot.sponsor.walletShort}
                  </span>
                  <span className="rounded-md border border-[#F5B942]/30 bg-[#F5B942]/10 px-2 py-0.5 font-mono-num text-[11px] font-semibold text-[#F5B942]">
                    Code {snapshot.sponsor.code}
                  </span>
                </div>

                <CopyActionButton
                  value={snapshot.sponsor.code}
                  label="Copy code"
                  compact
                  onCopied={() =>
                    onCopied(`Sponsor code ${snapshot.sponsor.code} copied`)
                  }
                />
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
