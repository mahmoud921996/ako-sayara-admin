<template>
  <v-app-bar color="#9368F9" class="rounded-b-xl header mx-lg-4 mx-0 elevation-0 px-md-6 py-2">
    <v-app-bar-nav-icon
      class="hidden-lg-and-up"
      variant="text"
      @click="toggleDrawer"
    ></v-app-bar-nav-icon>

    <div class="d-flex justify-center align-center">
      <Button
        v-if="$hasPermission('contact-topics_create')"
        class="font-weight-bold v-avatar text-center bg-transparent profile-image me-3 px-0 d-flex"
        radius="15px"
        height="auto"
        width="auto"
        min-width="50px"
        :to="`/profile`"
      >
        <v-avatar rounded="0" size="50" variant="outlined">
          <v-img v-if="authStore.user?.image?.path" :src="authStore.user?.image?.path" class="w-100"></v-img>
          <v-icon style="cursor: default;" v-else size="60px" icon="mdi-account" ></v-icon>
        </v-avatar>
      </Button>
      <div>
        <div class="user-name " v-html="`${authStore?.user?.firstname} ${authStore?.user?.lastname}`" />
        <div class="user-role " v-html="authStore?.user?.role?.name" />
      </div>
    </div>
    <v-spacer></v-spacer>
    <div class="d-flex align-center">
      <Button class="mx-4 mx-md-0 px-2  bg-white font-weight-bold" radius="11px" @click="changeLang">
        <span v-if="lang === 'ar'">ENG</span>
        <span v-else>العربية</span>
      </Button>
    </div>
  </v-app-bar>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import vuetify from '../../../../plugins/vuetify'
import { useAuthStore } from '../../../../stores/auth'

if (localStorage.getItem('_token')) {
  await useAuthStore().getUser()
}

const authStore = useAuthStore()
const lang = ref('')
const currentLang = () => {
  lang.value = localStorage.getItem('lang')
}

const changeLang = () => {
  lang.value = lang.value === 'ar' ? 'en' : 'ar'
  localStorage.setItem('lang', lang.value)
  window.location.reload()
}

const handleDirection = () => {
  vuetify.rtl = lang.value === 'ar'
}

onMounted(async () => {
  currentLang()
  handleDirection()
})
</script>