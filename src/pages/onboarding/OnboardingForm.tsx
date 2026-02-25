'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import GetStarted from './GetStarted';
import AuthForm from './AuthForm';
import Survey from './Survey';
import { RecommendedRoles } from '../../components/onboarding/RecommendedRoles';
import { ConfirmListings } from './ConfirmListings';
import ThankYou from './ThankYou';
import OnboardingHeader from '../../components/onboarding/OnboardingHeader';
import type {
  OnboardingStep,
  Role,
  ListingDraft,
  ListingDraftsResponse,
  RecommendedRoles as RecommendedRolesType,
} from '../../components/onboarding/types';

const OnboardingForm = () => {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('get-started');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  // const [isLoading, setIsLoading] = useState<boolean>(true);
  // const [fetchError, setFetchError] = useState<boolean>(false);
  // const [authError, setAuthError] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');
  const [uuid, setUuid] = useState<string>('');
  const [recommendedRoles, setRecommendedRoles] =
    useState<RecommendedRolesType | null>(null);
  const [selectedRecs, setSelectedRecs] = useState<Role[]>([]);
  const [selectedListings, setSelectedListings] = useState<ListingDraft[]>([]);
  const [listingDrafts, setListingDrafts] =
    useState<ListingDraftsResponse | null>(null);

  const handleFormInput = (input: string) => {
    setUserEmail(input);
  };

  const handleStepChange = (step: OnboardingStep) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentStep(step);
      setIsTransitioning(false);
    }, 200);
  };

  const authenticate = async () => {
    try {
      const sessionId = await axios.post('/api/clojure-auth');
      console.log('Retrieved Token', sessionId.data.data);
      setSessionId(sessionId.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEmailAuth = async (email: string) => {
    try {
      const response = await axios.post('/api/email-check', {
        sessionId,
        userEmail: email,
      });

      const { sgId, companyProfile } = response.data.data;
      console.log('Email check passed:', { sgId, companyProfile });
      setUuid(sgId);

      // TODO: Store companyProfile in state for later use
      handleStepChange('survey');
    } catch (error) {
      console.error('Email check failed:', error);
      // Still advance for now — swap to error handling when backend is live
      handleStepChange('survey');
    }
  };

  // Generate a unique provisional ID when component mounts
  useEffect(() => {
    authenticate();

    // crypto.randomUUID() requires HTTPS; fallback for HTTP environments
    const id =
      typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
          });
    setUuid(id);
  }, []);

  return (
    <div className="flex flex-col justify-center items-center px-4 py-18">
      {(currentStep === 'get-started' || currentStep === 'auth') && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <OnboardingHeader />
        </div>
      )}

      {currentStep === 'get-started' && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <GetStarted handleStepChange={handleStepChange} />
        </div>
      )}
      {currentStep === 'auth' && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <AuthForm
            userEmail={userEmail}
            handleFormInput={handleFormInput}
            handleEmailAuth={handleEmailAuth}
          />
        </div>
      )}
      {currentStep === 'survey' && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <Survey
            uuid={uuid}
            userEmail={userEmail}
            handleStepChange={handleStepChange}
          />
        </div>
      )}
      {currentStep === 'roles' && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <RecommendedRoles
            uuid={uuid}
            userEmail={userEmail}
            recommendedRoles={recommendedRoles}
            setRecommendedRoles={setRecommendedRoles}
            selectedRecs={selectedRecs}
            setSelectedRecs={setSelectedRecs}
            handleStepChange={handleStepChange}
            sessionId={sessionId}
          />
        </div>
      )}
      {currentStep === 'confirm' && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <ConfirmListings
            uuid={uuid}
            userEmail={userEmail}
            sessionId={sessionId}
            recommendationQueryId={recommendedRoles.query_id}
            selectedRecs={selectedRecs}
            selectedListings={selectedListings}
            setSelectedListings={setSelectedListings}
            handleStepChange={handleStepChange}
            listingDrafts={listingDrafts}
            setListingDrafts={setListingDrafts}
          />
        </div>
      )}
      {currentStep === 'thankyou' && (
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <ThankYou />
        </div>
      )}
    </div>
  );
};

export default OnboardingForm;
