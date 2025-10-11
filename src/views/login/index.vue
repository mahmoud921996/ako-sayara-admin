<template>
  <Login />
</template>
<script setup>
import Login from '@/components/UI/Login.vue'
import { useRouter } from 'vue-router'
import { submited } from './index.js'
const router = useRouter()

const handleSubmit = () => {
  submited(router)
}
</script>


<style lang="scss">
</style>