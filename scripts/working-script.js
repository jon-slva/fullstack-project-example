import tfeLumaOutput from '../test-data/testLumaOutput.json' with { type: 'json' };
import tfeCalendlyOutput from '../test-data/testCalendlyOutput.json' with { type: 'json' };

const countTrues = (x, y, z) => {
  let count = 0;
  let dataToCount = {
    ...x,
    ...y,
    ...z,
  };
  for (const key in dataToCount) {
    if (dataToCount[key] === true) {
      count++;
    }
  }
  return count; // Added missing return statement
};

// console.log(
//   'The total true values are ',
//   countTrues(tfeLumaOutput, tfeCalendlyOutput, {})
// );
