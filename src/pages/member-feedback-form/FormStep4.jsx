import React from 'react';

const FormStep4 = ({ formState, updateFormData }) => {
  const renderStar = (rating) => {
    const isSelected = formState.overallSatisfaction >= rating;
    return (
      <div className="flex flex-col items-center">
        <span className="text-sm mb-2">{rating}</span>
        <label className="cursor-pointer">
          <input
            type="radio"
            name="overallSatisfaction"
            value={rating.toString()}
            className="sr-only"
            checked={formState.overallSatisfaction === rating.toString()}
            onChange={(e) =>
              updateFormData('overallSatisfaction', e.target.value)
            }
          />
          <svg
            className={`w-8 h-8 ${isSelected ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </label>
      </div>
    );
  };

  return (
    <>
      {/* Overall Experience & Satisfaction */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          Overall Experience & Satisfaction
          <span className="text-red-500">*</span>
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          (1 star = very dissatisfied to 5 stars = Very Satisfied)
        </p>

        {/* Star Rating Grid */}
        <div className="flex justify-center items-center gap-8 mb-8">
          {[1, 2, 3, 4, 5].map((rating) => (
            <div key={rating}>
              {renderStar(rating)}
            </div>
          ))}
        </div>
      </section>

      {/* Specific Suggestions */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          Do you have specific suggestions for improvement you'd like to share?
        </h3>
        <textarea
          name="improvementSuggestions"
          placeholder="Your answer"
          className="w-full p-3 border border-gray-300 rounded-md resize-vertical min-h-[100px] text-sm"
          value={formState.improvementSuggestions || ''}
          onChange={(e) =>
            updateFormData('improvementSuggestions', e.target.value)
          }
        ></textarea>
      </section>

      {/* General Feedback */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-4 font-bold">
          Is there any feedback you would like to share with the team?
        </h3>
        <textarea
          name="generalFeedback"
          placeholder="Your answer"
          className="w-full p-3 border border-gray-300 rounded-md resize-vertical min-h-[100px] text-sm"
          value={formState.generalFeedback || ''}
          onChange={(e) => updateFormData('generalFeedback', e.target.value)}
        ></textarea>
      </section>

      {/* Customer Panel */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <h3 className="mb-2 font-bold">
          Are you interested in joining a Customer Panel?
          <span className="text-red-500">*</span>
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          (a group who regularly provide feedback, insights, or opinions about
          products and services)
        </p>

        <div className="flex flex-col space-y-3">
          <label className="flex items-center">
            <input
              type="radio"
              name="customerPanel"
              value="ongoing"
              className="mr-3 w-4 h-4"
              checked={formState.customerPanel === 'ongoing'}
              onChange={(e) => updateFormData('customerPanel', e.target.value)}
            />
            <span className="text-sm">
              Sure! I am interested in providing feedback on an ongoing basis.
            </span>
          </label>

          <label className="flex items-center">
            <input
              type="radio"
              name="customerPanel"
              value="onetime"
              className="mr-3 w-4 h-4"
              checked={formState.customerPanel === 'onetime'}
              onChange={(e) => updateFormData('customerPanel', e.target.value)}
            />
            <span className="text-sm">
              I'm happy to give feedback on a one-time basis.
            </span>
          </label>

          <label className="flex items-center">
            <input
              type="radio"
              name="customerPanel"
              value="nothanks"
              className="mr-3 w-4 h-4"
              checked={formState.customerPanel === 'nothanks'}
              onChange={(e) => updateFormData('customerPanel', e.target.value)}
            />
            <span className="text-sm">
              No thanks. Love you all but I'm super busy.
            </span>
          </label>
        </div>
      </section>
    </>
  );
};

export default FormStep4;
