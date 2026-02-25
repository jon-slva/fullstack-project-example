// Shared types for onboarding flow

export type OnboardingStep =
  | 'get-started'
  | 'auth'
  | 'survey'
  | 'roles'
  | 'confirm'
  | 'thankyou';

export type Role = {
  id: string;
  name: string;
  opportunity_description: string;
  reasoning: string;
  duration: unknown;
  metadata: unknown;
  explanation: unknown;
  smart_field_13: unknown;
  smart_field_14: unknown;
  smart_field_17: unknown;
  long_text_field_1: unknown;
  time_commitment: unknown;
};

export type RecommendedRoles = {
  total_found: number;
  recommendations: Role[];
  query_id: null | number;
  user_context: Record<string, unknown>;
};

export type ListingDraft = {
  id?: string; // Generated on frontend if not present
  title: string;
  description: string;
  advisor_category: string;
  post: string;
  metadata: {
    category: string;
    score: number;
  };
  explanation: {
    reason: string;
    score: number;
    factors: {
      base_score: number;
    };
  };
};

export type ListingDraftsResponse = {
  postings: ListingDraft[];
  metadata: {
    recommender: string;
    version: string;
    task_type: string;
    requested_categories: string[];
    user_context: {
      company_name: string;
      stage: string;
      industry: string;
    };
    tenant_name: string;
  };
};
