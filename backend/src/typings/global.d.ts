declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: string;
      DATABASE_URL: string;
      FRONTEND_URL: string;
    }
  }
}

export {};
