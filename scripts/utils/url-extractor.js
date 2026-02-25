// URL EXTRACTOR

export const urlExtractor = (label, string) => {
  if (!string || typeof string !== 'string') {
    console.error(`Data '${label}' for URL Extractor is not an string`, string);
    return null;
  }

  const hrefMatch = string.match(/href="([^"]+)"/);
  return hrefMatch ? hrefMatch[1] : null;
};
