'use client';
import Image from 'next/image';

interface GetStartedProps {
  handleStepChange: (step: string) => void;
}

const GetStarted = ({ handleStepChange }: GetStartedProps) => {
  return (
    <>
      <section className="flex flex-col items-center px-5 py-7 rounded-xl border-2 border-zinc-300">
        <Image
          className="mb-3"
          src="/fe-logo.svg"
          alt="TFE Logo"
          width={42}
          height={43}
          style={{ width: 72, height: 'auto' }}
          unoptimized
        />
        <p className="text-center justify-start text-base font-normal !font-['Roboto'] mb-1">
          You are invited to the
        </p>
        <h2 className="self-stretch text-center justify-start !text-[#1565C0] !text-4xl !font-medium !font-['Roboto'] !mb-2">
          Inner Circle
        </h2>
        <p className="text-center justify-start text-sm font-normal !font-['Roboto']">
          As a member, we are sharing exclusive access to our advisor and board
          seat matching pilot.
        </p>
      </section>

      <section className="text-center  my-8">
        <button
          className="w-[182px] px-6 py-2 bg-[#007AFF] hover:bg-[#0051D5] active:bg-[#003D99] text-white rounded-[40px] transition-colors duration-150 cursor-pointer mb-3"
          onClick={() => {
            handleStepChange('auth');
          }}
        >
          Let&apos;s get started
        </button>
        <p className="text-center justify-start text-base font-normal !font-['Roboto'] mb-2">
          The process takes about 5-10 minutes.
        </p>
      </section>
    </>
  );
};

export default GetStarted;
