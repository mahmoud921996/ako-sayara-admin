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
          density="comfortable"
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
          class="form-time-picker-field"
          autocomplete="off"
          @focus="isFocused = true"
          @blur="isFocused = false"
        >
          <!-- <template #prepend-inner>
            <img src="~/assets/icons/clock.svg" alt="gray-clock-icon" />
            <v-divider
              vertical
              length="30px"
              thickness="1"
              color="stoke"
              class="my-auto mx-3"
            ></v-divider>
          </template> -->
          <template #append-inner>
            <v-icon>mdi-chevron-down</v-icon>
          </template>

          <template v-for="slotName in slotsNames" #[slotName]>
            <slot :name="slotName" :[slotName]="attrs[slotName]" />
          </template>
        </v-text-field>
      </template>

      <v-time-picker
        v-model="internalTime"
        :min="minTime"
        :max="maxTime"
        format="24hr"
        color="primary"
        header-color="#fff"
        bg-color="#fff"
        :title="$t('select_time')"
        :locale="currentLocale"
        @update:model-value="handleTimeSelection"
      >
        <template #header>
          <div class="v-picker-title">
            <div
              v-if="internalTime"
              class="d-flex align-center justify-space-between"
            >
              <span
                class="text-field__label font-weight-bold font-size-18 text-title"
                >{{ titleDisplay }}</span
              >
              <img src="~/assets/icons/pencil-icon.svg" alt="edit icon" />
            </div>
            <div v-else>
              <span class="v-time-picker__title">{{ $t("select_time") }}</span>
            </div>
          </div>
        </template>
      </v-time-picker>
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
  minTime: {
    type: String,
    default: null,
  },
  maxTime: {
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
const internalTime = ref(null);
const isFocused = ref(false);

/**************************** COMPUTED **************************** */

const generatedLabel = computed(() => props.name?.replace(/_/g, " "));
const isValid = computed(() => field.meta.valid);
const { locale } = useI18n();
const currentLocale = computed(() => locale.value);

const formattedFieldValue = computed(() => {
  if (field.value.value && isValidTimeString(field.value.value)) {
    // Parse HH:mm to Date for formatting
    const [hours, minutes] = field.value.value.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return new Intl.DateTimeFormat(currentLocale.value, {
      hour: "numeric",
      minute: "2-digit",
      hour12: false, // 24hr format; set to true for 12hr with 'a'
    }).format(date);
  }
  return "";
});

// Format title display with selected time
const titleDisplay = computed(() => {
  if (internalTime) {
    const [hours, minutes] = internalTime.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return new Intl.DateTimeFormat(currentLocale.value, {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    }).format(date);
  }
  // Default to current time if nothing is selected
  const now = new Date();
  return new Intl.DateTimeFormat(currentLocale.value, {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  }).format(now);
});

/**************************** WATCHERS **************************** */

watch(
  modelValue,
  (newValue) => {
    if (newValue && isValidTimeString(newValue)) {
      try {
        internalTime.value = newValue; // v-time-picker expects "HH:mm"
        field.setValue(newValue);
      } catch (e) {
        console.error("Error setting internal time from modelValue:", e);
        internalTime.value = null;
        field.setValue(null);
      }
    } else {
      internalTime.value = null;
      field.setValue(null);
    }
  },
  { immediate: true }
);

/**************************** METHODS **************************** */

const handleTimeSelection = (selectedTime) => {
  if (selectedTime) {
    const formattedTime = formatTimeForModel(selectedTime);
    modelValue.value = formattedTime;
    field.setValue(formattedTime);
    menu.value = false;
  }
};

const formatTimeForModel = (time) => {
  // Ensure "HH:mm" format (already handled by v-time-picker with format="24hr")
  return time;
};

const isValidTimeString = (timeString) => {
  if (!timeString) return false;
  const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!regex.test(timeString)) return false;

  const [hours, minutes] = timeString.split(":").map(Number);
  return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
};
</script>

<style lang="scss">
.v-time-picker {
  border-radius: 28px !important;
}
.form-time-picker-field {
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

        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        input[type="number"] {
          -moz-appearance: textfield;
          appearance: textfield;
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
.v-time-picker__title {
  color: var(--v-theme-body) !important;
  font-weight: 500 !important;
}
</style>