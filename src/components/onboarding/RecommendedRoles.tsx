'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingScreen from './LoadingScreen';
import { RoleCard } from './RoleCard';
import { SingleListingModal } from './SingleListingModal';
import type {
  OnboardingStep,
  Role,
  RecommendedRoles as RecommendedRolesType,
} from './types';
import SelectionFilterToggle from './SelectionFilterToggle';
import { Toast } from './Toast';

interface RecommendedRolesProps {
  uuid: string;
  userEmail: string;
  recommendedRoles: RecommendedRolesType | null;
  setRecommendedRoles: React.Dispatch<
    React.SetStateAction<RecommendedRolesType | null>
  >;
  selectedRecs: Role[];
  setSelectedRecs: React.Dispatch<React.SetStateAction<Role[]>>;
  handleStepChange: (step: OnboardingStep) => void;
  sessionId: string;
}

export const RecommendedRoles = ({
  uuid,
  userEmail,
  recommendedRoles,
  setRecommendedRoles,
  selectedRecs,
  setSelectedRecs,
  handleStepChange,
  sessionId,
}: RecommendedRolesProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [pendingRole, setPendingRole] = useState<Role | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchRoles = async () => {
    const data = {
      user_id: uuid,
      query: {
        filters: {},
        extra: {
          user_context: {
            challenges: [],
            goals: [],
          },
          task_type: 'advisor_reasons',
        },
      },
      top_k: 5,
      include_explanations: true,
    };

    const response = await axios.post('/api/ai-recommendations', data);

    // console.log('New Rec Response Object', response.data);
    return response.data;
  };

  // Call to Navout for Recommended Roles
  const fetchWithRetry = async () => {
    setIsLoading(true);
    setError(false);

    // Give NavOut time to process the survey before first attempt
    await new Promise((resolve) => setTimeout(resolve, 3000));

    let attempts = 0;

    while (attempts < 3) {
      attempts++;
      try {
        const success = await fetchRoles();

        if (success) {
          setRecommendedRoles(success);
          setIsLoading(false);
          return;
        }
      } catch (error: unknown) {
        console.error(`Attempt ${attempts} failed:`, error);
      }

      if (attempts < 3) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }

    setIsLoading(false);
    setError(true);
  };

  // HANDLERS
  const handleToggleRole = (role: Role) => {
    setSelectedRecs((prev) => {
      return prev.some((r) => r.id === role.id)
        ? prev.filter((r) => r.id !== role.id)
        : [...prev, role];
    });
  };

  const isSelected = (roleId: string) =>
    selectedRecs.some((r) => r.id === roleId);

  const handleCreateSingleListing = (e: React.MouseEvent, role: Role) => {
    // Show modal to confirm
    e.stopPropagation();
    setPendingRole(role);
    setShowModal(true);
  };

  const handleModalCancel = () => {
    setShowModal(false);
    setPendingRole(null);
  };

  // Unified handler: stores recommendations to DB, then navigates
  const handleProceedToListings = async (rolesToSubmit?: Role[]) => {
    const recsToStore = rolesToSubmit ?? selectedRecs;

    // Update state if specific Role was specified from modal
    if (rolesToSubmit) setSelectedRecs(rolesToSubmit);

    // Error message when nothing selected
    if (recsToStore.length === 0) {
      setToastMessage('Please select at least one role');
      return;
    }

    console.log('Submitting Recommendations');

    try {
      // TO NEXTJS API
      await axios.post('/api/store-recommendations', {
        sessionId,
        selectedRecs: recsToStore,
        recommendedRoles,
        userEmail,
        uuid,
      });

      console.log('Store Recommendations to database succeeded');
      handleStepChange('confirm');
    } catch (error) {
      console.error('Failed to store Recommendations to database', error);
    }
  };

  const handleModalProceed = () => {
    // Schedule state update for next render
    if (!pendingRole) console.error('Error: No pending role set');
    const role = pendingRole;
    setShowModal(false);
    setPendingRole(null);
    // Pass the single role directly to avoid state timing issues
    handleProceedToListings([role]);
  };

  useEffect(() => {
    // Only fetch if we don't already have recommendations
    if (!recommendedRoles) {
      fetchWithRetry();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Loading Screen while fetching
  if (isLoading || !recommendedRoles)
    return (
      <div className="transition-opacity duration-200 opacity-100">
        <LoadingScreen error={error} fetchWithRetry={fetchWithRetry} />
      </div>
    );

  return (
    <main className="animate-in fade-in duration-300">
      {/* HEADER */}
      <section className="text-center">
        <h2 className="self-stretch text-center justify-start !text-[#1565C0] !text-3xl !font-medium !font-['Roboto'] !mb-2">
          Recommended Roles
        </h2>
        <p className="text-center justify-start text-base font-normal !font-['Roboto'] mb-5">
          We&apos;ve analyzed your information and generated personalised
          Advisor recommendations
        </p>
        <button
          className="w-80 px-3.5 py-2.5 mb-8 bg-[#007AFF] hover:bg-[#0051D5] active:bg-[#003D99] text-white rounded-xl transition-colors duration-150 cursor-pointer"
          // onClick={handleBegin}
        >
          Select Roles Below to Create Listings
        </button>
      </section>

      {/* RECOMMENDATIONS */}
      <section className="flex flex-col gap-6">
        {recommendedRoles &&
          recommendedRoles.recommendations.map((recommendation) => (
            <RoleCard
              key={recommendation.id}
              role={recommendation}
              isSelected={isSelected(recommendation.id)}
              onToggle={handleToggleRole}
              onCreateSingleListing={(e) =>
                handleCreateSingleListing(e, recommendation)
              }
            />
          ))}

        {/* FILTER TOGGLE */}
        <section className="mt-8 mb-6 text-center">
          <SelectionFilterToggle
            selected={selectedRecs}
            setSelected={setSelectedRecs}
          />

          <div className="w-96 mx-auto mt-4 py-3 bg-gray-200 rounded-[10px] flex flex-col justify-center items-start gap-2">
            <div className="self-stretch px-4 flex flex-col justify-center items-start gap-1">
              <p className="self-stretch text-center text-gray-600 text-sm font-normal font-['Roboto'] leading-tight tracking-tight">
                You can select multiple roles. We&apos;ll help you create
                targeted listings to attract the right advisors and board
                members.
              </p>
            </div>
          </div>

          {/* SUBMIT ALL SLECTED */}
          <button
            className="mt-6 w-64 h-10 px-3.5 py-1.5 bg-[#AF52DE] hover:bg-[#9842C5] active:bg-[#7D2FA8] text-white text-base rounded-[40px] transition-colors duration-150 text-center"
            onClick={() => handleProceedToListings()}
          >
            Go to draft listings
          </button>
        </section>
      </section>

      {/* SINGLE LISTING MODAL */}
      <SingleListingModal
        isOpen={showModal}
        onCancel={handleModalCancel}
        onProceed={handleModalProceed}
        pendingItem={pendingRole}
        setSelectedItems={setSelectedRecs}
        itemTitle={pendingRole?.name || ''}
      />

      {/* ERROR TOAST */}
      <Toast
        message={toastMessage || ''}
        type="error"
        isVisible={!!toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </main>
  );
};
