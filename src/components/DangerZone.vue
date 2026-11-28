<template>
  <div class="q-mt-md">
    <q-card flat style="border: solid 1px; border-color: red">
      <q-card-section>
        <div class="text-negative flex justify-between items-center">
          <!-- log out -->
          <div>
            <div class="text-subtitle2 text-weight-bold">Log out</div>
            <div class="text-caption">Log out from this account.</div>
          </div>
          <!-- btn -->
          <div>
            <q-btn
              unelevated
              outline
              color="negative"
              icon="logout"
              label="log out"
              @click="onLogOut"
            />
          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <div class="text-negative flex justify-between items-center">
          <!-- delete account -->
          <div>
            <div class="text-subtitle2 text-weight-bold">Delete Account</div>
            <div class="text-caption">Delete this account foever.</div>
          </div>
          <!-- btn -->
          <div>
            <q-btn
              unelevated
              color="negative"
              icon="delete"
              label="Delete"
              @click="showDialog = true"
            />
          </div>
        </div>
      </q-card-section>
    </q-card>

    <!-- dialog ยืนยันการลบบัญชี -->
    <q-dialog v-model="showDialog" persistent>
      <q-card style="max-width: 480px;" class="q-pa-md">
        <q-card-section class="text-h6 text-weight-bold text-negative"><q-icon name="warning" /> Delete account ?</q-card-section>
        <q-card-section
          ><p>
            This will delete your account forever and you can't undo this process. <span class="text-weight-bold"> Are you sure to
            delete?</span>
          </p></q-card-section
        >
        <q-card-section v-if="errMsg">
          <q-banner rounded class="bg-red-1 text-negatice">{{ errMsg }}</q-banner>
        </q-card-section>

        <q-card-sections>
          <q-btn flat label="cancel" :disable="isDeleting" @click="showDialog = false" />
          <q-btn
            unelevated
            color="negative"
            label="Delete"
            :loading="isDeleting"
            @click="onDeleteAccount"
          />
        </q-card-sections>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

// dialog
const showDialog = ref(false)
// กำลังลบ
const isDeleting = ref(false)
// ข้อความ err
const errMsg = ref('')

// function logout
const onLogOut = () => {
  authStore.logOut()
  router.push('/log-in')
}

// function deleteAccount
const onDeleteAccount = async () => {
  isDeleting.value = true
  errMsg.value = ''

  // delete
  try {
    await authStore.deleteAccount()
    showDialog.value = false
    router.push('/log-in')
  } catch (err) {
    errMsg.value = err.response?.data?.message || err.message || `Can't delete account, try again.`
  } finally {
    isDeleting.value = false
  }
}
</script>
