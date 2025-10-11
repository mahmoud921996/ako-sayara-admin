import { useI18n } from 'vue-i18n';
import * as yup from 'yup';

export const emailOrPhoneSchema = () => {
  const { t } = useI18n();

  return yup.object().shape({
    email_or_phone: yup
      .string()
      .required(t('validation.required', { field: t('email_or_phone') }))
      .test(
        'email-or-phone',
        t('validation.email_or_phone', { field: t('email_or_phone') }),
        function (value) {

          if (!value) return false;

          // Check if input contains only numbers (phone number)
          if (/^\d+$/.test(value)) {

            // Add leading 0 if it's not already there
            if (!value.startsWith('0')) {
              value = '0' + value;
            }

            // First check if it starts with valid prefix
            if (!value.startsWith('077') && !value.startsWith('078') && !value.startsWith('079')) {
              return this.createError({
                message: t('validation.phone_number_must_start_with_077_078_or_079')
              });
            }

            // If it has valid prefix, then check length
            if (value.length > 11) {
              return this.createError({
                message: t('validation.phone_number_must_be_at_most_11_digits')
              });
            }

            // Check if it's exactly 11 digits
            if (value.length !== 11) {
              return this.createError({
                message: t('validation.phone_number_must_be_exactly_11_digits')
              });
            }

            return true;
          }

          // If not only numbers, treat as email
          const strictEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;
          const hasConsecutiveDots = (email) => /\.\./.test(email);
          const isValidEmail = strictEmailRegex.test(value) && !hasConsecutiveDots(value);

          if (isValidEmail) return true;

          return this.createError({
            message: t('validation.email', { field: t('email') })
          });
        }
      ),
  });
}