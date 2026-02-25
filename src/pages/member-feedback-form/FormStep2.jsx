import React from 'react';

const FormStep2 = ({ formState, updateFormData }) => {
  const handleCheckboxChange = (field, service, checked) => {
    const currentServices = formState[field] || [];

    if (checked) {
      if (!currentServices.includes(service)) {
        updateFormData(field, [...currentServices, service]);
      }
    } else {
      updateFormData(
        field,
        currentServices.filter((s) => s !== service)
      );
    }
  };

  return (
    <>
      {/* Question 1 */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          How often do you engage with The Fourth Effect's services, platform,
          or community? <span className="text-red-500">*</span>
        </h3>

        {/* Grid Container */}
        <div className="grid grid-cols-6 gap-4 items-center">
          {/* Header Row */}
          <div></div> {/* Empty corner cell */}
          <div className="text-center text-sm font-medium">Daily</div>
          <div className="text-center text-sm font-medium">Weekly</div>
          <div className="text-center text-sm font-medium">Monthly</div>
          <div className="text-center text-sm font-medium">Quarterly</div>
          <div className="text-center text-sm font-medium">
            I haven't engaged yet
          </div>
          {/* Row 1: WhatsApp Community */}
          <div className="text-sm">The Fourth Effect's WhatsApp community</div>
          <div className="text-center">
            <input
              type="radio"
              name="whatsappFrequency"
              value="daily"
              className="w-4 h-4"
              checked={formState.whatsappFrequency === 'daily'}
              onChange={(e) =>
                updateFormData('whatsappFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="whatsappFrequency"
              value="weekly"
              className="w-4 h-4"
              checked={formState.whatsappFrequency === 'weekly'}
              onChange={(e) =>
                updateFormData('whatsappFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="whatsappFrequency"
              value="monthly"
              className="w-4 h-4"
              checked={formState.whatsappFrequency === 'monthly'}
              onChange={(e) =>
                updateFormData('whatsappFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="whatsappFrequency"
              value="quarterly"
              className="w-4 h-4"
              checked={formState.whatsappFrequency === 'quarterly'}
              onChange={(e) =>
                updateFormData('whatsappFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="whatsappFrequency"
              value="never"
              className="w-4 h-4"
              checked={formState.whatsappFrequency === 'never'}
              onChange={(e) =>
                updateFormData('whatsappFrequency', e.target.value)
              }
            />
          </div>
          {/* Row 2: Platform Services */}
          <div className="text-sm">The Fourth Effect's platform services</div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFrequency"
              value="daily"
              className="w-4 h-4"
              checked={formState.platformFrequency === 'daily'}
              onChange={(e) =>
                updateFormData('platformFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFrequency"
              value="weekly"
              className="w-4 h-4"
              checked={formState.platformFrequency === 'weekly'}
              onChange={(e) =>
                updateFormData('platformFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFrequency"
              value="monthly"
              className="w-4 h-4"
              checked={formState.platformFrequency === 'monthly'}
              onChange={(e) =>
                updateFormData('platformFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFrequency"
              value="quarterly"
              className="w-4 h-4"
              checked={formState.platformFrequency === 'quarterly'}
              onChange={(e) =>
                updateFormData('platformFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFrequency"
              value="never"
              className="w-4 h-4"
              checked={formState.platformFrequency === 'never'}
              onChange={(e) =>
                updateFormData('platformFrequency', e.target.value)
              }
            />
          </div>
          {/* Row 3: In-person Events */}
          <div className="text-sm">The Fourth Effect in-person events</div>
          <div className="text-center">
            <input
              type="radio"
              name="eventsFrequency"
              value="daily"
              className="w-4 h-4"
              checked={formState.eventsFrequency === 'daily'}
              onChange={(e) =>
                updateFormData('eventsFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="eventsFrequency"
              value="weekly"
              className="w-4 h-4"
              checked={formState.eventsFrequency === 'weekly'}
              onChange={(e) =>
                updateFormData('eventsFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="eventsFrequency"
              value="monthly"
              className="w-4 h-4"
              checked={formState.eventsFrequency === 'monthly'}
              onChange={(e) =>
                updateFormData('eventsFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="eventsFrequency"
              value="quarterly"
              className="w-4 h-4"
              checked={formState.eventsFrequency === 'quarterly'}
              onChange={(e) =>
                updateFormData('eventsFrequency', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="eventsFrequency"
              value="never"
              className="w-4 h-4"
              checked={formState.eventsFrequency === 'never'}
              onChange={(e) =>
                updateFormData('eventsFrequency', e.target.value)
              }
            />
          </div>
        </div>
      </section>

      {/* Question 2 */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          Which of the following service offerings have you utilized? (Select
          all that apply)
          <span className="text-red-500">*</span>
        </h3>
        <div className="flex flex-col">
          <label className="my-2 text-sm" htmlFor="workshopsNetworking">
            <input
              className="mr-2"
              type="checkbox"
              value="workshopsNetworking"
              id="workshopsNetworking"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('workshopsNetworking') ||
                false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'workshopsNetworking',
                  e.target.checked
                )
              }
            />
            Workshops/Networking Events
          </label>

          <label className="my-2 text-sm" htmlFor="coachingMentoring">
            <input
              className="mr-2"
              type="checkbox"
              value="coachingMentoring"
              id="coachingMentoring"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('coachingMentoring') ||
                false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'coachingMentoring',
                  e.target.checked
                )
              }
            />
            One-on-One Coaching/Mentoring
          </label>

          <label className="my-2 text-sm" htmlFor="boardMatching">
            <input
              className="mr-2"
              type="checkbox"
              value="boardMatching"
              id="boardMatching"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('boardMatching') || false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'boardMatching',
                  e.target.checked
                )
              }
            />
            Board Seat / Advisor Matching
          </label>

          <label className="my-2 text-sm" htmlFor="communityWhatsApp">
            <input
              className="mr-2"
              type="checkbox"
              value="communityWhatsApp"
              id="communityWhatsApp"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('communityWhatsApp') ||
                false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'communityWhatsApp',
                  e.target.checked
                )
              }
            />
            Community Messaging (WhatsApp)
          </label>

          <label className="my-2 text-sm" htmlFor="platformNetworking">
            <input
              className="mr-2"
              type="checkbox"
              value="platformNetworking"
              id="platformNetworking"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('platformNetworking') ||
                false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'platformNetworking',
                  e.target.checked
                )
              }
            />
            The Fourth Effect Platform Matching / Networking
          </label>
          <label className="my-2 text-sm" htmlFor="resourceLibrary">
            <input
              className="mr-2"
              type="checkbox"
              value="resourceLibrary"
              id="resourceLibrary"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('resourceLibrary') || false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'resourceLibrary',
                  e.target.checked
                )
              }
            />
            The Fourth Effect Platform Resource Library/Tools
          </label>
          <label className="my-2 text-sm" htmlFor="pitchChallenges">
            <input
              className="mr-2"
              type="checkbox"
              value="pitchChallenges"
              id="pitchChallenges"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('pitchChallenges') || false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'pitchChallenges',
                  e.target.checked
                )
              }
            />
            Pitch Challenges
          </label>
          <label className="my-2 text-sm" htmlFor="fundRaising">
            <input
              className="mr-2"
              type="checkbox"
              value="fundRaising"
              id="fundRaising"
              name="utilizedServices"
              checked={
                formState.utilizedServices?.includes('fundRaising') || false
              }
              onChange={(e) =>
                handleCheckboxChange(
                  'utilizedServices',
                  'fundRaising',
                  e.target.checked
                )
              }
            />
            The Fourth Effect Platform facilitated Fund Raising
          </label>
        </div>
      </section>
    </>
  );
};

export default FormStep2;
