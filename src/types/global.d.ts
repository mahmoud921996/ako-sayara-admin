import 'vue'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $t: (key: string, params?: Record<string, unknown>) => string,
    $hasPermission: (permission: string) => boolean
  }
}