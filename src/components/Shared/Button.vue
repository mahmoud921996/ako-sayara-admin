<template>
  <v-btn
    v-bind="attrs"
    :type="buttonType"
    class="text-capitalize"
    :class="[size, `btn-${type}`]"
    :variant="buttonVariant"
    :color="buttonBgColor"
    :elevation="elevation"
    :height="height"
    :rounded="rounded"
  >
    <template #loader>
      <img width="88" height="49" src="/assets/icons/btn-loading-animation.gif" />
    </template>

    <!--
      We want to use the Vuetify slots from our custom component
      The below dynamic template and slot sends these slots to the Vuetify.
      Supported slots: https://vuetifyjs.com/en/components/text-fields/#slots
    -->
    <template v-for="slotName in slotsNames" #[slotName]>
      <slot :name="slotName" :[slotName]="attrs[slotName]" />
    </template>
  </v-btn>
</template>

<script setup>
import { computed, onMounted, ref, useAttrs, useSlots } from 'vue'
/**************************** PROPS **************************** */

const props = defineProps({
  buttonType: { type: String, default: 'button' },
  type: { type: String, default: 'primary' },
  elevation: { type: Number, default: 0 },
  variant: { type: String, default: 'elevated' },
  color: { type: String, required: false },
  size: { type: String, required: false }
})

/**************************** COMPOSABLE **************************** */
const attrs = useAttrs()
const slots = useSlots()

/**************************** DATA **************************** */
const rounded = ref('lg')
const height = ref('56px')

/**************************** COMPUTED **************************** */
const slotsNames = Object.keys(slots).filter((slot) => slot !== 'loader')

const buttonVariant = computed(() => {
  if (props.type === 'tertiary') {
    return 'outlined'
  } else {
    return props.variant
  }
})

const buttonBgColor = computed(() => {
  if (attrs.disabled === true || attrs.disabled === '') return 'disable'

  if (props.color) return props.color

  const typeToColorMap = {
    primary: 'primary',
    secondary: 'brand',
    tertiary: '', // no color for tertiary (outlined)
    danger: 'red-500'
  }

  return typeToColorMap[props.type] ?? props.color ?? 'primary'
})

const changeButtonSize = (size) => {
  if (size === 'large') {
    rounded.value = 'lg'
    height.value = '56px'
  }

  if (size === 'medium') {
    rounded.value = 'md'
    height.value = '40px'
  }

  if (size === 'small') {
    rounded.value = '8'
    height.value = '32px'
  }
}

onMounted(() => {
  changeButtonSize(props.size)
})

// watch(() => props.size, (newSize) => {
//   changeButtonSize(newSize)
// })
</script>

<style lang="scss">
.v-btn {
  letter-spacing: 0px !important;

  &.large,
  &.rounded-lg {
    border-radius: 16px !important;
  }

  &.medium,
  &.rounded-md {
    border-radius: 12px !important;
  }

  &.small,
  &.rounded {
    border-radius: 8px !important;
  }

  &.btn-primary {
    // background: linear-gradient(36.27deg, #6E6CD8 -11.75%, #40A0EF 37.46%, #77E1EE 90.81%);
    background: linear-gradient(
      36.27deg,
      #6e6cd8 -11.75%,
      #40a0ef 37.46%,
      #77e1ee 90.81%
    ) !important;
  }

  &.bg-disable.v-theme--light {
    background: rgba(var(--v-theme-disable)) !important;
    color: rgba(31, 31, 30, 0.37) !important;
  }
  & .v-btn__overlay {
    display: none !important;
  }
  &.bg-disable.v-theme--dark {
    background: rgba(var(--v-theme-disable)) !important;
    color: rgba(255, 255, 255, 0.37) !important;
  }

  &.v-btn--variant-outlined {
    border: 1px solid rgba(var(--v-theme-stroke), 0.16) !important;
  }

  @media (max-height: 700px) {
    &.v-btn--size-default {
      // height: 50px !important;
    }
  }
}
</style>
