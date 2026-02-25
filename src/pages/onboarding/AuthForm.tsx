'use client';

interface AuthFormProps {
  userEmail: string;
  handleFormInput: (value: string) => void;
  handleEmailAuth: (email: string) => void;
}

const AuthForm = ({
  userEmail,
  handleFormInput,
  handleEmailAuth,
}: AuthFormProps) => {
  return (
    <section>
      <section className="flex flex-col items-center px-5 py-7">
        <h2 className="self-stretch text-center justify-start !text-[#1565C0] !text-3xl !font-medium !font-['Roboto'] !mb-2">
          Verify Your Access
        </h2>

        <p className="text-center justify-start text-base font-normal !font-['Roboto'] mb-1">
          Enter your account email address to confirm your member status.
        </p>
      </section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleEmailAuth(userEmail);
        }}
      >
        <section className="flex flex-col">
          <label htmlFor="email">Email Address</label>
          <input
            className="!py-4 my-3"
            type="email"
            name="email"
            value={userEmail}
            onChange={(e) => {
              handleFormInput(e.target.value);
            }}
            placeholder="Enter Your Email"
            required
          />
        </section>
        <aside className="justify-self-center rounded-sm bg-[#999999] text-base font-normal !font-['Roboto'] py-[14px] px-4 mb-5">
          Please enter the email address associated with your account, or one at
          which we can reach you.
        </aside>

        <section className="text-center">
          <button className="w-[182px] px-6 py-2 bg-[#007AFF] hover:bg-[#0051D5] active:bg-[#003D99] text-white rounded-[40px] transition-colors duration-150 cursor-pointer mb-3">
            Verify Email
          </button>
        </section>
      </form>
    </section>
  );
};

export default AuthForm;
