// STRING TO ARRAY

export const arrayFormatter = (label, string) => {
  const splitArr = string
    .split(',')
    .map((item) => {
      let trimmed = item.trim();

      // if (trimmed.includes('&amp;')) {
      //   trimmed = trimmed.replace('&amp;', '&');
      // }
      // if (trimmed.includes('Start-up')) {
      //   trimmed = trimmed.replace('-', '');
      // }
      // if (trimmed.includes('ESG and DI')) {
      //   trimmed = trimmed.replace('I', '&I');
      // }

      return trimmed;
    })
    .filter((item) => item !== '');

  console.log(`"${label}" Processor Output: `, splitArr);
};
