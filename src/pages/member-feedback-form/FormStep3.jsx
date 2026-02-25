import React from 'react';

const FormStep3 = ({ formState, updateFormData }) => {
  return (
    <>
      {/* Question 1 */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          How much of an impact has each of the following Fourth Effect services
          had on your business or career?
          <span className="text-red-500">*</span>
        </h3>

        {/* Grid Container */}
        <div
          className="grid gap-4 items-center"
          style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr 1fr' }}
        >
          {/* Header Row */}
          <div></div> {/* Empty corner cell */}
          <div className="text-center text-sm font-medium">No Impact</div>
          <div className="text-center text-sm font-medium">Slight Impact</div>
          <div className="text-center text-sm font-medium">Moderate Impact</div>
          <div className="text-center text-sm font-medium">Very Impactful</div>
          <div className="text-center text-sm font-medium">
            Extremely Impactful
          </div>
          <div className="text-center text-sm font-medium">N/A</div>
          {/* Row 1: Workshops/Networking Events */}
          <div className="text-sm">Workshops/Networking Events</div>
          <div className="text-center">
            <input
              type="radio"
              name="workshopsNetworkingImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.workshopsNetworkingImpact === 'none'}
              onChange={(e) =>
                updateFormData('workshopsNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="workshopsNetworkingImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.workshopsNetworkingImpact === 'slight'}
              onChange={(e) =>
                updateFormData('workshopsNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="workshopsNetworkingImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.workshopsNetworkingImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('workshopsNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="workshopsNetworkingImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.workshopsNetworkingImpact === 'very'}
              onChange={(e) =>
                updateFormData('workshopsNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="workshopsNetworkingImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.workshopsNetworkingImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('workshopsNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="workshopsNetworkingImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.workshopsNetworkingImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('workshopsNetworkingImpact', e.target.value)
              }
            />
          </div>
          {/* Row 2: One-on-One Coaching/Mentoring	 */}
          <div className="text-sm">One-on-One Coaching/Mentoring </div>
          <div className="text-center">
            <input
              type="radio"
              name="coachingMentoringImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.coachingMentoringImpact === 'none'}
              onChange={(e) =>
                updateFormData('coachingMentoringImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="coachingMentoringImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.coachingMentoringImpact === 'slight'}
              onChange={(e) =>
                updateFormData('coachingMentoringImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="coachingMentoringImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.coachingMentoringImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('coachingMentoringImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="coachingMentoringImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.coachingMentoringImpact === 'very'}
              onChange={(e) =>
                updateFormData('coachingMentoringImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="coachingMentoringImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.coachingMentoringImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('coachingMentoringImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="coachingMentoringImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.coachingMentoringImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('coachingMentoringImpact', e.target.value)
              }
            />
          </div>
          {/* Row 3: Board Seat / Advisor Matching */}
          <div className="text-sm">Board Seat / Advisor Matching</div>
          <div className="text-center">
            <input
              type="radio"
              name="boardMatchingImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.boardMatchingImpact === 'none'}
              onChange={(e) =>
                updateFormData('boardMatchingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="boardMatchingImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.boardMatchingImpact === 'slight'}
              onChange={(e) =>
                updateFormData('boardMatchingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="boardMatchingImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.boardMatchingImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('boardMatchingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="boardMatchingImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.boardMatchingImpact === 'very'}
              onChange={(e) =>
                updateFormData('boardMatchingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="boardMatchingImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.boardMatchingImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('boardMatchingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="boardMatchingImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.boardMatchingImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('boardMatchingImpact', e.target.value)
              }
            />
          </div>
          {/* Row 4: Community Forums (WhatsApp) */}
          <div className="text-sm">Community Forums (WhatsApp)</div>
          <div className="text-center">
            <input
              type="radio"
              name="communityWhatsappImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.communityWhatsappImpact === 'none'}
              onChange={(e) =>
                updateFormData('communityWhatsappImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="communityWhatsappImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.communityWhatsappImpact === 'slight'}
              onChange={(e) =>
                updateFormData('communityWhatsappImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="communityWhatsappImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.communityWhatsappImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('communityWhatsappImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="communityWhatsappImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.communityWhatsappImpact === 'very'}
              onChange={(e) =>
                updateFormData('communityWhatsappImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="communityWhatsappImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.communityWhatsappImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('communityWhatsappImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="communityWhatsappImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.communityWhatsappImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('communityWhatsappImpact', e.target.value)
              }
            />
          </div>
          {/* Row 5: The Fourth Effect Platform Matching / Networking */}
          <div className="text-sm">
            The Fourth Effect Platform Matching / Networking
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformNetworkingImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.platformNetworkingImpact === 'none'}
              onChange={(e) =>
                updateFormData('platformNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformNetworkingImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.platformNetworkingImpact === 'slight'}
              onChange={(e) =>
                updateFormData('platformNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformNetworkingImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.platformNetworkingImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('platformNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformNetworkingImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.platformNetworkingImpact === 'very'}
              onChange={(e) =>
                updateFormData('platformNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformNetworkingImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.platformNetworkingImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('platformNetworkingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformNetworkingImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.platformNetworkingImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('platformNetworkingImpact', e.target.value)
              }
            />
          </div>
          {/* Row 6: The Fourth Effect Platform Resource Library/Tools */}
          <div className="text-sm">
            The Fourth Effect Platform Resource Library/Tools
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="resourceLibraryImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.resourceLibraryImpact === 'none'}
              onChange={(e) =>
                updateFormData('resourceLibraryImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="resourceLibraryImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.resourceLibraryImpact === 'slight'}
              onChange={(e) =>
                updateFormData('resourceLibraryImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="resourceLibraryImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.resourceLibraryImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('resourceLibraryImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="resourceLibraryImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.resourceLibraryImpact === 'very'}
              onChange={(e) =>
                updateFormData('resourceLibraryImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="resourceLibraryImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.resourceLibraryImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('resourceLibraryImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="resourceLibraryImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.resourceLibraryImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('resourceLibraryImpact', e.target.value)
              }
            />
          </div>
          {/* Row 7: Pitch Challenges */}
          <div className="text-sm">Pitch Challenges</div>
          <div className="text-center">
            <input
              type="radio"
              name="pitchChallengesImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.pitchChallengesImpact === 'none'}
              onChange={(e) =>
                updateFormData('pitchChallengesImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="pitchChallengesImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.pitchChallengesImpact === 'slight'}
              onChange={(e) =>
                updateFormData('pitchChallengesImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="pitchChallengesImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.pitchChallengesImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('pitchChallengesImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="pitchChallengesImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.pitchChallengesImpact === 'very'}
              onChange={(e) =>
                updateFormData('pitchChallengesImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="pitchChallengesImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.pitchChallengesImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('pitchChallengesImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="pitchChallengesImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.pitchChallengesImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('pitchChallengesImpact', e.target.value)
              }
            />
          </div>
          {/* Row 8: The Fourth Effect Platform facilitated Fund Raising */}
          <div className="text-sm">
            The Fourth Effect Platform facilitated Fund Raising
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFundraisingImpact"
              value="none"
              className="w-4 h-4"
              checked={formState.platformFundraisingImpact === 'none'}
              onChange={(e) =>
                updateFormData('platformFundraisingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFundraisingImpact"
              value="slight"
              className="w-4 h-4"
              checked={formState.platformFundraisingImpact === 'slight'}
              onChange={(e) =>
                updateFormData('platformFundraisingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFundraisingImpact"
              value="moderate"
              className="w-4 h-4"
              checked={formState.platformFundraisingImpact === 'moderate'}
              onChange={(e) =>
                updateFormData('platformFundraisingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFundraisingImpact"
              value="very"
              className="w-4 h-4"
              checked={formState.platformFundraisingImpact === 'very'}
              onChange={(e) =>
                updateFormData('platformFundraisingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFundraisingImpact"
              value="extreme"
              className="w-4 h-4"
              checked={formState.platformFundraisingImpact === 'extreme'}
              onChange={(e) =>
                updateFormData('platformFundraisingImpact', e.target.value)
              }
            />
          </div>
          <div className="text-center">
            <input
              type="radio"
              name="platformFundraisingImpact"
              value="n/a"
              className="w-4 h-4"
              checked={formState.platformFundraisingImpact === 'n/a'}
              onChange={(e) =>
                updateFormData('platformFundraisingImpact', e.target.value)
              }
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default FormStep3;
