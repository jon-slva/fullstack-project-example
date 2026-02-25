# Scripts Directory

This directory contains utility scripts for data processing and automation.

## CSV Processor

### Overview

The CSV Processor combines multiple related CSV files into single JSON files with standardized naming and key formatting.

### Purpose

- **Groups CSV files** by base name (removes numbered suffixes like "(1)", "(2)")
- **Combines data** from all files in each group into a single dataset
- **Standardizes keys** to snake_case format for backend compatibility
- **Outputs clean JSON files** for further processing

### Usage

```bash
# Run the CSV processor
npm run csv-processor

# Or run directly
node scripts/csv-processor.js
```

### Input Structure

The script expects CSV files in the `csvs/` directory with naming patterns like:

```
Posts.csv
Posts (1).csv
Posts (2).csv
SG Listings.csv
SG Listings (1).csv
SG Listings (2).csv
```

### Output Structure

Creates `combined-data/` directory with JSON files:

```
combined-data/
├── posts.json
├── sg-listings.json
├── sg-member-onboarding.json
├── sg-members.json
├── sg-providers-companies.json
└── user-accounts.json
```

### Key Transformations

- **Filename cleaning**: Removes parentheses and converts to kebab-case
- **Key standardization**: Converts CSV headers to snake_case
  - `"User ID"` → `"user_id"`
  - `"First Name"` → `"first_name"`
  - `"Email Address"` → `"email_address"`

### Data Flow

1. **Scan** `csvs/` directory for all `.csv` files
2. **Group** files by base name (removing numbered suffixes)
3. **Parse** each CSV file using csv-parser library
4. **Transform** keys to snake_case format
5. **Combine** all rows from files in each group
6. **Write** combined data to JSON files

### Error Handling

- **File errors**: Logs errors and continues processing other files
- **Missing directory**: Creates `combined-data/` directory if it doesn't exist
- **Graceful degradation**: Skips problematic files, processes the rest

### Dependencies

- `csv-parser`: For parsing CSV files into JavaScript objects
- `fs`: Node.js file system operations
- `path`: Cross-platform path handling

### Configuration

The script uses `process.cwd()` to work from the project root, making it portable across different execution contexts.

### Future Enhancements

Consider creating a separate transformation script for:

- Converting comma-separated values to arrays
- Type conversion (strings to numbers/dates)
- Data validation and cleaning
- Custom field transformations per file type
