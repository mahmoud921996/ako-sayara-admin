<template>
  <v-select
    v-model="componentValue"
    :items="displayItems"
    :loading="loading"
    :error-messages="errorsField"
    :item-title="itemTitle"
    :item-value="itemValue"
    :placeholder="placeholder"
    :prepend-inner-icon="prependInnerIcon"
    :variant="variant"
    :flat="true"
    :density="density"
    :return-object="returnObject"
    :multiple="multiple"
    :disabled="disabled || loading"
    :clearable="clearable"
    v-bind="$attrs"
    @focus="isFocused = true"
    @blur="isFocused = false"
    color="primary"
    :class="{
      'is-focused': isFocused,
      'is-invalid': errorsField,
    }"
    :bg-color="bgColor"
    :label="label || generatedLabel"
    :menu-props="{
      contentClass: 'custom-select-menu',
      bottom: true,
      offsetY: true,
    }"
  >
    <template #prepend-inner>
      <slot name="icon" />
      <v-divider
        v-if="$slots.icon"
        vertical
        length="30px"
        thickness="1"
        color="stoke"
        class="my-auto mx-3"
      ></v-divider>
    </template>

    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps" />
    </template>

    <template #no-data>
      <v-list-item class="d-flex justify-center align-center">
        <v-list-item-title>لا يوجد بيانات</v-list-item-title>
      </v-list-item>
    </template>
  </v-select>
</template>

<script setup>
import { useApi } from "@/composables/useApi";
import { useErrorsStore } from "@/store/errors";
import { storeToRefs } from "pinia";
import { useField } from "vee-validate";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  modelValue: {
    type: [String, Number, Array, Object],
    default: undefined,
  },
  name: {
    type: String,
    default: "",
  },
  label: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: null,
  },
  url: {
    type: String,
    default: "",
  },
  params: {
    type: Object,
    default: () => ({}),
  },
  rules: {
    type: [String, Object],
    default: "",
  },
  itemTitle: { type: String, default: "name" },
  itemValue: { type: String, default: "id" },

  placeholder: {
    type: String,
    default: "",
  },
  variant: {
    type: String,
    default: "solo",
  },
  prependInnerIcon: {
    type: String,
    default: "",
  },
  density: {
    type: String,
    default: "comfortable",
  },

  returnObject: {
    type: Boolean,
    default: false,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  clearable: {
    type: Boolean,
    default: false,
  },
  bgColor: {
    type: String,
    default: "transparent",
  },
});

const emit = defineEmits(["update:modelValue"]);
const isFocused = ref(false);

const { t } = useI18n();
const storeErrors = useErrorsStore();
const { errors } = storeToRefs(storeErrors);
const { clearError } = storeErrors;
const { get, loading, error: apiError, data: apiData } = useApi();

const generatedLabel = computed(() => props.name?.replace(/_/g, " "));

const errorsField = computed(() => {
  const serverError = errors.value?.[props.name];
  return serverError || veeValidateErrorMessage.value;
});
// Now this will use the REAL useField function from vee-validate
const { value: veeValidateValue, errorMessage: veeValidateErrorMessage } =
  useField(props.name, props.rules, {
    validateOnMount: false,
    label: computed(() => t(props.label.replace("*", "").trim())),
  });

const apiItems = ref([]);

const displayItems = computed(() => {
  if (props.items !== null) {
    return props.items;
  }
  return apiItems.value;
});

const componentValue = computed({
  get() {
    return props.modelValue !== undefined
      ? props.modelValue
      : veeValidateValue.value;
  },
  set(newValue) {
    emit("update:modelValue", newValue);
    if (props.name) {
      veeValidateValue.value = newValue;
      clearError(props.name);
    }
  },
});

async function fetchData() {
  if (!props.url || props.items !== null) return;
  try {
    await get(props.url, props.params);
    apiItems.value = apiData.value || [];
  } catch (error) {
    apiItems.value = [];
  }
}

watch(() => [props.url, props.params], fetchData, {
  deep: true,
  immediate: true,
});
</script>
<style lang="scss" >
.form-select-field {
  &.v-text-field {
    &.v-theme--light {
      .v-input__control {
        border: 1px solid rgba(var(--v-theme-stroke), 0.16);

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
</style>