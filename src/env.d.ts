declare global {
  namespace NodeJS {
    interface ProcessEnv {
      BOT_A_APP_ID: string;
      BOT_A_APP_SECRET: string;
      OWNER_OPENID: string;
    }
  }
}

export {};
