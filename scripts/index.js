// FUNCTION IMPORTS
import fs from 'fs';
import { fetchData } from '../src/lib/apiServer.js';
import { processLumaData } from './utils/process-luma-event-users.js';
import { processCalendlyInvitees } from './utils/process-calendly-invitees.js';
import { insertTestUser } from '../src/lib/apiServer.js';
import { upsertAccreditationData } from '../src/lib/apiServer.js';
// import { processScalegrowthUsers } from './process-scalegrowth-users.js';

// FETCH DATA - default fetch is 3 items
const lumaAPIData = await fetchData('luma-event-user', 50000);
const calendlyInvitees = await fetchData(
  'calendly-scheduled-event-invitee',
  50000
);
// TODO: Re-implement Scalegrowth processor after data fix
// const scalegrowthMembers = await fetchData('members');

// SORT DATA
const sortedLumaEventUsers = lumaAPIData.sort((a, b) => {
  return a.guest.created_at - b.guest.created_at;
});

const sortedCalendlyInvitees = calendlyInvitees.sort((a, b) => {
  return a.created_at - b.created_at;
});

// LOG DATA STATS
console.log('Total Luma Event Users:', sortedLumaEventUsers.length);

console.log(
  'Date range:',
  sortedLumaEventUsers.length > 0
    ? new Date(sortedLumaEventUsers[0].guest.created_at).toDateString()
    : 'No valid start date',
  'to',
  sortedLumaEventUsers.length > 0
    ? new Date(
        sortedLumaEventUsers[sortedLumaEventUsers.length - 1].guest.created_at
      ).toDateString()
    : 'No valid end date'
);

console.log('Total Calendly Invitees', sortedCalendlyInvitees.length);

console.log(
  'Date Range:',
  new Date(sortedCalendlyInvitees[0].created_at).toDateString(),
  'to',
  new Date(
    sortedCalendlyInvitees[sortedCalendlyInvitees.length - 1].created_at
  ).toDateString()
);

// console.log('Total Scalegrowth Members', scalegrowthMembers.length);

// PROCESSORS
const processedLumaData = processLumaData(sortedLumaEventUsers);
const processedCalendlyData = processCalendlyInvitees(sortedCalendlyInvitees);
// const processedScalegrowthData = processScalegrowthUsers(scalegrowthMembers);

// Convert Map to object and write to test ouput JSON files
const accreditedLumaObject = Object.fromEntries(processedLumaData);
fs.writeFileSync(
  'test-data/testLumaOutput.json',
  JSON.stringify(accreditedLumaObject, null, 2)
);
console.log('Accredited investors data written to testLumaOutput.json');

const accreditedCalendlyObject = Object.fromEntries(processedCalendlyData);
fs.writeFileSync(
  'test-data/testCalendlyOutput.json',
  JSON.stringify(accreditedCalendlyObject, null, 2)
);
console.log('Accredited investors data written to testCalendlyOutput.json');

// const accreditedScalegrowthObject = Object.fromEntries(
//   processedScalegrowthData
// );
// fs.writeFileSync(
//   './src/scripts/testScalegrowthOutput.json',
//   JSON.stringify(accreditedScalegrowthObject, null, 2)
// );
// console.log('Accredited investors data written to testScalegrowthOutput.json');

const dataToUpsert = {
  ...accreditedLumaObject,
  ...accreditedCalendlyObject,
};

// Send data to API
const results = await upsertAccreditationData(dataToUpsert);
console.log(
  'Processing Complete',
  `Updated: ${results.updated}`,
  `Created: ${results.created}`,
  `Errors: ${results.errors}`
);

// TEST USER INSERT
// console.log(insertTestUser());
// const testOutput = (accreditationData) => {
//   for (const [email, isAccredited] of Object.entries(accreditationData)) {
//     if (isAccredited !== true) {
//       console.log(`email is ${email} - isAccredited is ${isAccredited}`);
//     }
//   }
// };

// testOutput(accreditedLumaObject);
