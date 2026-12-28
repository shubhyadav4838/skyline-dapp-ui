import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createCarouselBanners } from '../data/mockOffersData';
import type { OffersTabKey } from '../types';
import { CarouselBanner } from './CarouselBanner';

interface DashboardOfferStripProps {
  onOpenOffers: (initialTab?: OffersTabKey) => void;
}

export function DashboardOfferStrip({ onOpenOffers }: DashboardOfferStripProps) {
  const [dismissed, setDismissed] = useState(false);
  const banners = useMemo(() => createCarouselBanners(), []);

  return (
    <AnimatePresence initial={false}>
      {!dismissed && (
        <motion.div
          key="dashboard-offer-strip"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, height: 0, marginTop: 0, overflow: 'hidden' }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <CarouselBanner
            variant="compact"
            banners={banners}
            onOpenOffers={(tab) => onOpenOffers(tab)}
            onDismiss={() => setDismissed(true)}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
