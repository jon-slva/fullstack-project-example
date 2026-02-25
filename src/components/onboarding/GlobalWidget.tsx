import { useEffect } from 'react';
// import { OnboardingStep } from '../types';

// interface GlobalWidgetProps {
//   mode?: 'overlay' | 'inline';
//   triggerType?: 'button' | 'user-event';
//   uuid: string;
//   userEmail: string;
//   handleStepChange: (step: OnboardingStep) => void;
// }

const GlobalWidget = ({
  mode = 'inline',
  triggerType = 'button',
  uuid,
  userEmail,
  handleStepChange,
}) => {
  useEffect(() => {
    // Define callback if needed
    if (typeof window !== 'undefined') {
      window.navoutSurveyCallback = (surveyData) => {
        console.log('Survey submitted!', surveyData);
        handleStepChange('roles');
      };
    }

    const script = document.createElement('script');
    script.src = 'https://gonavout.com/embed/global-widget.js';
    script.setAttribute('data-company-id', '17');
    script.setAttribute('data-api-base', 'https://api.gonavout.com/api');
    script.setAttribute('data-theme', 'light');

    // Use props to determine behavior
    script.setAttribute('data-mode', mode);
    script.setAttribute('data-position', 'bottom-right');
    script.setAttribute('data-button-text', 'Take Survey');
    script.setAttribute('data-button-color', '#007bff');
    script.setAttribute('data-auto-open', 'false');
    script.setAttribute('data-delay', '0');

    script.setAttribute('data-trigger-type', triggerType); // missing from new code

    // Ensure callback works for both modes
    script.setAttribute('data-callback-name', 'navoutSurveyCallback'); // missing from new code

    // Pass attributes to script
    script.setAttribute('data-user-id', uuid);
    script.setAttribute('data-user-email', userEmail);
    script.setAttribute('data-custom-user-field', '');
    script.setAttribute('data-require-identifier', 'true');
    script.setAttribute('data-identifier-types', 'email,uuid');
    script.setAttribute(
      'data-identifier-fields',
      '{"email":"user_email","uuid":"user_id","custom":"custom_field"}'
    );

    script.setAttribute('data-allow-survey-override', 'true');
    script.setAttribute('data-require-override-reason', 'true');
    script.setAttribute('data-allowed-override-types', 'email,uuid,custom');

    document.head.appendChild(script);

    script.onload = () => {
      // If we're using inline + user-event → we must trigger manually
      if (mode === 'inline' && triggerType === 'user-event') {
        window.NavOutWidget.renderInline?.('#navout-inline-host');
      }
    };

    return () => {
      const existingScript = document.querySelector(
        'script[src="https://gonavout.com/embed/global-widget.js"]'
      );
      if (existingScript) document.head.removeChild(existingScript);
      delete window.navoutSurveyCallback;
    };
  }, [mode, triggerType, uuid, userEmail]);

  return (
    <div>
      <h2>NavOut Global Widget</h2>

      {/* Only add mount point when in inline mode */}
      {mode === 'inline' && (
        <div id="navout-inline-host" style={{ minHeight: 300 }} />
      )}
    </div>
  );
};

export default GlobalWidget;
