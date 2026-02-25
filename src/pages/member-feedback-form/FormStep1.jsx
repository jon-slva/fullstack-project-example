import React, { useRef, useState } from 'react';

const FormStep1 = ({ formState, updateFormData }) => {
  const otherInputRef = useRef(null);
  const [isOtherChecked, setIsOtherChecked] = useState(false);
  const handleCheckboxChange = (field, role, checked) => {
    const currentRoles = formState[field] || [];

    if (checked) {
      // Add role if it's not already in the array
      if (!currentRoles.includes(role)) {
        updateFormData(field, [...currentRoles, role]);
      }
    } else {
      // Remove role from array
      updateFormData(
        field,
        currentRoles.filter((r) => r !== role)
      );
    }
  };

  const handleOtherTextChange = (value) => {
    const currentRoles = formState.role || [];

    if (value.trim()) {
      // Replace any existing "other" value with the new one (preserve spaces in the middle, only trim for empty check)
      const newRoles = currentRoles.filter((role) =>
        ['Founder', 'Executive', 'Advisor or Director', 'Investor'].includes(
          role
        )
      );
      updateFormData('role', [...newRoles, value]);
    } else {
      // Remove any "other" values
      updateFormData(
        'role',
        currentRoles.filter((role) =>
          ['Founder', 'Executive', 'Advisor or Director', 'Investor'].includes(
            role
          )
        )
      );
    }
  };

  const getOtherValue = () => {
    const currentRoles = formState.role || [];
    const otherRole = currentRoles.find(
      (role) =>
        !['Founder', 'Executive', 'Advisor or Director', 'Investor'].includes(
          role
        )
    );
    return otherRole || '';
  };

  return (
    <>
      {/* Question 1 */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          How would you describe yourself? Select all that apply.
          <span className="text-red-500">*</span>
        </h3>

        <div className="flex flex-col">
          <label className="my-2 text-sm" htmlFor="founder">
            <input
              className="mr-2"
              type="checkbox"
              value={true}
              id="founder"
              name="role"
              checked={formState.role?.includes('Founder') || false}
              onChange={(e) =>
                handleCheckboxChange('role', 'Founder', e.target.checked)
              }
            />
            Founder
          </label>

          <label className="my-2 text-sm" htmlFor="executive">
            <input
              className="mr-2"
              type="checkbox"
              value="executive"
              id="executive"
              name="role"
              checked={formState.role?.includes('Executive') || false}
              onChange={(e) =>
                handleCheckboxChange('role', 'Executive', e.target.checked)
              }
            />
            Executive
          </label>

          <label className="my-2 text-sm" htmlFor="advisorDirector">
            <input
              className="mr-2"
              type="checkbox"
              value="advisorDirector"
              id="advisorDirector"
              name="role"
              checked={formState.role?.includes('Advisor or Director') || false}
              onChange={(e) =>
                handleCheckboxChange(
                  'role',
                  'Advisor or Director',
                  e.target.checked
                )
              }
            />
            Advisor or Director
          </label>

          <label className="my-2 text-sm" htmlFor="investor">
            <input
              className="mr-2"
              type="checkbox"
              value="investor"
              id="investor"
              name="role"
              checked={formState.role?.includes('Investor') || false}
              onChange={(e) =>
                handleCheckboxChange('role', 'Investor', e.target.checked)
              }
            />
            Investor
          </label>

          <label className="my-2 text-sm" htmlFor="other">
            <input
              className="mr-2"
              type="checkbox"
              value="other"
              id="other"
              name="role"
              checked={isOtherChecked}
              onChange={(e) => {
                const checked = e.target.checked;
                setIsOtherChecked(checked);

                if (checked) {
                  // When checked, focus the text input
                  setTimeout(() => {
                    otherInputRef.current?.focus();
                  }, 0);
                } else {
                  // When unchecked, clear the text
                  handleOtherTextChange('');
                }
              }}
            />
            Other
          </label>
          <input
            ref={otherInputRef}
            id="role-other-text"
            name="roleOtherText"
            type="text"
            value={getOtherValue()}
            onChange={(e) => handleOtherTextChange(e.target.value)}
            placeholder="Please specify..."
            disabled={!isOtherChecked}
            className={`ml-6 mt-1 px-3 py-1 border border-gray-300 rounded ${
              !isOtherChecked
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white'
            }`}
          />
        </div>
      </section>

      {/* Question 2 */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          How long have you been a member of The Fourth Effect?
          <span className="text-red-500">*</span>
        </h3>
        <div className="flex flex-col">
          <label className="my-2 text-sm" htmlFor="<3mo">
            <input
              className="mr-2"
              type="radio"
              value="<3mo"
              id="<3mo"
              name="membershipDuration"
              checked={formState.membershipDuration === '<3mo'}
              onChange={(e) =>
                updateFormData('membershipDuration', e.target.value)
              }
            />
            Less that 3 months
          </label>

          <label className="my-2 text-sm" htmlFor="3-6mo">
            <input
              className="mr-2"
              type="radio"
              value="3-6mo"
              id="3-6mo"
              name="membershipDuration"
              checked={formState.membershipDuration === '3-6mo'}
              onChange={(e) =>
                updateFormData('membershipDuration', e.target.value)
              }
            />
            3-6 months
          </label>

          <label className="my-2 text-sm" htmlFor="6-12mo">
            <input
              className="mr-2"
              type="radio"
              value="6-12mo"
              id="6-12mo"
              name="membershipDuration"
              checked={formState.membershipDuration === '6-12mo'}
              onChange={(e) =>
                updateFormData('membershipDuration', e.target.value)
              }
            />
            6-12 months
          </label>

          <label className="my-2 text-sm" htmlFor="1-2yr">
            <input
              className="mr-2"
              type="radio"
              value="1-2yr"
              id="1-2yr"
              name="membershipDuration"
              checked={formState.membershipDuration === '1-2yr'}
              onChange={(e) =>
                updateFormData('membershipDuration', e.target.value)
              }
            />
            1-2 years
          </label>

          <label className="my-2 text-sm" htmlFor=">2yr">
            <input
              className="mr-2"
              type="radio"
              value=">2yr"
              id=">2yr"
              name="membershipDuration"
              checked={formState.membershipDuration === '>2yr'}
              onChange={(e) =>
                updateFormData('membershipDuration', e.target.value)
              }
            />
            More than 2 years
          </label>
        </div>
      </section>

      {/* Question 3 */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          How did you first become interested in The Fourth Effect?
          <span className="text-red-500">*</span>
        </h3>
        <div className="flex flex-col">
          <label className="my-2 text-sm" htmlFor="event">
            <input
              className="mr-2"
              type="radio"
              value="Event"
              id="event"
              name="howBecameInterested"
              checked={formState.howBecameInterested === 'Event'}
              onChange={(e) =>
                updateFormData('howBecameInterested', e.target.value)
              }
            />
            An In-person event
          </label>

          <label className="my-2 text-sm" htmlFor="recommendation">
            <input
              className="mr-2"
              type="radio"
              value="Recommendation"
              id="recommendation"
              name="howBecameInterested"
              checked={formState.howBecameInterested === 'Recommendation'}
              onChange={(e) =>
                updateFormData('howBecameInterested', e.target.value)
              }
            />
            Recommendation from a peer, partner
          </label>

          <label className="my-2 text-sm" htmlFor="enterprise">
            <input
              className="mr-2"
              type="radio"
              value="Enterprise"
              id="enterprise"
              name="howBecameInterested"
              checked={formState.howBecameInterested === 'Enterprise'}
              onChange={(e) =>
                updateFormData('howBecameInterested', e.target.value)
              }
            />
            Via enterprise association with The Fourth Effect
          </label>

          <label className="my-2 text-sm" htmlFor="published">
            <input
              className="mr-2"
              type="radio"
              value="Published"
              id="published"
              name="howBecameInterested"
              checked={formState.howBecameInterested === 'Published'}
              onChange={(e) =>
                updateFormData('howBecameInterested', e.target.value)
              }
            />
            Published content or white paper
          </label>

          <label className="my-2 text-sm" htmlFor="community">
            <input
              className="mr-2"
              type="radio"
              value="Community"
              id="community"
              name="howBecameInterested"
              checked={formState.howBecameInterested === 'Community'}
              onChange={(e) =>
                updateFormData('howBecameInterested', e.target.value)
              }
            />
            Through The Fourth Effect community
          </label>
        </div>
      </section>
    </>
  );
};

export default FormStep1;
