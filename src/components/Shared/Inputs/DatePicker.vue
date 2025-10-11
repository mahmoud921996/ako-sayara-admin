<template>
  <div>
    <v-menu
      v-model="menu"
      :close-on-content-click="false"
      transition="scale-transition"
      offset-y
    >
      <template #activator="{ props: activatorProps }">
        <v-text-field
          v-model="formattedFieldValue"
          v-bind="{ ...attrs, ...activatorProps }"
          :name="name"
          :variant="variant"
          :bg-color="bgColor"
          color="primary"
          :flat="flat"
          :label="label || generatedLabel"
          :counter="counter"
          :error-messages="field.errorMessage.value"
          :hide-details="field.errorMessage.value ? false : true"
          prepend-icon=""
          :disabled="disabled"
          readonly
          :placeholder="placeholder"
          :class="{
            'is-focused': isFocused,
            'is-valid': isValid && field.value.value,
            'is-invalid': field.errorMessage.value,
          }"
          class="form-date-picker-field"
          autocomplete="off"
          @focus="isFocused = true"
          @blur="isFocused = false"
        >
          <template #prepend-inner>
            <img src="~/assets/icons/calender.svg" alt="gray-calendar-icon" />
            <v-divider
              vertical
              length="30px"
              thickness="1"
              color="stoke"
              class="my-auto mx-3"
            ></v-divider>
          </template>

          <template v-for="slotName in slotsNames" #[slotName]>
            <slot :name="slotName" :[slotName]="attrs[slotName]" />
          </template>
        </v-text-field>
      </template>

      <v-date-picker
        v-model="internalDate"
        :min="minDate"
        :max="maxDate"
        :title="$t('select_date')"
        color="primary"
        header-color="#fff"
        bg-color="#fff"
        :locale="currentLocale"
        @update:model-value="handleDateSelection"
      >
        <template #header>
          <div class="v-picker-title">
            <div
              v-if="internalDate"
              class="d-flex align-center justify-space-between"
            >
              <span
                class="text-field__label font-weight-bold font-size-18 text-title"
                >{{ titleDisplay }}</span
              >
              <img src="~/assets/icons/pencil-icon.svg" alt="edit icon" />
            </div>
            <div v-else>
              <span class="v-date-picker__title">{{ $t("select_date") }}</span>
            </div>
          </div>
        </template>
      </v-date-picker>
    </v-menu>
  </div>
</template>

<script setup>
import { ref, computed, watch, useAttrs, useSlots } from "vue";
import { useField } from "vee-validate";
import { useI18n } from "vue-i18n";

/**************************** PROPS **************************** */
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: "text",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  variant: {
    type: String,
    default: "solo",
  },
  bgColor: {
    type: String,
    default: "transparent",
  },
  flat: {
    type: Boolean,
    default: true,
  },
  counter: {
    type: Number,
    required: false,
  },
  required: {
    type: Boolean,
    required: false,
  },
  minDate: {
    type: String,
    default: null,
  },
  maxDate: {
    type: String,
    default: null,
  },
});

/**************************** DATA **************************** */
const modelValue = defineModel("modelValue");

const attrs = useAttrs();
const slots = useSlots();
const slotsNames = Object.keys(slots).filter((slot) => slot !== "label");

const field = useField(props.name, undefined, {
  initialValue: modelValue.value,
  validateOnValueUpdate: false,
});

const menu = ref(false);
const internalDate = ref(null);
const isFocused = ref(false);

/**************************** COMPUTED **************************** */

const generatedLabel = computed(() => props.name?.replace(/_/g, " "));
const isValid = computed(() => field.meta.valid);
const { formatDate } = useDateFns();
const { locale, t } = useI18n();
const currentLocale = computed(() => locale.value);

const formattedFieldValue = computed(() => {
  if (field.value.value && isValidDateString(field.value.value)) {
    // Pass the YYYY-MM-DD string directly to formatDate and specify the pattern
    return formatDate(field.value.value, "dd/MM/yyyy"); // <-- This is the only line that changed here
  }
  return "";
});

// Format title display with selected date
const titleDisplay = computed(() => {
  if (internalDate.value) {
    return new Intl.DateTimeFormat(currentLocale.value, {
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(internalDate.value);
  }
  // Default to today's date if nothing is selected, formatted locally
  const today = new Date();
  return new Intl.DateTimeFormat(currentLocale.value, {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(today);
});

/**************************** WATCHERS **************************** */

watch(
  modelValue,
  (newValue) => {
    if (newValue && isValidDateString(newValue)) {
      try {
        const [year, month, day] = newValue.split("-").map(Number);
        internalDate.value = new Date(year, month - 1, day);
        field.setValue(newValue);
      } catch (e) {
        console.error("Error setting internal date from modelValue:", e);
        internalDate.value = null;
        field.setValue(null);
      }
    } else {
      internalDate.value = null;
      field.setValue(null);
    }
  },
  { immediate: true }
);

/**************************** METHODS **************************** */

const handleDateSelection = (selectedDate) => {
  if (selectedDate) {
    const formattedDate = formatDateForModel(selectedDate);
    modelValue.value = formattedDate;
    field.setValue(formattedDate);
    menu.value = false;
  }
};

const formatDateForModel = (date) => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const isValidDateString = (dateString) => {
  if (!dateString) return false;
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;

  // Use the specific YYYY, MM-1, DD constructor for consistent local date creation
  const parts = dateString.split("-").map(Number);
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];

  const date = new Date(year, month - 1, day);

  // Check if the parts match the date object's local parts
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};
</script>

<style lang="scss">
.v-date-picker {
  border-radius: 28px !important;
}
.form-date-picker-field {
  &.v-text-field {
    &.v-theme--light {
      .v-input__control {
        border: 1px solid rgba(var(--v-theme-stroke), 0.16) !important;

        &:hover {
          border: 1px solid var(--Neutrals-Hint, rgba(31, 31, 30, 0.37));
        }
      }
    }

    &.v-theme--dark {
      .v-input__control {
        border: 1px solid rgba(var(--v-theme-stroke), 0.1);
      }
    }

    .v-input__control {
      border-radius: 16px;
      transition: border 0.3s ease-in-out;

      &:hover {
        border: 1px solid var(--Neutrals-Hint, rgba(31, 31, 30, 0.37));
      }

      .v-field {
        padding-inline: 16px;

        // 👇 Spinner-removal styles scoped to this field
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        input[type="number"] {
          -moz-appearance: textfield; // Firefox
          appearance: textfield; // Standard
        }

        .text-field__label {
          font-size: 12px;
          color: rgba(var(--v-theme-body), 0.6);
          font-weight: 500;
        }

        &.v-field--active {
          .text-field__label,
          .text-field__sub-label {
            font-size: 10px;
            color: rgba(var(--v-theme-hint), 0.37);
            font-weight: 400;
          }
        }
      }
    }

    // Only show primary border when focused
    &.is-focused {
      .v-input__control {
        border-color: rgba(var(--v-theme-brand)) !important;
        transform: scale(1.01);
      }

      .v-field__input,
      .text-field__label {
        transition: color 0.25s ease;
        // color: rgba(var(--v-theme-brand));
      }
    }

    &.is-invalid {
      .v-input__control {
        border-color: rgba(var(--v-theme-red-500)) !important;

        .text-field__label {
          color: rgba(var(--v-theme-red-500));
        }
      }
    }

    .v-input__details {
      .v-messages {
        .v-messages__message {
          font-size: 12px;
          font-weight: 500;
          color: rgba(var(--v-theme-red-500), 1);
        }
      }
    }
  }
}
.v-date-picker__title {
  color: var(--v-theme-body) !important;
  font-weight: 500 !important;
}
</style>