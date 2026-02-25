import fs from 'fs';
import { type } from 'os';
import path from 'path';
// PROCESSOR FUNCTIONS
import { stringToNumber } from './utils/string-to-number.js';
import { urlExtractor } from './utils/url-extractor.js';
import { arrayFormatter } from './utils/array-formatter.js';
import { stringToBoolean } from './utils/string-to-boolean.js';

// MOCK DATA
// const splitArrMockData = 'Board of Directors, Board Governance, ESG and DI';

// arrayFormatter('topic', splitArrMockData);

// TODO: PSEUDO
//// 1. Import the json
//// 2. Break into files
//// 3. Iterate through each file
//// 4. Iterate through each entry of each file
//// 5. Iterate through each field of each entry
//// 6. Create a map of all the edit types
// ~. Create a switch statement to route the current field to the correct processing function
// ~. Write and test the proessor functions
// ~. Get a list of all possibile individual answers for each field - (arrays, booleans)

const fieldMap = {
  arrayFormatter: [
    // POSTS
    'topic', // + listings ✅
    'type', // + listings
    'intended_for', // + listings
    'gives_gets_intros', // Exists in listings but all "None"

    // LISTINGS
    // Check the following with Sarah:
    // "space": "https://example.com/p/examlpe/-/s/example/ : Board Seat Exchange",
    // "owner": "https://example.com/p/example/dir/p/example/ : Archetype",

    // MEMBER ONBOARDING
    'user_groups', // + members, providers
    'profile_types', // + members, providers
    'gender_identity', // + members
    'do_you_have_any_previous_or_current_board_experience',
    'years_of_board_experience',
    'what_kinds_of_board_roles_would_you_consider',
    'time_availability_of_mentor', // + members
    'communication_meeting_preference', // + members
    'looking_for_professional_services_what_types_interest_you',
    'select_all_that_apply',
    'what_core_board_skills_do_you_offer',
    'industry_expertise', // + providers, members
    'general_sector_s_invested_in', // + members
    'specific_sector_s_invested_in', // + members
    'investor_type', // + members
    'types_of_products_services_invested_in', // + members, providers

    // MEMBERS
    'purchases', // + providers
    'introduced_or_sent_invite_to', // + providers
    'sg_recommendations', // + providers - special case, has more characters than email
    'job_function_s', // + providers
    'seniority_level',
    'company_type_and_size',
    'ethnic_identity',
    'nationality',
    'language_fluencies',
    'degrees_attained',
    'profile_type_s',
    'business_model_s_invested_in', // + providers
    'area_s_of_law_practiced',
    'board_experience_current_past', // members
    'core_board_skills', // members - if none, should just be an empty array
    'qualities',
    'community_connections',
    'formal_training_certification_or_development_programs',
    'international_experience_diverse_perspectives',
    'my_diversity_markers',
    'the_fourth_effect_badge_s',
    'corporate_secretary_experience',
    'biotech_experience',
    'life_science_experience',
    'stemm_field_experience',
    'tfe_fellowship_participant_badge',
    'service_categories',
    'board_opportunities_such_as',
    'compensation_services_expectations',
    'travel', // special case
    'company_type_size',
    'development_stage_growth_stage', // + providers
    'founding_team_diversity_markers',
    'monthly_recurring_revenue_preferred_usd',
    'investment_vehicles_used', // + providers
    'expert_services',
    'platform_goals',
    'company_industry',

    // PROVIDERS - COMPANIES
    'profile_types',
    'primary_business_model',
    'current_boards',
    'current_board_committees',
    'current_advisors_directors_observers_names_titles', // SPECIAL CASE - CHECK IN SCALEGROWTH
    'primary_product_service_offered',
    'patents_or_other_ip_protection',
    'prospective_company_goals',
    'un_sustainable_development_goals',
    'general_sector_s',
    'specific_sector_s',
    'accelerator_incubator_programs',
    'company_badge_s',
    'business_funding_to_date',
    'service_category_ies',
    'board_opportunity_type',
    'board_skills_sought', // SPECIAL ASE - CORE BOARD SKILLS SOUGHT
    'board_experience_preferred',
    'years_board_experience',
    'diversity_markers',
    'type_s_of_investor_s_i_want_to_connect_with',
    'target_stemm_field_experience',
    'target_biotech_experience',
    'target_life_science_experience',
    'target_candidate_industry_expertise', // check for comma conflicts

    // USER ACCOUNTS
    'member_user_groups',
    'company_user_groups',
    'member_profile_types',
    'company_profile_types',
  ],
  urlReformatter: [
    // LISTINGS
    'external_link',
    'file', // SSPECIAL CASE - just pull url from href

    // MEMBER ONBOARDING
    'linkedin', // + members - pull href

    // MEMBERS
    'board_resume', // pull href
    'website', // + providers = pull href
    'board_bio_upload', // + providers
    'resume',
    'contact_twitter',
    'contact_clubhouse',
    'contact_facebook',
    'contact_instagram',
    'contact_tiktok',

    // PROVIDERS - COMPANIES
    'company_linkedin',
    'promotional_materials',
  ],
  stringToNumber: [
    // POSTS
    'pin_order', // + listings
    'views', // + listings
    'unique_visitors', // + listings
    'conversion', // + listings
  ],
  stringToBoolean: [
    // POSTS
    'pinned', // + listings

    // MEMBERS
    'activated', // + providers, user accounts
    'invite_sent', // + providers

    // USER ACCOUNTS
    'email_verified',
    'signed_up_as_member',
    'started_member_onboarding',
    'completed_member_onboarding',
    'signed_up_as_company',
    'started_company_onboarding',
    'completed_company_onboarding',
    'saved_notification_settings',
    'is_former_member',
    'is_former_company',
    'admin',
    'moderator',
  ],
};

// GET JSON FILES
const inputDir = path.join(process.cwd(), 'combined-data'); // Dir for JSON files
const jsonFileNames = fs
  .readdirSync(inputDir)
  .filter((file) => file.endsWith('.json')); // get json file names

// MAIN LOOP - File Data Acquisition
for (const fileName of jsonFileNames) {
  console.log(`Processing file: ${fileName}`);

  // Get data for each file
  const filePath = path.join(inputDir, fileName);
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const jsonData = JSON.parse(fileContent);

  console.log(`Found ${jsonData.length} records in ${fileName}`);

  // FILE ENTRY LOOP
  for (const entry of jsonData) {
    // ENTRY FIELD PROCESSOR LOOP
    for (const [key, field] of Object.entries(entry)) {
      // TODO: Field Processor Logic
      // ~. Switch Statement w/ conditions for each object in fieldMap
      // ~. Compile all possible individual answers for all individual fields to scan for inconsistencies
      // ~. Test each processor with each field,
      // ~. Write to file for final check
    }
    // End of File Entry Loop
  }
  // End of File Acquisition Loop
}
