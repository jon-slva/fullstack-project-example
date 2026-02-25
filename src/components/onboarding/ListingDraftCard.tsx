import Image from 'next/image';
import type { ListingDraft } from './types';

interface ListingDraftCardProps {
  posting: ListingDraft;
  isSelected: boolean;
  onToggle: (posting: ListingDraft) => void;
  onPublishSingleListing: (e: React.MouseEvent, posting: ListingDraft) => void;
}

export const ListingDraftCard = ({
  posting,
  isSelected,
  onToggle,
  onPublishSingleListing,
}: ListingDraftCardProps) => {
  return (
    <article
      onClick={() => onToggle(posting)}
      className={`
        w-96 rounded-[10px] p-6 flex flex-col gap-4 relative cursor-pointer
        transition-all duration-300 ease-in-out
        ${
          isSelected
            ? 'bg-gray-200 shadow-[0_0_0_4px_#AF52DE_inset]'
            : 'bg-white shadow-[0_0_0_2px_#A3A3A3_inset]'
        }
      `}
    >
      {/* Listing Title with Icon */}
      <div className="flex items-start justify-between gap-4 pr-8">
        <h3 className="text-gray-700 text-xl font-medium font-['Roboto'] leading-7 flex-1">
          {posting.title}
        </h3>
      </div>

      {/* Listing Description */}
      <div className="text-gray-700 text-xs font-normal font-['Roboto'] leading-tight tracking-wide text-left">
        <span className="text-sm font-medium">{`Listing description: `}</span>
        {posting.description.split('\n\n').map((paragraph, index) => (
          <p key={index} className={index > 0 ? 'mt-2' : ''}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Expertise Area */}
      <div className="w-full">
        <div className="text-gray-900 text-base font-bold mb-2">
          Expertise Area
        </div>
        <div className="flex flex-wrap gap-1.5">
          <div className="px-4 py-1 bg-stone-300 rounded-lg inline-flex justify-center items-center gap-2">
            <div className="flex-1 inline-flex flex-col justify-start items-start">
              <div className="self-stretch justify-start text-neutral-900 text-xs font-medium font-['Roboto'] leading-tight">
                {posting.advisor_category}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ready to Publish Button */}
      <button
        className="mt-4 px-6 py-2 bg-[#AF52DE] hover:bg-[#9842C5] active:bg-[#7D2FA8] text-white rounded-[40px] transition-colors duration-150"
        onClick={(e) => onPublishSingleListing(e, posting)}
      >
        Ready to Publish
      </button>
      <Image
        className="absolute top-3 right-3 transition-opacity duration-300"
        src={
          isSelected
            ? '/icons/recommendation-card-check.svg'
            : '/icons/recommendation-card-uncheck.svg'
        }
        alt={isSelected ? 'Checked' : 'Unchecked'}
        width={29}
        height={29}
      />
    </article>
  );
};
