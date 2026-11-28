<template>
  <div class="q-mt-md">
    <!-- โหลด -->
    <div v-if="loading" class="flex flex-center q-pa-lg">
      <q-spinner-box color="primary" size="3rem" :thickness="5" class="q-mr-md" />Loading ...
    </div>
    <!-- แสดง errMsg -->
    <div v-else-if="errMsg">
      <q-card class="text-negative">
        <q-card-section class="flex flex-center">
          <q-icon name="warning" size="md" />
          <p class="q-ml-md">{{ errMsg }}</p>
        </q-card-section>
      </q-card>
    </div>
    <!-- ไม่มีข้อมูล -->
    <q-list v-else-if="animes.length === 0">
      <q-card class="text-grey" flat>
        <q-card-section class="flex items-center q-gutter-sm">
          <q-icon name="inbox" size="sm" />
          <p>No anime yet.</p>
        </q-card-section>
      </q-card>
    </q-list>
    <!-- แสดงรายการข้อมูล -->
    <q-list v-else bordered separator>
      <q-item v-for="anime in animes" :key="anime.id" clickable v-ripple @click="openDetail(anime)">
        <q-item-section avatar>
          <q-avatar size="80px"><img :src="anime.imgUrl" :alt="anime.name" /></q-avatar>
        </q-item-section>
        <q-item-section>
          <div>
            <p class="text-h6 text-weight-bold q-mb-none">{{ anime.name }}</p>
            <p class="text-weight-bold text-grey">Create by : {{ anime.createBy }}</p>
          </div>
          <q-item-label caption lines="3">{{ anime.narative }}</q-item-label>
        </q-item-section>
        <!-- จัดการ save -->
        <q-item-section side>
          <q-btn
            :text-color="authStore.isSaved(anime.id) ? 'accent' : 'grey'"
            flat
            unelevated
            icon="favorite"
            :loading="saingId === anime.id"
            @click.stop="onToggleSave(anime.id)"
          />
        </q-item-section>
      </q-item>
    </q-list>
    <!-- dialog detail -->
    <AnimeDetailDialog v-model="showDetail" :anime="seleted" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAnimeStore } from '@/stores/animeStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter, useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import AnimeDetailDialog from './AnimeDetailDialog.vue'

// ตัวแปร
const animeStore = useAnimeStore()
const authStore = useAuthStore()
const { animes, loading, errMsg } = storeToRefs(animeStore)

// router
const router = useRouter()
const route = useRoute()

// q
const $q = useQuasar()

// โหลดข้อมูล
onMounted(() => {
  animeStore.fetchAnimes()
})

// detail
const showDetail = ref(false)
const seleted = ref(null)
// เปิด dialog
const openDetail = (anime) => {
  seleted.value = anime
  showDetail.value = true
}

// save
const savingId = ref(null)
// toggle save
const onToggleSave = async (animeId) => {
  // ถ้ายังไม่ได้ log-in จะกด save ไม่ได้
  if (!authStore.isAuthenticated) {
    // ให้ไปหน้า log-in ก่อน
    router.push({ path: '/log-in', query: { redirect: route.fullPath } })
  }

  savingId.value = animeId
  try {
    await authStore.toggleSave(animeId)
  } catch (err) {
    // notify
    $q.notify({
      type: 'negative',
      message: `Can't save, try again.`,
      icon: 'warning',
    })
    throw err
  } finally {
    savingId.value = null
  }
}
</script>
