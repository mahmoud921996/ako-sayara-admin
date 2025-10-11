<template>
  <v-card :class="padding" class="glass-container rounded-16">
    <div :class="innerClass" class="inner-container">
      <slot />
    </div>
  </v-card>
</template>

<script setup>
const props = defineProps({
  padding: {
    type: String,
    default: "pa-4",
  },
  innerClass: {
    type: String,
    default: "pa-6 bg-white rounded-12",
  },
});
</script>

<style lang="scss" scoped>
.glass-container {
  /* Core glass properties based on your Figma settings */
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0px 0px 4px 0px #00000040;
  border-radius: 16px;
}
</style>
