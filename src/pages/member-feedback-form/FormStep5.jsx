import React from 'react';

const FormStep5 = ({ formState, updateFormData }) => {
  return (
    <>
      {/* Contact Information Section */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm">
        <div className="bg-gray-600 text-white p-3 -m-6 mb-4 rounded-t-xl">
          <h3 className="font-medium text-white">
            My contact information for follow up.
          </h3>
        </div>

        <div className="mt-6">
          <h4 className="mb-4 font-bold">
            Please share the email address associated with your account so we
            can follow up.
            <span className="text-red-500">*</span>
          </h4>
          <input
            id="contactEmail"
            type="email"
            name="contactEmail"
            placeholder="Your answer"
            value={formState.contactEmail || ''}
            onChange={(e) => updateFormData('contactEmail', e.target.value)}
            className="w-full p-3 border-b-2 border-gray-300 focus:border-blue-500 outline-none bg-transparent text-sm"
            required
          />
        </div>
      </section>

      {/* Thank You Section */}
      <section className="bg-white rounded-xl border border-gray-300 p-6 w-full my-3 drop-shadow-sm text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Thank you for your feedback!
        </h2>
        <p className="text-gray-600 mb-4">
          We appreciate you taking the time to share your thoughts with us. Your
          feedback helps us improve and better serve our community.
        </p>
        <p className="text-sm text-gray-500">
          We'll review your responses and may follow up with you via the email
          address you provided.
        </p>
      </section>
    </>
  );
};

export default FormStep5;
