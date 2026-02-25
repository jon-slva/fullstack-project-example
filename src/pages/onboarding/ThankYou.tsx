'use client';

import OnboardingHeader from '../../components/onboarding/OnboardingHeader';

const ThankYou = () => {
  return (
    <>
      <OnboardingHeader />
      <section className="flex flex-col items-center">
        <div className="pt-12 pb-24">
          <p className="text-center justify-start text-xl font-normal !font-['Roboto'] mb-1">
            Thank you for completing your onboarding!
          </p>
          <p className="text-center justify-start text-xl font-normal !font-['Roboto'] mb-1">
            We&apos;ll be in touch soon with potential matches.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="32" cy="32" r="32" fill="#AF52DE" opacity="0.1" />
            <path
              d="M45 23L27 41L19 33"
              stroke="#AF52DE"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>
    </>
  );
};

export default ThankYou;
