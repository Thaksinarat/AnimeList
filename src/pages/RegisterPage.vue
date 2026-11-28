<template>
  <div class="flex flex-center bg-grey-2" style="min-height: 100vh">
    <q-card class="q-pa-md" style="width: 100%; max-width: 400px">
      <!-- header -->
      <q-card-section>
        <div class="text-h5 text-weight-bold">Great to meet you!</div>
        <div class="text-h3 text-weight-bold text-accent">Anime List</div>
      </q-card-section>
      <!-- register -->
      <q-card-section>
        <div class="text-h5 text-weight-bold">Register</div>
        <div class="text-subtitle2 text-grey">Create your account and become our community.</div>
      </q-card-section>

      <q-card-section>
        <q-banner v-if="errMsg" rounded class="bg-red-1 text-negative q-mb-md">
          {{ errMsg }}
        </q-banner>

        <q-form @submit="onSubmit">
          <q-input
            v-model="name"
            label="Display name"
            outlined
            lazy-rules
            :rules="[(val) => !!val.trim() || 'Please enter your name']"
          >
            <template #prepend><q-icon name="account_circle" /></template>
          </q-input>

          <q-input
            v-model="username"
            label="Username"
            outlined
            lazy-rules
            :rules="[
              (val) => !!val || 'Please enter username',
              (val) => val.length >= 4 || 'At least 4 characters',
            ]"
          >
            <template #prepend><q-icon name="person" /></template>
          </q-input>

          <q-input
            v-model="password"
            label="Password"
            outlined
            lazy-rules
            :type="showPwd ? 'text' : 'password'"
            :rules="[
              (val) => !!val || 'Please enter password',
              (val) => val.length >= 6 || 'At least 6 characters',
            ]"
          >
            <template #prepend><q-icon name="key" /></template>
            <template #append>
              <q-icon
                :name="showPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showPwd = !showPwd"
              />
            </template>
          </q-input>

          <q-input
            v-model="confirmPassword"
            label="Confirm password"
            outlined
            lazy-rules
            :type="showConfirmPwd ? 'text' : 'password'"
            :rules="[(val) => val === password || 'Passwords do not match']"
          >
            <template #prepend><q-icon name="lock" /></template>
            <template #append>
              <q-icon
                :name="showConfirmPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showConfirmPwd = !showConfirmPwd"
              />
            </template>
          </q-input>

          <!-- เลือก role -->
          <div>
            <div class="text-caption text-grey q-mb-xs">Register as</div>
            <q-btn-toggle
              v-model="role"
              spread
              unelevated
              toggle-color="accent"
              :options="[
                { label: 'User', value: 'user' },
                { label: 'Admin', value: 'admin' },
              ]"
            />
          </div>

          <q-btn
            type="submit"
            color="accent"
            outline
            unelevated
            label="Sign up"
            class="full-width q-mt-lg"
            :loading="loading"
          />
        </q-form>
      </q-card-section>

      <q-card-section class="text-center">
        Already have an account?
        <router-link to="/log-in">Sign in</router-link>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()
const { loading, errMsg } = storeToRefs(authStore)

const name = ref('')
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const role = ref('user')
const showPwd = ref(false)
const showConfirmPwd = ref(false)

onMounted(() => {
  authStore.errMsg = ''
})

const onSubmit = async () => {
  try {
    const user = await authStore.register({
      name: name.value.trim(),
      username: username.value.trim(),
      password: password.value,
      role: role.value,
    })
    router.push(user.role === 'admin' ? '/admin' : '/')
  } catch {
    return
  }
}
</script>
