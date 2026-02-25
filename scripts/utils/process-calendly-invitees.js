export const processCalendlyInvitees = (users) => {
  console.log('Processing Calendly Invitee Data');

  const accreditedInvestorsMap = new Map();

  // TODO
  // Find Accredited Investors via explicit answers ✅
  // Find high probability of accredation: LP, GP, & Angel investor confirmation - confirm with someone on this criteria

  for (let i = 0; i < users.length; i++) {
    const invitee = users[i];
    const questionsAndAnswers = invitee.questions_and_answers;
    const email = invitee.email;

    if (questionsAndAnswers && questionsAndAnswers.length > 0) {
      for (const question of questionsAndAnswers) {
        if (
          question.question &&
          question.question.toLowerCase().includes('accredited')
        ) {
          // Set true for found, delete if false
          question.answer.toLowerCase() === 'yes'
            ? accreditedInvestorsMap.set(email, true)
            : accreditedInvestorsMap.delete(email);
          break; // Exit loop after accredited question found
        }
      }
    }

    // TODO
    // Company State:
    // Bootstrapping
    // Pre-seed
    // Seed
    // Series A+
  }

  console.log('Luma Event User Finished Processing');
  return accreditedInvestorsMap;
};
