import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';

// Function to convert string to snake_case
const toSnakeCase = (str) => {
  return str
    .toLowerCase()
    .replace(/\s+/g, '_') // spaces to underscores
    .replace(/[^\w]/g, '_') // non-word chars to underscores
    .replace(/_+/g, '_') // multiple underscores to single
    .replace(/^_|_$/g, ''); // remove leading/trailing underscores
};

// Function to clean text of unusual line terminators
const cleanText = (text) => {
  if (typeof text !== 'string') return text;
  return text
    .replace(/\u2028/g, '') // Remove Line Separator
    .replace(/\u2029/g, '') // Remove Paragraph Separator
    .replace(/\r\n/g, '\n') // Normalize line endings
    .replace(/\r/g, '\n'); // Normalize line endings
};

// Function to group CSV files by their base name
const groupCSVFiles = (csvDir) => {
  const files = fs.readdirSync(csvDir).filter((file) => file.endsWith('.csv'));
  const groups = {};

  files.forEach((file) => {
    // Extract base name by removing numbered suffixes like " (1)", " (2)", etc.
    let baseName = file.replace(/\.csv$/, ''); // Remove .csv extension
    baseName = baseName.replace(/\s*\(\d+\)$/, ''); // Remove " (number)" pattern

    if (!groups[baseName]) {
      groups[baseName] = [];
    }
    groups[baseName].push(file);
  });

  return groups;
};

// Function to parse a single CSV file and return data as array of objects
const parseCSVFile = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => {
        // Transform keys to snake_case and clean text values
        const transformedData = {};
        for (const [key, value] of Object.entries(data)) {
          transformedData[toSnakeCase(key)] = cleanText(value);
        }
        results.push(transformedData);
      })
      .on('end', () => resolve(results))
      .on('error', reject);
  });
};

// Function to combine multiple CSV files into a single dataset
const combineCSVFiles = async (csvFiles, csvDir) => {
  const combinedData = [];

  for (const file of csvFiles) {
    const filePath = path.join(csvDir, file);
    try {
      const data = await parseCSVFile(filePath);
      combinedData.push(...data);
      console.log(`Processed ${file}: ${data.length} rows`);
    } catch (error) {
      console.error(`Error processing ${file}:`, error.message);
    }
  }

  return combinedData;
};

// Main function to combine all CSV groups into JSON files
const combineCSVs = async () => {
  // process.cwd finds the path in the full system path to the project dir, and combines it with the path in the project so this script works from anywhere, even in a different file
  const csvDir = path.join(process.cwd(), 'csvs');
  const outputDir = path.join(process.cwd(), 'combined-data');

  // Create output directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Group CSV files by base name
  const groups = groupCSVFiles(csvDir);

  // Log the names of the files found.
  console.log('Found CSV groups:', Object.keys(groups));

  // Process each group
  for (const [groupName, files] of Object.entries(groups)) {
    console.log(`\nProcessing group: ${groupName}`);
    console.log(`Files in group: ${files.length}`);

    try {
      // Combine all CSV files in this group
      const combinedData = await combineCSVFiles(files, csvDir);

      // Create output filename (convert to lowercase, remove parentheses, and replace spaces with hyphens)
      const outputFileName = `${groupName.toLowerCase().replace(/[()]/g, '').replace(/\s+/g, '-')}.json`;
      const outputPath = path.join(outputDir, outputFileName);

      // Write combined data to JSON file
      fs.writeFileSync(outputPath, JSON.stringify(combinedData, null, 2));

      console.log(
        `✅ Created ${outputFileName} with ${combinedData.length} total rows`
      );
    } catch (error) {
      console.error(`❌ Error processing group ${groupName}:`, error.message);
    }
  }

  console.log(
    '\n🎉 CSV combination complete! Check the combined-data folder for results.'
  );
};

// Execute the function
combineCSVs().catch(console.error);
