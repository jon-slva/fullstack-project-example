'use client';
import { useState } from 'react';
import FormStep1 from './FormStep1.jsx';
import FormStep2 from './FormStep2.jsx';
import FormStep3 from './FormStep3.jsx';
import FormStep4 from './FormStep4.jsx';
import FormStep5 from './FormStep5.jsx';
import Toast from '../../components/Toast';

const MemberFeedbackForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({
    message: '',
    type: '',
    isVisible: false,
  });
  const [formState, setFormState] = useState({
    role: [],
    membershipDuration: '',
    howBecameInterested: '',
    whatsappFrequency: '',
    platformFrequency: '',
    eventsFrequency: '',
    utilizedServices: [],
    workshopsNetworkingImpact: '',
    coachingMentoringImpact: '',
    boardMatchingImpact: '',
    communityWhatsappImpact: '',
    platformNetworkingImpact: '',
    resourceLibraryImpact: '',
    pitchChallengesImpact: '',
    platformFundraisingImpact: '',
    overallSatisfaction: '',
    improvementSuggestions: '',
    generalFeedback: '',
    customerPanel: '',

    contactEmail: '',
  });
  const totalSteps = 5;

  const progressPercentage = (currentStep / totalSteps) * 100;

  // Toast helper function
  const showToast = (message, type = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  };

  // HANDLER FUNCTIONS
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (isSubmitting) {
      console.log('Already submitting, please wait...');
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('Submitting form:', formState);

      const response = await fetch('/api/user-feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (response.ok) {
        console.log('Feedback submitted successfully', result);
        // Clear form and return to step 1 after successful submission
        handleClearForm();
        // Show success message
        showToast(
          'Feedback submitted successfully! Thank you for your input.',
          'success'
        );
      } else {
        console.error('Failed to submit feedback', result.message);
        // Show error message
        showToast('Failed to submit feedback. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Submission Error', error);
      // Show error message
      showToast(
        'An error occurred while submitting. Please try again.',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateFormData = (field, value) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClearForm = () => {
    setFormState({
      role: [],
      membershipDuration: '',
      howBecameInterested: '',
      whatsappFrequency: '',
      platformFrequency: '',
      eventsFrequency: '',
      utilizedServices: [],
      workshopsNetworkingImpact: '',
      coachingMentoringImpact: '',
      boardMatchingImpact: '',
      communityWhatsappImpact: '',
      platformNetworkingImpact: '',
      resourceLibraryImpact: '',
      pitchChallengesImpact: '',
      platformFundraisingImpact: '',
      overallSatisfaction: '',
      improvementSuggestions: '',
      generalFeedback: '',
      customerPanel: '',
      contactEmail: '',
    });
    setCurrentStep(1);
  };

  const handleNextStep = () => {
    if (validateStep(currentStep, formState) && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // VALIDATION
  const validateStep = (stepNumber, formState) => {
    switch (stepNumber) {
      case 1:
        return (
          formState.role?.length > 0 &&
          formState.membershipDuration &&
          formState.howBecameInterested
        );
      case 2:
        return (
          formState.whatsappFrequency &&
          formState.platformFrequency &&
          formState.eventsFrequency &&
          formState.utilizedServices?.length > 0
        );
      case 3:
        return (
          formState.workshopsNetworkingImpact &&
          formState.coachingMentoringImpact &&
          formState.boardMatchingImpact &&
          formState.communityWhatsappImpact &&
          formState.platformNetworkingImpact &&
          formState.resourceLibraryImpact &&
          formState.pitchChallengesImpact &&
          formState.platformFundraisingImpact
        );
      case 4:
        return formState.overallSatisfaction && formState.customerPanel;
      case 5:
        return formState.contactEmail && formState.contactEmail.includes('@');
      default:
        return false;
    }
  };

  const formSteps = {
    1: (
      <FormStep1 formState={formState} updateFormData={handleUpdateFormData} />
    ),
    2: (
      <FormStep2 formState={formState} updateFormData={handleUpdateFormData} />
    ),
    3: (
      <FormStep3 formState={formState} updateFormData={handleUpdateFormData} />
    ),
    4: (
      <FormStep4 formState={formState} updateFormData={handleUpdateFormData} />
    ),
    5: (
      <FormStep5 formState={formState} updateFormData={handleUpdateFormData} />
    ),
  };

  const isCurrentStepValid = validateStep(currentStep, formState);

  return (
    <div className=" w-[720px] flex flex-col  items-center mx-auto">
      <header className="bg-white rounded-xl border border-gray-300 p-6 my-3 w-full bg-[url('/tfe-member-feedback-header.png')] bg-cover bg-center h-40">
        Header Image here
      </header>

      <section className="bg-white rounded-xl border border-gray-300 p-6 my-3 w-full drop-shadow-sm">
        <h1 className="text-4xl">The Fourth Effect Member Feedback</h1>
        <p className="my-3">
          We would love to hear your thoughts or feedback on how we can improve
          your experience and positive impact!
        </p>
        <p className="text-red-500">* indicates required question</p>
      </section>

      {/* Render Steps */}
      <form onSubmit={handleSubmit} className="w-full">
        {formSteps[currentStep]}

        {/* Footer */}
        <footer className="w-full flex mt-3 justify-between items-center">
          {/* Back Button */}
          {currentStep === 1 ? null : (
            <button
              type="button"
              onClick={handlePrevStep}
              // disabled={currentStep === 1}
              className="w-20 h-9 flex justify-center items-center rounded-sm text-sm bg-white text-gray-500 font-bold drop-shadow-sm"
            >
              Back
            </button>
          )}

          {/* Next / Submit Button */}
          {currentStep === totalSteps ? (
            <button
              type="submit"
              className="w-20 h-9 flex justify-center items-center rounded-sm text-sm bg-blue-500 text-white font-bold drop-shadow-sm disabled:opacity-50"
              disabled={!isCurrentStepValid || isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextStep}
              disabled={!isCurrentStepValid}
              className="w-20 h-9 flex justify-center items-center rounded-sm text-sm bg-blue-500 text-white font-bold drop-shadow-sm disabled:opacity-50"
            >
              Next
            </button>
          )}

          <div className="flex flex-col items-center gap-1">
            {/* Progress Bar */}
            <div className="w-32 bg-gray-300 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-sm text-gray-600">
              Page {currentStep} of {totalSteps}
            </p>
          </div>

          {/* Clear Button */}
          <button
            type="button"
            onClick={handleClearForm}
            className="w-20 h-9 flex justify-center items-center rounded-sm text-sm text-gray-500 font-bold"
          >
            Clear Form
          </button>
        </footer>
      </form>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
};

export default MemberFeedbackForm;
