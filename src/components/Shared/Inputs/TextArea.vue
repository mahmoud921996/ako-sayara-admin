<template>
  <v-textarea
    v-model="componentValue"
    :error-messages="errorsField"
    :placeholder="placeholder || localizedLabel"
    :variant="variant"
    :density="density"
    :rows="rows"
    :auto-grow="autoGrow"
    :disabled="disabled"
    :clearable="clearable"
    v-bind="$attrs"
    class="custom-textarea"
    no-resize
    color="rgba(31, 31, 30, 0.12)"
  ></v-textarea>
</template>

<script setup>
import { useFormField } from "@/composables/useFormField";

const props = defineProps({
  modelValue: {
    type: String,
    default: undefined,
  },
  name: {
    type: String,
    default: "",
  },
  rules: {
    type: [String, Object],
    default: "",
  },
  // Common v-textarea props
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: "",
  },
  variant: {
    type: String,
    default: "outlined",
  },
  density: {
    type: String,
    default: "comfortable",
  },
  rows: {
    type: [String, Number],
    default: 3,
  },
  autoGrow: {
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
});

const emit = defineEmits(["update:modelValue"]);
const { componentValue, errorsField, localizedLabel } = useFormField(
  props,
  emit
);
</script>
<style scoped>
.custom-textarea :deep(.v-field) {
  border: 1px solid rgba(var(--v-theme-stroke), 0.12);
  border-radius: 16px;
}

.custom-textarea :deep(.v-field--focused) {
  border: 1px solid rgba(var(--v-theme-primary), 1) !important;
}
/* i want to style placeholder  */

.custom-textarea :deep(.v-field__outline) {
  display: none !important;
}
</style>