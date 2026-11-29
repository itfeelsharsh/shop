import React from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Truck, CreditCard, Check } from 'lucide-react';

const STEPS = [
  { key: 1, label: 'Summary', Icon: ShoppingBag },
  { key: 2, label: 'Shipping', Icon: Truck },
  { key: 3, label: 'Payment', Icon: CreditCard },
];

const EASE = [0.16, 1, 0.3, 1];

function Connector({ done }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-2 mt-4 h-[3px] flex-1 overflow-hidden rounded-full bg-gray-200 sm:mx-4 sm:mt-[18px]"
    >
      <m.div
        className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-[#E53935] via-[#D32F2F] to-[#B71C1C]"
        style={{ originX: 0 }}
        initial={false}
        animate={{ scaleX: done ? 1 : 0, opacity: done ? 1 : 0 }}
        transition={{ duration: 0.55, ease: EASE }}
      />
      {done && (
        <m.span
          className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(211,47,47,0.55)]"
          initial={{ left: '-4%', opacity: 0 }}
          animate={{ left: '102%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      )}
    </div>
  );
}

export default function CheckoutSteps({ currentStep }) {
  return (
    <div role="list" className="mx-auto flex w-full max-w-3xl items-start justify-between">
      {STEPS.map((step, index) => {
        const state = currentStep > step.key ? 'done' : currentStep === step.key ? 'active' : 'idle';
        const isLast = index === STEPS.length - 1;
        const Icon = step.Icon;

        return (
          <React.Fragment key={step.key}>
            <div
              role="listitem"
              aria-current={state === 'active' ? 'step' : undefined}
              className="flex flex-col items-center gap-1.5"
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

            {!isLast && <Connector done={currentStep > step.key} />}
          </React.Fragment>
        );
      })}
    </div>
  );
}
