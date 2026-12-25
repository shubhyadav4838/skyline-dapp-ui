import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, QrCode, Share2, X } from 'lucide-react';
import {
  DarkGlassButton,
  GoldVaultButton,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { DEFAULT_SHARE_MESSAGE } from '../data/mockData';

export type InviteModalMode = 'share' | 'qr' | null;

interface InviteActionModalProps {
  mode: InviteModalMode;
  referralCode: string;
  referralUrl: string;
  onClose: () => void;
  onCopyLink: () => void;
  onToast: (message: string) => void;
}

// shortcut: decorative deterministic QR matrix for prototype preview, upgrade to qrcode.react when backend referral pass launches
const QR_GRID_SIZE = 15;

function isFinderCell(row: number, col: number): boolean {
  const inCorner = (r: number, c: number) => r >= 0 && r <= 4 && c >= 0 && c <= 4;
  if (inCorner(row, col)) return row === 0 || row === 4 || col === 0 || col === 4 || (row === 2 && col === 2);
  if (inCorner(row, col - (QR_GRID_SIZE - 5))) {
    const c = col - (QR_GRID_SIZE - 5);
    return row === 0 || row === 4 || c === 0 || c === 4 || (row === 2 && c === 2);
  }
  if (inCorner(row - (QR_GRID_SIZE - 5), col)) {
    const r = row - (QR_GRID_SIZE - 5);
    return r === 0 || r === 4 || col === 0 || col === 4 || (r === 2 && col === 2);
  }
  return false;
}

function isDataCellFilled(row: number, col: number, seed: string): boolean {
  if (
    (row <= 4 && col <= 4) ||
    (row <= 4 && col >= QR_GRID_SIZE - 5) ||
    (row >= QR_GRID_SIZE - 5 && col <= 4)
  ) {
    return isFinderCell(row, col);
  }
  const ch = seed.charCodeAt((row * 7 + col * 11) % seed.length);
  return ((row * 31 + col * 17 + ch) % 7) < 3;
}

export function InviteActionModal({
  mode,
  referralCode,
  referralUrl,
  onClose,
  onCopyLink,
  onToast,
}: InviteActionModalProps) {
  const [message, setMessage] = useState(DEFAULT_SHARE_MESSAGE);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedMsg(true);
    onToast('Invite message copied to clipboard');
    window.setTimeout(() => setCopiedMsg(false), 2000);
  };

  const handleNativeShare = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'SKYLINE Member Space Invite',
          text: message,
          url: referralUrl,
        });
        onClose();
      } catch {
        // User cancelled share sheet
      }
      return;
    }
    await handleCopyMessage();
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(referralUrl)}&text=${encodeURIComponent('Join SKYLINE Member Space via my direct invite link.')}`;

  return (
    <AnimatePresence>
      {mode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020611]/80 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={mode === 'share' ? 'Share referral invite' : 'Referral QR pass'}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="vault-glass-gold vault-shadow-gold relative z-10 w-full max-w-md rounded-2xl p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <VaultMedallion size="md">
                  {mode === 'share' ? (
                    <Share2 className="h-4 w-4 text-[#F5B942]" />
                  ) : (
                    <QrCode className="h-4 w-4 text-[#F5B942]" />
                  )}
                </VaultMedallion>
                <div>
                  <h3 className="vault-gold-title">
                    {mode === 'share' ? 'SHARE INVITE' : 'REFERRAL QR PASS'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {mode === 'share'
                      ? 'Send a calm, verified invite without manual codes.'
                      : 'Scan or copy for fast in-person onboarding.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="btn-vault-darkglass flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mode === 'share' ? (
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="team-share-message"
                    className="mb-1.5 block font-mono-num text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase"
                  >
                    Invite Message Preview
                  </label>
                  <textarea
                    id="team-share-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="vault-titanium w-full resize-none rounded-xl p-3 text-xs leading-relaxed text-slate-100 outline-none focus:border-[#F5B942]/60"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-vault-sapphire flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold"
                  >
                    <span>WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#10B981]" />
                  </a>
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-vault-sapphire flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold"
                  >
                    <span>Telegram</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#38D4FF]" />
                  </a>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <GoldVaultButton onClick={handleCopyMessage} className="flex-1">
                    {copiedMsg ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Message Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </GoldVaultButton>
                  <DarkGlassButton onClick={handleNativeShare} className="sm:w-auto">
                    <Share2 className="h-3.5 w-3.5 text-[#38D4FF]" />
                    <span>Share Sheet</span>
                  </DarkGlassButton>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-col items-center space-y-4">
                <div className="rounded-2xl border border-[#F5B942]/38 bg-[#F8FAFC] p-3.5 shadow-[0_14px_34px_-10px_rgba(245,185,66,0.35)]">
                  <svg
                    width="180"
                    height="180"
                    viewBox={`0 0 ${QR_GRID_SIZE} ${QR_GRID_SIZE}`}
                    role="img"
                    aria-label={`Referral QR code for ${referralCode}`}
                    className="block"
                  >
                    {Array.from({ length: QR_GRID_SIZE }).map((_, r) =>
                      Array.from({ length: QR_GRID_SIZE }).map((__, c) =>
                        isDataCellFilled(r, c, referralCode) ? (
                          <rect
                            key={`${r}-${c}`}
                            x={c + 0.06}
                            y={r + 0.06}
                            width={0.88}
                            height={0.88}
                            rx={0.14}
                            fill="#091326"
                          />
                        ) : null
                      )
                    )}
                  </svg>
                </div>

                <div className="w-full rounded-xl border border-slate-700/60 bg-[#061020]/90 px-3.5 py-2.5 text-center">
                  <p className="font-mono-num text-[10px] font-semibold tracking-[0.12em] text-[#F5B942] uppercase">
                    REFERRAL CODE: {referralCode}
                  </p>
                  <p className="mt-1 truncate font-mono-num text-[11px] text-slate-300">
                    {referralUrl}
                  </p>
                </div>

                <GoldVaultButton onClick={onCopyLink} className="w-full">
                  <Copy className="h-4 w-4" />
                  <span>Copy referral link</span>
                </GoldVaultButton>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
