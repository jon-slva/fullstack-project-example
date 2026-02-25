// STRING TO BOOLEAN

export const stringToBoolean = (label, string) => {
  if (typeof string !== 'string') {
    console.warn(`Data for field '${label}' is not a string:`, string);
    return null;
  }

  const cleaned = string.toLowerCase().trim();

  if (cleaned === 'true') {
    return true;
  } else if (cleaned === 'false') {
    return false;
  } else {
    console.warn(
      `Could not convert "${string}" to boolean for field ${label}. Expected "true" or "false"`
    );
    return null;
  }
};
