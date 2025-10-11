import { ref } from "vue";
// import { useAuthStore } from "~/store/auth";

// export const usePhoneOrEmail = (setFieldValue) => {
//   const { t } = useI18n();
//   const isPhoneNumber = ref(true);
//   const inputLabel = ref(t("email_or_phone"));
//   const authStore = useAuthStore();

//   const handleInput = (event) => {
//     const value = event.target.value.trim();

//     // Reset to default if empty
//     if (!value) {
//       isPhoneNumber.value = true;
//       inputLabel.value = t("email_or_phone");
//       setFieldValue("email_or_phone", "");
//       authStore.setIsUsingPhoneNumber(true);
//       return;
//     }

//     if (/^\d+$/.test(value)) {
//       // Numbers only → phone candidate
//       if (/^(0?77|0?78|0?79)/.test(value)) {
//         isPhoneNumber.value = true;
//         inputLabel.value = t("phone_number");
//       } else {
//         isPhoneNumber.value = false;
//         inputLabel.value = t("email_or_phone");
//       }
//     } else {
//       // Not all digits → email
//       isPhoneNumber.value = false;
//       inputLabel.value = t("email");
//     }

//     setFieldValue("email_or_phone", value);
//     authStore.setIsUsingPhoneNumber(isPhoneNumber.value);
//   };

//   // Normalize on blur (strip leading 0)
//   const handleBlur = (event) => {
//     const value = event.target.value;
//     if (/^0\d{10}$/.test(value)) {
//       setFieldValue("email_or_phone", value.substring(1));
//     }
//   };

//   return { isPhoneNumber, inputLabel, handleInput, handleBlur };
// };
