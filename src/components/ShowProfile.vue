<template>
  <div class="q-mt-md">
    <q-card flat>
      <q-card-section class="text-center">
        <q-avatar size="128px" class="items-center"
          ><img :src="user.profileUrl" :alt="user.username"
        /></q-avatar>
        <div class="q-mt-md">
          <!-- name -->
          <div class="text-h6">
            {{ user.name }}
            <q-badge v-if="isAdmin" color="green" text-color="white" label="Admin" />
          </div>
          <div>@{{ user.username }}</div>
          <!-- role -->
          <div v-if="isAdmin">Admin can add/ edit/ delete all anime on this site.</div>
        </div>
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn outline color="accent" icon="edit" label="edit profile" @click="openEdit" />
      </q-card-section>
    </q-card>

    <!-- dialog แก้ไขโปรไฟล์ -->
    <q-dialog v-model="showEdit" persistent>
      <q-card style="width: 420px; max-width: 90vw">
        <q-card-section class="text-h6">Edit profile</q-card-section>

        <q-form @submit="onSave">
          <q-card-section class="q-gutter-md">
            <q-banner v-if="errMsg" rounded class="bg-red-1 text-negative">
              {{ errMsg }}
            </q-banner>

            <!-- ตัวอย่างรูป -->
            <div class="flex flex-center">
              <q-avatar size="96px" color="grey-3">
                <img v-if="form.profileUrl" :src="form.profileUrl" alt="preview" />
                <q-icon v-else name="person" color="grey" />
              </q-avatar>
            </div>

            <q-input
              v-model="form.name"
              label="Display name"
              outlined
              autofocus
              lazy-rules
              :rules="[(val) => !!val.trim() || 'Please enter your name']"
            />

            <q-input
              v-model="form.profileUrl"
              label="Profile image URL"
              outlined
              lazy-rules
              :rules="[
                (val) => /^https?:\/\/.+/i.test(val.trim()) || 'Enter a valid URL (http/https)',
              ]"
            />
          </q-card-section>

          <q-card-actions align="right" class="q-pa-md">
            <q-btn flat label="Cancel" :disable="saving" @click="showEdit = false" />
            <q-btn type="submit" unelevated color="accent" label="Save" :loading="saving" />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { storeToRefs } from 'pinia'

const authStore = useAuthStore()
const { user } = storeToRefs(authStore)

const isLoggedIn = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => isLoggedIn.value && authStore.role === 'admin')

// แก้ไขโปรไฟล์
const showEdit = ref(false)
const saving = ref(false)
const errMsg = ref('')
const form = reactive({ name: '', profileUrl: '' })

// เปิด dialog
const openEdit = () => {
  form.name = user.value.name
  form.profileUrl = user.value.profileUrl
  errMsg.value = ''
  showEdit.value = true
}
// ปุ่ม save
const onSave = async () => {
  saving.value = true
  errMsg.value = ''
  try {
    await authStore.updateProfile({
      name: form.name.trim(),
      profileUrl: form.profileUrl.trim(),
    })
    showEdit.value = false
  } catch (err) {
    errMsg.value = err.response?.data?.message || err.message || `Can't save, try again.`
  } finally {
    saving.value = false
  }
}
</script>
