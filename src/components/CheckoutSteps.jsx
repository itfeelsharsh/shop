import React from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Truck, CreditCard, Check } from 'lucide-react';

const STEPS = [
  { key: 1, label: 'Summary', Icon: ShoppingBag },
  { key: 2, label: 'Shipping', Icon: Truck },
  { key: 3, label: 'Payment', Icon: CreditCard },
];

const EASE = [0.16, 1, 0.3, 1];

export default function CheckoutSteps({ currentStep }) {
  const progress = Math.max(0, Math.min(1, (currentStep - 1) / (STEPS.length - 1)));

  return (
    <div role="list" className="relative mx-auto grid w-full max-w-3xl grid-cols-3">
      {/* One continuous rail: icon — line — icon — line — icon, no gaps */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[16.6667%] right-[16.6667%] top-4 h-[3px] -translate-y-1/2 rounded-full bg-gray-200 sm:top-[18px]"
      >
        <m.div
          className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-[#E53935] via-[#D32F2F] to-[#B71C1C]"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        {currentStep > 1 && (
          <m.div
            className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(211,47,47,0.6)]"
            initial={false}
            animate={{ left: `${progress * 100}%` }}
            transition={{ duration: 0.7, ease: EASE }}
          />
        )}
      </div>

      {STEPS.map((step) => {
        const state = currentStep > step.key ? 'done' : currentStep === step.key ? 'active' : 'idle';
        const Icon = step.Icon;

        return (
          <div
            key={step.key}
            role="listitem"
            aria-current={state === 'active' ? 'step' : undefined}
            className="relative z-10 flex flex-col items-center gap-1.5"
          >
            <div className="relative">
              {state === 'active' && (
                <m.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#D32F2F]/25"
                  initial={{ scale: 1, opacity: 0.45 }}
                  animate={{ scale: [1, 1.55, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <m.div
                animate={{
                  backgroundColor: state === 'idle' ? '#E5E7EB' : '#D32F2F',
                  color: state === 'idle' ? '#9CA3AF' : '#FFFFFF',
                  scale: state === 'active' ? 1.08 : 1,
                  boxShadow: state === 'idle'
                    ? '0 0 0 0 rgba(211,47,47,0)'
                    : '0 10px 24px -10px rgba(183,28,28,0.7)',
                }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="relative flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={state === 'done' ? 'done' : 'icon'}
                    initial={{ scale: 0.4, opacity: 0, rotate: -15 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.5, opacity: 0, rotate: 15 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="flex items-center justify-center"
                  >
                    {state === 'done' ? <Check size={15} strokeWidth={3.2} /> : <Icon size={15} />}
                  </m.span>
                </AnimatePresence>
              </m.div>
            </div>

            <m.span
              animate={{
                color: state === 'idle' ? '#9CA3AF' : '#111827',
                opacity: state === 'idle' ? 0.9 : 1,
              }}
              transition={{ duration: 0.25 }}
              className={`text-[11px] sm:text-xs ${state === 'active' ? 'font-bold' : 'font-semibold'}`}
            >
              {step.label}
            </m.span>
          </div>
        );
      })}
    </div>
  );
}
