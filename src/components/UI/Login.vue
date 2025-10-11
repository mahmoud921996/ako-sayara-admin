<template>
  <v-layout>
    <v-locale-provider :rtl="locale === 'ar'">
      <v-responsive>
        <v-app>
          <div class="auth-layout min-h-screen position-relative bg-card-gray">
            <div class="auth-layout-overlay position-absolute"></div>
            <img
              src="/assets/images/auth-pattern.svg"
              class="auth-layout-pattern position-absolute"
            />

            <v-layout>
              <v-main class="main-content">
                <v-container class="min-h-screen d-flex align-center justify-center">
                  <glass-container class="login">
                    <div class="d-flex flex-column gap-8">
                      <v-img
                        width="180"
                        class="mx-auto"
                        src="/assets/images/logo.svg"
                        alt="logo"
                      ></v-img>

                      <div>
                        <h1 class="font-size-24 text-title-87 font-weight-bold">
                          {{ $t('login') }}
                        </h1>
                      </div>
                    </div>
                    <v-form @submit="onSubmit" class="mt-6">
                      <InputText
                        name="email_or_phone"
                        class="mb-2"
                        :label="'email or phone'"
                        color="primary"
                      >
                        <template #icon>
                          <img :src="phoneLightIcon" alt="" />
                        </template>
                      </InputText>
                      <InputText
                        name="password"
                        class="mb-2"
                        :label="'password'"
                        type="password"
                        color="primary"
                      >
                        <template #icon>
                          <img :src="passwordIcon" alt="password" />
                        </template>
                      </InputText>
                      <BaseButton
                        type="primary"
                        button-type="submit"
                        :text="$t('login')"
                        :disabled="!meta.valid"
                        :loading="loading"
                        block
                        class="font-size-14 font-weight-bold"
                      />
                    </v-form>
                  </glass-container>
                </v-container>
              </v-main>
            </v-layout>
          </div>
        </v-app>
      </v-responsive>
    </v-locale-provider>
  </v-layout>
</template>


<script setup>
import { signUpStep1Validation } from '@/validation/sign-up/step-1.validation'
import { useForm } from 'vee-validate'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import passwordIcon from '/assets/icons/password.svg'
import phoneLightIcon from '/assets/icons/phone-icon-light.svg'

const router = useRouter()

const { t, locale } = useI18n()
// const { post, loading, get } = useApi();
// const { showError, showSuccess } = useAppToast();
const loading = ref(false)
const { handleSubmit, meta, setFieldValue } = useForm({
  validationSchema: signUpStep1Validation(),
  initialValues: {
    email_or_phone: ''
  }
})
// const { isPhoneNumber, inputLabel, handleInput } = usePhoneOrEmail(setFieldValue)

// Handle login (replace with actual logic)
const onSubmit = handleSubmit(async (values) => {})
</script>

<style lang="scss" scoped>
.login {
  width: 100%;
  max-width: 500px;
}
.auth-layout {
  background-color: rgba(227, 235, 249, 0.44) !important;
  &-pattern {
    right: -49px;
  }
  &-wrapper {
    border-radius: 16px !important;
  }
}
</style>
