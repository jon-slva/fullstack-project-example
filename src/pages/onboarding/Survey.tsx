'use client';
import { useEffect } from 'react';
import Script from 'next/script';
import type { OnboardingStep } from '../../components/onboarding/types';

declare global {
  interface Window {
    navoutSurveyCallback?: (data?: unknown) => void;
    NavOutWidget?: {
      renderInline?: (selector: string) => void;
    };
    NavOutConfig?: {
      companyId: string;
      surveyId?: string;
      widgetMode: 'single' | 'multi';
      apiBase: string;
      container: string;
      userData: {
        userId?: string;
        userEmail?: string;
      };
      globalIdentifiers: {
        requireIdentifier: boolean;
        identifierTypes: string[];
        identifierFields: Record<string, string>;
        allowSurveyOverride: boolean;
        requireOverrideReason: boolean;
        allowedOverrideTypes: string[];
      };
    };
  }
}

interface SurveyProps {
  uuid: string;
  userEmail: string;
  handleStepChange: (step: OnboardingStep) => void;
}

const Survey = ({ uuid, userEmail, handleStepChange }: SurveyProps) => {
  // Set up global callback and config for Navout widget

  if (typeof window !== 'undefined') {
    // Callback for survey completion
    window.navoutSurveyCallback = (surveyData) => {
      console.log('Survey submitted!');
      handleStepChange('roles');
    };

    // Fallback config for widget
    window.NavOutConfig = {
      companyId: '17',
      surveyId: undefined, // Set specific survey ID if needed
      widgetMode: 'multi', // 'single' if surveyId is set
      apiBase: 'https://api.gonavout.com/api',
      container: 'survey-container',
      userData: {
        userId: uuid,
        userEmail,
      },
      globalIdentifiers: {
        requireIdentifier: true,
        identifierTypes: ['email', 'uuid'],
        identifierFields: {
          email: 'user_email',
          uuid: 'user_id',
          custom: 'custom_field',
        },
        allowSurveyOverride: true,
        requireOverrideReason: true,
        allowedOverrideTypes: ['email', 'uuid', 'custom'],
      },
    };
  }

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (typeof window !== 'undefined') {
        // Clean up global references
        delete window.navoutSurveyCallback;
        delete window.NavOutConfig;

        // Remove NavOut widget DOM elements
        const selectorsToRemove = [
          '[navout-global-widget]',
          '.navout-widget-container',
          'iframe[src*="gonavout.com"]',
          '#survey-container > *', // Children injected into container
        ];

        selectorsToRemove.forEach((selector) => {
          document.querySelectorAll(selector).forEach((el) => el.remove());
        });

        // Remove any NavOut injected styles
        document
          .querySelectorAll('style[data-navout]')
          .forEach((el) => el.remove());
      }
    };
  }, []);

  return (
    <>
      <Script
        id="navout-global-widget"
        src="https://gonavout.com/embed/global-widget.js"
        strategy="afterInteractive"
        // Matching attributes
        data-company-id="17"
        data-api-base="https://api.gonavout.com/api"
        data-user-id={uuid}
        data-user-email={userEmail}
        data-custom-user-field=""
        data-require-identifier="true"
        data-identifier-fields='{"email":"user_email","uuid":"user_id","custom":"custom_field"}'
        data-allow-survey-override="true"
        data-require-override-reason="true"
        data-allowed-override-types="email,uuid,custom"
        data-container="survey-container"
        data-identifier-types="email,uuid" // was: "email"
        data-theme="light"
        data-position="bottom-right"
        data-button-text="Take Survey"
        data-button-color="#007BFF"
        data-auto-open="false"
        data-delay="0"
        data-callback-name="navoutSurveyCallback"
        onLoad={() => {
          console.log('Script loaded');
          window.NavOutWidget?.renderInline?.('#survey-container');
        }}
        onError={(e) => {
          console.error('Failed to load NavOut widget:', e);
        }}
      />

      <div id="survey-container" style={{ minHeight: 300 }} />
    </>
  );
};

export default Survey;
