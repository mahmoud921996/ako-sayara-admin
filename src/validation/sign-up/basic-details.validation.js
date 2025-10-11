import { useI18n } from 'vue-i18n';
import * as yup from 'yup';



export const signUpBasicDetailsValidation = () => {
  const { t } = useI18n();

  return yup.object().shape({
    fullName: yup.string().required(t('validation.required', { field: t('fullName') })),
    phoneNumber: yup.string().required(t('validation.required', { field: t('phoneNumber') }))
      .test('phone-number', t('validation.phone_number_must_start_with_077_078_or_079'), function (value) {

        if (!value) return false;

        // Check if input contains only numbers (phone number)
        if (/^\d+$/.test(value)) {

          // Add leading 0 if it's not already there
          if (!value.startsWith('0')) {
            value = '0' + value;
          }

          // First check if it starts with valid prefix (077, 078, 079)
          if (!value.startsWith('077') && !value.startsWith('078') && !value.startsWith('079')) {
            return this.createError({
              message: t('validation.phone_number_must_start_with_077_078_or_079')
            });
          }

          // If it has valid prefix, then check length
          if (value.length !== 11) {
            return this.createError({
              message: t('validation.phone_number_must_be_exactly_11_digits')
            });
          }

          return true;
        }

        return this.createError({ message: t('validation.phone_number_must_be_numeric') });
      })
    ,
    dateOfBirth: yup.string().required(t('validation.required', { field: t('dateOfBirth') })).nullable()

    ,
    address: yup.string().required(t('validation.required', { field: t('address') }))
  })
};