'use client';

import LoadingSpinner from '@/components/LoadingSpinner';
import OnboardingHeader from './OnboardingHeader';

interface LoadingScreenProps {
  error: boolean;
  fetchWithRetry: () => void;
}

const LoadingScreen = ({ error, fetchWithRetry }: LoadingScreenProps) => {
  return (
    <div className="animate-in fade-in duration-300">
      <OnboardingHeader />
      <section className="flex flex-col items-center">
        <div className="pt-12 pb-24">
          {!error ? (
            <>
              <p className="text-center justify-start text-xl font-normal !font-['Roboto'] mb-1">
                We&apos;re processing your information.
              </p>
              <p className="text-center justify-start text-xl font-normal !font-['Roboto'] mb-1">
                It won&apos;t be long.
              </p>
            </>
          ) : (
            <>
              <p className="text-center justify-start text-xl font-normal !font-['Roboto'] mb-1">
                Hmmm. We couldn&apos;t retrieve your recommended results.
              </p>
              <p className="text-center justify-start text-xl font-normal !font-['Roboto'] mb-1">
                Please try again.
              </p>
            </>
          )}
        </div>

        {!error ? (
          <LoadingSpinner />
        ) : (
          <button
            className="w-[182px] px-6 py-2 bg-[#007AFF] hover:bg-[#0051D5] active:bg-[#003D99] text-white rounded-[40px] transition-colors duration-150 cursor-pointer mb-3"
            onClick={fetchWithRetry}
          >
            Retry
          </button>
        )}
      </section>
    </div>
  );
};

export default LoadingScreen;
