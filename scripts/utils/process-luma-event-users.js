export const processLumaData = (users) => {
  console.log('Processing Luma Event User');
  const accreditedInvestorsMap = new Map();
  // TODO: IMPLEMENT PROBABILITY MAP
  // const probabilityMap = new Map()

  // TODO
  // Find Accredited Investors via explicit answers ✅
  // Find high probability of accredation: LP, GP, & Angel investor confirmation - confirm with someone on this criteria

  for (let i = 0; i < users.length; i++) {
    const eventUser = users[i];
    const registrationAnswers = eventUser.guest.registration_answers;
    const email = eventUser.guest.email;

    // PROCESS REGISTRATION ANSWERS
    if (registrationAnswers && registrationAnswers.length > 0) {
      for (const question of registrationAnswers) {
        // CHECK EXPLICIT
        if (question.label) {
          if (question.label.toLowerCase().includes('accredited')) {
            question.answer === 'Yes'
              ? accreditedInvestorsMap.set(email, true)
              : accreditedInvestorsMap.set(email, false);
            break; // Exit loop after accredited question found
          }
          // TODO: CHECK FOR ACCREDITATION PROBABILITY
          // if (question.label === 'Your title?' && question.answer === 'Yes') {
          //   accreditedInvestorsMap.set(email, true);
          // }
          // if fundraising, or a founder, then maybe if they have majority stake?
          // if investor but no indication of accreditation
          // general partner
          // limited partner
          // vc fund - but is that a person?
          // angel
          // interested in angel membership
          // looking for investors could mean founder or entr looking for funding - if high equity or also invest
          //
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
