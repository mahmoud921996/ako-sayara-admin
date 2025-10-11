import { emailOrPhoneSchema } from '../schema/email-or-phone.schema.js';

export const signUpStep1Validation = () => {
  return emailOrPhoneSchema();
}
