<template>
  <div class="q-mt-md">
    <!-- โหลด -->
    <div v-if="loading" class="flex flex-center q-pa-lg">
      <q-spinner-box color="primary" size="3rem" :thickness="5" class="q-mr-md" /> Loading ...
    </div>

    <!-- ยังไม่มีเรื่องที่ save -->
    <q-card v-else-if="savedAnimes.length === 0" class="text-grey" flat>
      <q-card-section class="flex items-center q-gutter-sm">
        <q-icon name="inbox" size="sm" />
        <span>No saved anime yet. Press "Save" on the anime list to add one.</span>
      </q-card-section>
    </q-card>

    <!-- card -->
    <div class="row q-col-gutter-md">
      <div v-for="anime in savedAnimes" :key="anime.id" class="col-12 col-sm-6 flex">
        <q-card class="full-width column no-wrap" @click="openDetail(anime)">
          <!-- ภาพ -->
          <q-img :ratio="16 / 9" :src="anime.imgUrl" :alt="anime.name" />

          <q-card-section class="col">
            <!-- ชื่อเรื่อง -->
            <div class="text-h6 ellipsis-2-line">{{ anime.name }}</div>
            <div class="text-subtitle2 ellipsis-2-line">create by : {{ anime.createBy }}</div>
            <!-- เรื่อย่อ -->
            <q-item-label caption lines="4">{{ anime.narative }}</q-item-label>
          </q-card-section>

          <q-card-section>
            <q-btn
              flat
              color="accent"
              icon="favorite"
              label="saved"
              :loading="removingId === anime.id"
              @click.stop="onUnsave(anime.id)"
            />
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- dialog detail -->
    <AnimeDetailDialog v-model="showDetail" :anime="seleted" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAnimeStore } from '@/stores/animeStore'
import { useAuthStore } from '@/stores/authStore'
import { useQuasar } from 'quasar'
import AnimeDetailDialog from './AnimeDetailDialog.vue'

const animeStore = useAnimeStore()
const authStore = useAuthStore()
const { animes, loading } = storeToRefs(animeStore)

const $q = useQuasar()

// detail
const showDetail = ref(false)
const seleted = ref(null)
// เปิด dialog
const openDetail = (anime) => {
  seleted.value = anime
  showDetail.value = true
}

// เอา id ที่ save ไปหาข้อมูลอนิเมะ
const savedAnimes = computed(() =>
  authStore.savedIds
    .map((id) => animes.value.find((anime) => String(anime.id) === id))
    .filter(Boolean),
)

onMounted(() => {
  animeStore.fetchAnimes()
})

// unsave
const removingId = ref(null)

const onUnsave = async (animeId) => {
  removingId.value = animeId
  try {
    await authStore.toggleSave(animeId)
  } catch (err) {
    // notify
    $q.notify({
      type: 'negative',
      message: `Can't unsave, try again.`,
      icon: 'warning',
    })
    throw err
  } finally {
    removingId.value = null
  }
}
</script>
