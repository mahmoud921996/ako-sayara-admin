<template>
  <v-text-field
    v-model="componentValue"
    :error-messages="errorsField"
    :label="localizedLabel"
    v-bind="$attrs"
    :variant="variant"
    @keydown="handleKeyDown"
    @focus="isFocused = true"
    @blur="isFocused = false"
    :flat="flat"
    class="form-text-field"
    :class="{
      'is-focused': isFocused,
      'is-invalid': errorsField
    }"
    :bg-color="bgColor"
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
  </v-text-field>
</template>

<script setup>
import { useFormField } from '@/composables/useFormField'
import { ref, useAttrs } from 'vue'
const props = defineProps({
  // For v-model support
  modelValue: {
    type: [String, Number],
    default: undefined
  },
  // For VeeValidate support (now optional)
  name: {
    type: String,
    default: ''
  },
  rules: {
    type: [String, Object],
    default: ''
  },
  // Common v-text-field props
  label: {
    type: String,
    required: true
  },
  variant: {
    type: String,
    default: 'solo'
  },
  flat: {
    type: Boolean,
    default: true
  },
  bgColor: {
    type: String,
    default: 'transparent'
  }
})
const isFocused = ref(false)
const emit = defineEmits(['update:modelValue'])
const { componentValue, errorsField, localizedLabel } = useFormField(props, emit)
const attrs = useAttrs()

const handleKeyDown = (e) => {
  // Check if the input type is number
  if (attrs.type === 'number') {
    // Block e, E, +, -, . if needed
    const blockedKeys = ['e', 'E', '+', '-']
    if (blockedKeys.includes(e.key)) {
      e.preventDefault()
    }
  }
}
</script>

<style lang="scss">
.form-text-field {
  &.v-text-field {
    &.v-theme--light {
      .v-input__control {
        border: 1px solid var(--stroke);

        &:hover {
          border: 1px solid var(--hint);
        }
      }
    }

    &.v-theme--dark {
      .v-input__control {
        border: 1px solid var(--stroke-invers);
      }
    }

    .v-input__control {
      border-radius: 16px;
      transition: border 0.3s ease-in-out;

      .v-field {
        padding-inline: 16px;

        // 👇 Spinner-removal styles scoped to this field
        input[type='number']::-webkit-inner-spin-button,
        input[type='number']::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        input[type='number'] {
          -moz-appearance: textfield; // Firefox
        }

        .text-field__label {
          font-size: 12px;
          color: rgba(var(--body), 0.6);
          font-weight: 500;
        }

        &.v-field--active {
          .text-field__label,
          .text-field__sub-label {
            font-size: 10px;
            color: rgba(var(--hint), 0.37);
            font-weight: 400;
          }
        }
      }
    }

    // When focused
    &.is-focused {
      .v-input__control {
        border-color: rgba(var(--v-theme-primary)) !important;
        transform: scale(1.01);
      }

      .v-field__input,
      .text-field__label {
        transition: color 0.25s ease;
        // color: rgba(var(--brand));
      }
    }

    // When invalid
    &.is-invalid {
      .v-input__control {
        border-color: #F25661!important;
        // box-shadow: 0 0 4px rgba(var(--red-500), 0.4);
      }

      .text-field__label {
        transition: color 0.25s ease;
      }
    }

    .v-input__details {
      .v-messages {
        .v-messages__message {
          font-size: 12px;
          font-weight: 500;
          color: rgba(var(--red-500), 1);
        }
      }
    }
  }
}
</style>