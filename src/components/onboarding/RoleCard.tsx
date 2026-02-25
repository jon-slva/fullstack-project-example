import Image from 'next/image';
import type { Role } from './types';

interface RoleCardProps {
  role: Role;
  isSelected: boolean;
  onToggle: (role: Role) => void;
  onCreateSingleListing: (e: React.MouseEvent) => void;
}

export const RoleCard = ({
  role,
  isSelected,
  onToggle,
  onCreateSingleListing,
}: RoleCardProps) => {
  return (
    <article
      onClick={() => onToggle(role)}
      className={`
        flex flex-col items-center rounded-[10px] relative cursor-pointer p-8
        transition-all duration-300 ease-in-out
        animate-in fade-in slide-in-from-bottom-4
        ${
          isSelected
            ? 'bg-gray-200  shadow-[0_0_0_4px_#AF52DE_inset]'
            : 'bg-white shadow-[0_0_0_2px_#A3A3A3_inset]'
        }
      `}
    >
      <div className="flex items-start gap-4 pb-3">
        <Image
          className=""
          src="/icons/recommendation-card-icon.svg"
          alt="TFE Logo"
          width={51}
          height={44}
        />
        <p className="text-xl font-medium font-['Roboto'] leading-7 text-left pr-2">
          {role.name}
        </p>
      </div>
      <div className="flex flex-col gap-4 pb-7">
        <div className="w-80 justify-start">
          <span className="text-gray-700 text-sm font-medium font-['Roboto'] leading-tight tracking-tight">
            Opportunity:{' '}
          </span>
          <span className="text-gray-700 text-sm font-normal font-['Roboto'] leading-tight tracking-tight">
            {role.opportunity_description}
          </span>
        </div>
        <div className="w-80 justify-start">
          <span className="text-gray-700 text-sm font-medium font-['Roboto'] leading-tight tracking-tight">
            Reason Why:{' '}
          </span>
          <span className="text-gray-700 text-sm font-normal font-['Roboto'] leading-tight tracking-tight">
            {role.reasoning}
          </span>
        </div>
      </div>

      {/* Create Listing Button */}
      <button
        className={`
          w-44 px-3.5 py-1.5 text-base rounded-[40px] 
          transition-all duration-150 ease-in-out
          ${
            isSelected
              ? 'bg-[#007AFF] hover:bg-[#0051D5] active:bg-[#003D99] text-white'
              : 'bg-white text-gray-700 outline outline-neutral-500 outline-offset-[-1px] hover:bg-gray-50'
          }
        `}
        onClick={(e) => onCreateSingleListing(e)}
      >
        Create Listing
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
