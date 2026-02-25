// Translator functions
import { smartFieldMap } from './scalegrowthProviderProfileFieldMaps';

const fieldMap = {
  ...smartFieldMap,
};

export const translate = (payload: Record<string, string[]>) => {
  // PSEUDO
  // create map of imported values
  // create a collector of translated values
  // Iterate through payload
  // if the keyof the current payload[i] is in the map,
  // loop through map[payload[i]]'s values (this will be j)
  // if

  const translated = {};
  const errors = {
    fieldErrors: [],
    entryErrors: {},
  };

  for (const key in payload) {
    if (fieldMap[key]) {
      console.log('Key found', key);

      for (const entry of payload[key]) {
        if (!fieldMap[key][entry]) {
          if (!errors.entryErrors[key]) errors.entryErrors[key] = [];
          errors.entryErrors[key].push(entry);
          continue;
        }

        if (!translated[key]) {
          translated[key] = [];
          console.log('translated key created: ', translated[key]);
        }

        console.log('Entry found: ', entry);
        translated[key].push(fieldMap[key][entry]);
      }
    } else {
      errors.fieldErrors.push(key);
    }
  }

  const result: { translated?: Record<string, string[]>; errors?: object } = {};
  if (Object.keys(translated).length) result.translated = translated;
  if (errors.fieldErrors.length || Object.keys(errors.entryErrors).length)
    result.errors = errors;

  return result;
};
