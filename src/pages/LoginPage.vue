<template>
  <div class="flex flex-center bg-grey-2" style="min-height: 100vh">
    <q-card class="q-pa-md" style="width: 100%; max-width: 400px">
      <!-- header -->
      <q-card-section>
        <div class="text-h5 text-weight-bold">Welcome back! to</div>
        <div class="text-h3 text-weight-bold text-accent">Anime List</div>
      </q-card-section>
      <!-- login -->
      <q-card-section>
        <div class="text-h6 text-weight-bold">Log in</div>
        <div class="text-subtitle2 text-grey">Log in to continue.</div>
      </q-card-section>
      <!-- errMsg -->
      <q-card-section>
        <q-banner v-if="errMsg" rounded class="bg-red-1 text-negative q-mb-md">
          {{ errMsg }}
        </q-banner>

        <q-form @submit="onSubmit">
          <q-input
            v-model="username"
            label="Username"
            outlined
            lazy-rules
            :rules="[(val) => !!val || 'Please enter name']"
          >
            <template #prepend><q-icon name="person" /></template>
          </q-input>

          <q-input
            v-model="password"
            label="Password"
            outlined
            lazy-rules
            :type="showPwd ? 'text' : 'password'"
            :rules="[(val) => !!val || 'Please enter password']"
          >
            <template #prepend><q-icon name="key" /></template>
            <template #append
              ><q-icon
                :name="showPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showPwd = !showPwd"
            /></template>
          </q-input>

          <q-btn
            type="submit"
            color="accent"
            unelevated
            label="Log in"
            class="full-width"
            :loading="loading"
          />
        </q-form>
      </q-card-section>

      <q-card-section class="text-center">
        Don't have an account? <router-link to="/register">Register</router-link>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { loading, errMsg } = storeToRefs(authStore)

const username = ref('')
const password = ref('')
const showPwd = ref(false)

onMounted(() => {
  authStore.errMsg = ''
})

const onSubmit = async () => {
  try {
    const user = await authStore.logIn(username.value.trim(), password.value)
    const redirect = route.query.redirect
    router.push(redirect || (user.role === 'admin' ? '/admin' : '/'))
  } catch {
    return
  }
}
</script>
