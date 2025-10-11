<template>
  <div>
    <v-date-input
      v-model="field.value.value"
      v-bind="attrs"
      :name="name"
      :variant="variant"
      :bg-color="bgColor"
      color="primary"
      :header="headerTitle"
      :flat="flat"
      :label="label || generatedLabel"
      :counter="counter"
      :error-messages="field.errorMessage.value"
      :hide-details="field.errorMessage.value ? false : true"
      :class="{
        'is-valid': isValid && field.value.value,
        'is-invalid': field.errorMessage.value,
      }"
      class="form-date-picker-field"
      autocomplete="off"
      prepend-icon=""
      :model-value="modelValue"
      :disabled="disabled"
      :min="minDate"
      :max="maxDate"
      @update:model-value="handleDateChange"
    >
      <template #prepend-inner>
        <img src="~/assets/icons/user.svg" alt="gray-calendar-icon" />
        <v-divider
          vertical
          length="30px"
          thickness="1"
          color="stoke"
          class="my-auto mx-3"
        ></v-divider>
      </template>

      <template #label="{ label }">
        <span class="text-field__label">{{ label }}</span>
        <span
          v-if="required"
          class="text-red font-weight-bold text-body-1 mt-1 ms-1"
          >*</span
        >
      </template>

      <!--
        We want to use the Vuetify slots from our custom component
        The below dynamic template and slot sends these slots to the Vuetify.
        Supported slots: https://vuetifyjs.com/en/components/text-fields/#slots
      -->
      <template v-for="slotName in slotsNames" #[slotName]>
        <slot :name="slotName" :[slotName]="attrs[slotName]" />
      </template>
    </v-date-input>
  </div>
</template>

<script setup>
/**************************** IMPORTS **************************** */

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
    default: "outlined",
  },
  bgColor: {
    type: String,
    default: "surface-high",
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
  // validateOnBlur: false,
  // validateOnChange: false,
  // validateOnInput: false,
  // validateOnModelUpdate: false,
  // validateOnMount: false,
  validateOnValueUpdate: false,
  // validateOnTouched: false,
  // validateOnDirty: false,
  // validateOnSubmit: true
});

/**************************** COMPUTED **************************** */

// Generate a label from a given name
const generatedLabel = computed(() => props.name?.replace(/_/g, " "));

const isValid = computed(() => field.meta.valid);

// Dynamic header title: "Select date" or formatted current selected date
const headerTitle = computed(() => {
  if (modelValue.value) {
    // Format the selected date (assumes modelValue is a date string like 'YYYY-MM-DD')
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(modelValue.value));
  }
  return 'Select date';
});

/**************************** METHODS **************************** */

const handleDateChange = (date) => {
  modelValue.value = date;
};
</script>

<style lang="scss">
.form-date-picker-field {
  .v-field__input {
    // @media (max-height: 700px) {
    //   --v-input-control-height: 50px !important;
    // }
  }

  &.v-text-field {
    // &.v-theme--light {
    //   .v-input__control {
    //     border: 1px solid rgba(var(--v-theme-stoke), 0.16);

    //     &:hover {
    //       border: 1px solid var(--Neutrals-Hint, rgba(31, 31, 30, 0.37));
    //     }

    //   }
    // }

    // &.v-theme--dark {
    //   .v-input__control {
    //     border: 1px solid rgba(var(--v-theme-stoke), 0.10);
    //   }
    // }

    .v-input__control {
      border-radius: 16px;
      // transition: border 0.3s ease-in-out;

      // border: 1px solid rgba(var(--v-theme-stroke), 0.16);

      // &:hover {
      //   border: 1px solid var(--Neutrals-Hint, rgba(31, 31, 30, 0.37));
      // }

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
        }

        .text-field__label {
          font-size: 12px;
          color: rgba(var(--v-theme-body), 0.6);
          font-weight: 500;
        }

        &.v-field--active {
          .text-field__label {
            padding: 0 4px;
            border-radius: 16px;
            background-color: rgba(var(--v-theme-surface-high), 1);
            font-size: 12px;
            color: rgba(var(--v-theme-tertiary), 1);
            font-weight: 400;
          }
        }
      }
    }

    // &.is-valid {
    //   .v-input__control {
    //     border-color: rgba(var(--v-theme-primary-active)) !important;
    //   }
    // }

    &.is-invalid {
      .v-input__control {
        border-color: rgba(var(--v-theme-red-500)) !important;

        .text-field__label {
          color: rgba(var(--v-theme-red-500));
        }
      }
    }
  }
}
</style>