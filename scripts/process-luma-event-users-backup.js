export const processLumaData = (users) => {
  console.log('Processing Luma Event User');
  const accreditedInvestorsMap = new Map();
  // TODO: IMPLEMENT PROBABILITY MAP
  // const probabilityMap = new Map()

  // TODO
  // Find Accredited Investors via explicit answers ✅
  // Find high probability of accredation: LP, GP, & VC Fund - automatically accredited
  // Angel high probability but not definite

  for (let i = 0; i < users.length; i++) {
    const eventUser = users[i];
    const registrationAnswers = eventUser.guest.registration_answers;
    const email = eventUser.guest.email;

    // PROCESS REGISTRATION ANSWERS
    if (registrationAnswers && registrationAnswers.length > 0) {
      for (const question of registrationAnswers) {
        if (question.label) {
          // CHECK EXPLICIT
          if (question.label.toLowerCase().includes('accredited')) {
            question.answer === 'Yes'
              ? accreditedInvestorsMap.set(email, true)
              : accreditedInvestorsMap.set(email, false);
            break; // Exit loop after accredited question found
          }
          // CHECK EXPLICIT GP OR LP
          if (question.label === 'Are you a ') {
            const answersArray = Array.isArray(question.answer)
              ? question.answer
              : [question.answer].filter(Boolean);

            if (answersArray.includes('GP')) {
              accreditedInvestorsMap.set(email, {
                accredited: true,
                investorType: 'GP',
              });
            } else if (answersArray.includes('LP')) {
              accreditedInvestorsMap.set(email, {
                accredited: true,
                investorType: 'LP',
              });
            }
          }

          if (
            question.label === 'What is your status?' &&
            question.answer == 'I am currently an LP in one or more funds'
          ) {
            accreditedInvestorsMap.set(email, {
              accredited: true,
              investorType: 'LP',
            });
          }

          if (question.label === 'Current title?' && question.answer === 'GP') {
            accreditedInvestorsMap.set(email, {
              accredited: true,
              investorType: 'GP',
            });
          }

          if (
            question.label === 'Your title?' &&
            question.answer.includes('GP')
          ) {
            accreditedInvestorsMap.set(email, {
              accredited: true,
              investorType: 'LP',
            });
          }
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
