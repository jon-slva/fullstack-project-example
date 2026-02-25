export const processScalegrowthUsers = (users) => {
  console.log('Processing Scalegrowth Users');

  const accreditedInvestorsMap = new Map();

  // TODO
  // Find Accredited Investors via explicit answers
  // Find high probability of accredation: LP✅, GP✅, & Angel✅ investor confirmation
  // NEW: Wait for Scalegrowth Data issue fix

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const investorType = user[':smart_field_3-real-value'];
    const userGroups = [
      user[':smart_field_profile_types-real-value'],
      user['tfe-user-group-label-1'],
      user['tfe-user-group-label-2'],
      user['tfe-user-group-label-3'],
    ];
    const email = user.email;

    // TODO: CHECK HAND-WRITTEN RESPONSES
    // FROM SARAH: Dream backer user group are accredited investor who cliked on the investing tab in memberships (purchase/opt-in in the Investing)
    // const handWrittenResponse = user[':smart_field_h'];
    // if (handWrittenResponse) {
    //   // Process hand-written accreditation claims
    // }

    // CHECK INVESTOR TYPE (members)
    const investorTypes = Array.isArray(investorType)
      ? investorType
      : [investorType];
    if (
      investorTypes.some((type) =>
        ['Angel', 'LP/Potential LP', 'VC Fund', 'Syndicate Lead'].includes(type)
      )
    ) {
      // THIS DATA IS DYNAMIC - UNLIKE LUMA AND CALENDLY - may need to track false at some point in the future.
      accreditedInvestorsMap.set(email, true);
    }

    // CHECK USER GROUP (members & businesses)
    // if :smart_field_profile_types-real-value is null and tfe-user-group-label-1 is Former (soon to be changed to null) that user account is canceleld.
    // if :smart_field_profile_types-real-value is not null, and there is "General Partner" in any of the userGroup values, that is a GP who is probably accredited.
    // This only evaluates a second criteria - a cancelled sub could still be an accredited investor so we do not modify it based on cancellation.

    // EX: This user is a Freemium user with a current account
    // ':smart_field_profile_types-real-value': [ 'Freemium' ],
    // 'tfe-user-group-label-1': 'Freemium'
    // 'tfe-user-group-label-2': 'Former'
    // 'tfe-user-group-label-3': 'Former'

    if (userGroups[0] !== null) {
      if (userGroups.includes('General Partner')) {
        accreditedInvestorsMap.set(email, true);
      }
    }

    // TODO: Process Company State:
    // Bootstrapping
    // Pre-seed
    // Seed
    // Series A+
  }

  console.log('Scalegrowth User Processing Finished');
  return accreditedInvestorsMap;
};
