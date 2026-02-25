// STRING TO NUMBER

export const stringToNumber = (label, string) => {
  if (!string || string.trim() === '') {
    console.warn(`There is no number to convert in ${label}: ${string}`);
    return null;
  }

  const num = Number(string.trim());

  if (isNaN(num)) {
    console.warn(`Could not convert "${string}" to number for field ${label}`);
    return null;
  }

  return num;
};
