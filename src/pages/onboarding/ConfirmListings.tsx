'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import LoadingScreen from '../../components/onboarding/LoadingScreen';
import { ListingDraftCard } from '../../components/onboarding/ListingDraftCard';
import { SingleListingModal } from '../../components/onboarding/SingleListingModal';
import type {
  OnboardingStep,
  Role,
  ListingDraft,
  ListingDraftsResponse,
} from '../../components/onboarding/types';
import SelectionFilterToggle from '../../components/onboarding/SelectionFilterToggle';
import { Toast } from '../../components/onboarding/Toast';

interface ConfirmListingsProps {
  uuid: string;
  userEmail: string;
  sessionId: string;
  recommendationQueryId: number;
  selectedRecs: Role[];
  selectedListings: ListingDraft[];
  setSelectedListings: React.Dispatch<React.SetStateAction<ListingDraft[]>>;
  handleStepChange: (step: OnboardingStep) => void;
  listingDrafts: ListingDraftsResponse | null;
  setListingDrafts: React.Dispatch<
    React.SetStateAction<ListingDraftsResponse | null>
  >;
}

export const ConfirmListings = ({
  uuid,
  userEmail,
  sessionId,
  recommendationQueryId,
  selectedRecs,
  selectedListings,
  setSelectedListings,
  handleStepChange,
  listingDrafts,
  setListingDrafts,
}: ConfirmListingsProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [pendingListing, setPendingListing] = useState<ListingDraft | null>(
    null
  );
  // const [publishAfterSelection, setPublishAfterSelection] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // UTILITIES

  // Listing Draft Selection Flag
  const isSelected = (listingId: string) =>
    selectedListings.some((l) => l.id === listingId);

  // Publish/Store Approved/Selected Listing Drafts
  // const publishListings = async (listings: ListingDraft[]) => {
  //   await axios.post('/api/publish-listings', {
  //     sessionId,
  //     listings,
  //     userEmail,
  //     queryId: recommendationQueryId,
  //     uuid: uuid,
  //   });
  // };

  // Fetch Listing Drafts from AI Recommendation Engine
  const postListings = async () => {
    const data = {
      user_id: uuid,
      advisor_categories: selectedRecs.map((role) => role.name),
      include_explanations: true,
    };

    const response = await axios.post('/api/ai-listing-drafts', data);

    console.log('Listing Drafts acquired', response);

    return response.data;
  };

  // Fetch Listing Draft Utility
  const postWithRetry = async () => {
    setIsLoading(true);
    setError(false);
    let attempts = 0;

    while (attempts < 3) {
      attempts++;
      try {
        const success = await postListings();

        if (success) {
          setListingDrafts(success);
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
  const handleToggleListing = (listing: ListingDraft) => {
    setSelectedListings((prev) => {
      return prev.some((l) => l.id === listing.id)
        ? prev.filter((l) => l.id !== listing.id)
        : [...prev, listing];
    });
  };

  const handlePublishListings = async (listingsToSubmit?: ListingDraft[]) => {
    const listingsToPublish = listingsToSubmit ?? selectedListings;

    // Update state if specific Listing was specified from modal
    if (listingsToSubmit) setSelectedListings(listingsToSubmit);

    // Error message when nothing selected
    if (listingsToPublish.length === 0) {
      setToastMessage('Please select at least one listing');
      return;
    }

    console.log('Publishing Listings');

    try {
      // TO NEXTJS API
      await axios.post('/api/publish-listings', {
        sessionId,
        listingsToPublish,
        queryId: recommendationQueryId,
        userEmail,
        uuid: uuid,
      });

      // DIRECT TO EXTERNAL API
      // const publishPromises = selectedListings.map((listing) =>
      //   axios.post(
      //     `${BACKEND_URL}api/`,
      //     {
      //       choice: 'unauthenticated-user-onboarding-form-1',
      //       email: userEmail,
      //       reasoning: listing.explanation?.reason || 'No reason provided',
      //       'provisional-id': uuid,
      //     },
      //     {
      //       headers: {
      //         'Content-Type': 'application/json',
      //         Authorization: '<AUTH_TOKEN>',
      //       },
      //     }
      //   )
      // );

      // await Promise.all(publishPromises);

      // Call New Server Route

      // const response = publishListings();

      console.log('Successfully submitted listings');
      handleStepChange('thankyou');
    } catch (error) {
      console.error('Failed to publish listings:', error);
      handleStepChange('thankyou');
    }
  };

  const handlePublishSingleListing = (
    e: React.MouseEvent,
    posting: ListingDraft
  ) => {
    // Show modal to confirm
    e.stopPropagation();
    setPendingListing(posting);
    setShowModal(true);
  };

  const handleModalCancel = () => {
    setShowModal(false);
    setPendingListing(null);
  };

  const handleModalProceed = () => {
    // Schedule state update for next render
    if (!pendingListing) console.error('Error: No pending listing set');
    const listing = pendingListing;
    setShowModal(false);
    setPendingListing(null);
    // Pass the single listing before state updates
    handlePublishListings([listing]);
  };

  const handleStoreListings = async () => {
    console.log('Submitting Listings to database');
    try {
      await axios.post('/api/store-listings', {
        sessionId,
        listingDrafts,
        queryId: recommendationQueryId,
        userEmail,
        uuid,
      });

      console.log('Store Listings to database Suceeded');
    } catch (error) {
      console.error('Failed to store Recommendations to database', error);
    }
  };

  // Fetch Listing Drafts on page load
  useEffect(() => {
    if (!listingDrafts) {
      postWithRetry();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Store Listings Drafts in database
  useEffect(() => {
    if (listingDrafts) {
      handleStoreListings();
    }
    console.log(listingDrafts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listingDrafts]);

  // Auto-publish after modal selection once state is committed
  // useEffect(() => {
  //   if (publishAfterSelection && selectedListings.length > 0) {
  //     setPublishAfterSelection(false);
  //     handlePublishListings();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [selectedListings, publishAfterSelection]);

  // // Ensure all postings have unique IDs
  // useEffect(() => {
  //   if (listingDrafts?.postings) {
  //     const updatedPostings = listingDrafts.postings.map((posting, index) => {
  //       if (!posting.id || posting.id === '') {
  //         return {
  //           ...posting,
  //           id: `posting-${Date.now()}-${index}`,
  //         };
  //       }
  //       return posting;
  //     });

  //     // Only update if we had to generate IDs
  //     const needsUpdate = updatedPostings.some(
  //       (p, i) => p.id !== listingDrafts.postings[i].id
  //     );
  //     if (needsUpdate) {
  //       setListingDrafts({
  //         ...listingDrafts,
  //         postings: updatedPostings,
  //       });
  //     }
  //   }
  // }, [listingDrafts, setListingDrafts]);

  // Loading Screen
  if (isLoading)
    return (
      <div className="transition-opacity duration-200 opacity-100">
        <LoadingScreen error={error} fetchWithRetry={postWithRetry} />
      </div>
    );

  return (
    <main className="animate-in fade-in duration-300">
      {/* HEADER */}
      <section className="text-center">
        <h2 className="self-stretch text-center justify-start !text-[#1565C0] !text-3xl !font-medium !font-['Roboto'] !mb-2">
          Advisor Candidate Listings
        </h2>
        <p className="text-center justify-start text-base font-normal !font-['Roboto'] mb-5">
          Review your selected draft listings
        </p>
      </section>

      {/* POSTED LISTINGS */}
      <section className="flex flex-col gap-6">
        {listingDrafts &&
          listingDrafts.postings &&
          listingDrafts.postings.map((posting, postingIndex) => (
            <ListingDraftCard
              key={posting.id || postingIndex}
              posting={posting}
              isSelected={isSelected(posting.id)}
              onToggle={handleToggleListing}
              onPublishSingleListing={(e) =>
                handlePublishSingleListing(e, posting)
              }
            />
          ))}
      </section>

      {/* FILTER TOGGLE */}
      <section className="mt-8 mb-6 text-center">
        <SelectionFilterToggle
          selected={selectedListings}
          setSelected={setSelectedListings}
        />

        <div className="w-96 mx-auto mt-4 py-3 bg-gray-200 rounded-[10px] flex flex-col justify-center items-start gap-2">
          <div className="self-stretch px-4 flex flex-col justify-center items-start gap-1">
            <p className="self-stretch text-center text-gray-600 text-sm font-normal font-['Roboto'] leading-tight tracking-tight">
              You can select multiple roles to publish as listings. Our
              technology is design to find matches and help accelerate your
              growth.
            </p>
          </div>
        </div>

        {/* PUBLISH BUTTON */}
        <button
          className="mt-6 w-64 h-10 px-3.5 py-1.5 bg-[#AF52DE] hover:bg-[#9842C5] active:bg-[#7D2FA8] text-white text-base rounded-[40px] transition-colors duration-150 text-center"
          onClick={() => handlePublishListings()}
        >
          Publish Listings
        </button>
      </section>

      {/* BACK TO RECS */}
      <button
        className="flex items-center gap-1 pl-2.5 pr-1 py-1 cursor-pointer"
        onClick={() => handleStepChange('roles')}
      >
        <Image src="/icons/arrow_back.svg" alt="Back" width={24} height={28} />
        <span className="text-gray-700 text-base font-normal leading-7 tracking-tight">
          Back
        </span>
      </button>

      {/* SINGLE LISTING MODAL */}
      <SingleListingModal
        isOpen={showModal}
        onCancel={handleModalCancel}
        onProceed={handleModalProceed}
        pendingItem={pendingListing}
        setSelectedItems={setSelectedListings}
        itemTitle={pendingListing?.title || ''}
        title="Publish This Listing?"
        message={
          pendingListing ? (
            <>
              You&apos;ve chosen to publish{' '}
              <span className="font-medium">{pendingListing.title}</span>. This
              will be the only listing published. Would you like to continue?
            </>
          ) : (
            ''
          )
        }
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

export default ConfirmListings;
