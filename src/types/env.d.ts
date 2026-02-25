namespace NodeJS {
  interface ProcessEnv {
    // Navout API
    NAVOUT_API_TOKEN: string;
    NAVOUT_API_URL: string;

    // Fourth Effect API (Clojure)
    BACKEND_URL: string;
    BACKEND_PASS: string;
    BACKEND_EMAIL: string;

    // Scalegrowth App
    SG_URL: string;
    SG_ID: string;
    SG_SECRET: string;

    // OpenAI
    OPENAI_KEY: string;

    // Node environment
    NODE_ENV: 'development' | 'production' | 'test';
  }
}
