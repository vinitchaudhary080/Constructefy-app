export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
};

export type AuthSession = {
  accessToken: string;
  user: AuthUser;
};

export type LoginFormValues = {
  countryCode: string;
  phoneNumber: string;
};

export type OtpVerificationValues = LoginFormValues & {
  code: string;
};
