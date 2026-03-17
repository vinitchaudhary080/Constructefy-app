export type AppEnv = 'development' | 'staging' | 'production';

export type AppConfigExtra = {
  appName: string;
  appEnv: AppEnv;
  apiBaseUrl: string;
  useMockAuth: boolean;
  requestTimeout: number;
};
