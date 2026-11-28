<!-- ค้นหารายชื่อ -->
<template>
  <div class="q-pa-md">
    <div class="text-h5 text-weight-bold">Search anime</div>
    <div class="text-subtitle1">Explore our anime.</div>
    <SearchBar v-model="keyword" />

    <!-- แสดงผลการค้นหา -->
    <div class="q-mt-md">
      <!-- โหลด -->
      <div v-if="loading" class="flex flex-center q-pa-lg">
        <q-spinner-box color="primary" size="3rem" :thickness="5" class="q-mr-md" /> Loading ...
      </div>

      <!-- error -->
      <q-card v-else-if="errMsg" class="text-negative">
        <q-card-section class="flex items-center q-gutter-sm">
          <q-icon name="warning" size="sm" />
          <span>{{ errMsg }}</span>
        </q-card-section>
      </q-card>

      <!-- ยังไม่ได้พิมพ์ชื่อ -->
      <q-card v-else-if="!keyword.trim()" flat class="text-grey">
        <q-card-section class="flex items-center q-gutter-sm">
          <q-icon name="search" size="sm" />
          <span>Type an anime name to search.</span>
        </q-card-section>
      </q-card>

      <!-- ถ้าค้นหาไม่เจอ -->
      <q-card v-else-if="results.length === 0" flat class="text-grey">
        <q-card-section class="flex items-center q-gutter-sm">
          <q-icon name="inbox" size="sm" />
          <span>No anime found for "{{ keyword.trim() }}".</span>
        </q-card-section>
      </q-card>

      <!-- ผลการค้นหา -->
      <template v-else>
        <div class="text-caption text-grey q-mb-sm">{{ results.length }} result(s)</div>
        <q-list bordered separator>
          <q-item
            v-for="anime in results"
            :key="anime.id"
            clickable
            v-ripple
            @click="openDetail(anime)"
          >
            <q-item-section avatar>
              <q-avatar size="80px"><img :src="anime.imgUrl" :alt="anime.name" /></q-avatar>
            </q-item-section>
            <q-item-section>
              <p class="text-h6">{{ anime.name }}</p>
              <q-item-label caption lines="2">{{ anime.narative }}</q-item-label>
            </q-item-section>

            <q-item-section side>
              <q-btn
                flat
                no-caps
                :color="authStore.isSaved(anime.id) ? 'accent' : 'grey'"
                :icon="authStore.isSaved(anime.id) ? 'favorite' : 'favorite_border'"
                :loading="savingId === anime.id"
                @click.stop="onToggleSave(anime.id)"
              />
            </q-item-section>
          </q-item>
        </q-list>
      </template>
    </div>

    <!-- dialog รายละเอียด -->
    <AnimeDetailDialog v-model="showDetail" :anime="selected" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAnimeStore } from '@/stores/animeStore'
import { useAuthStore } from '@/stores/authStore'
import { useQuasar } from 'quasar'
import SearchBar from '@/components/SearchBar.vue'
import AnimeDetailDialog from '@/components/AnimeDetailDialog.vue'

const router = useRouter()
const route = useRoute()
const animeStore = useAnimeStore()
const authStore = useAuthStore()
const { animes, loading, errMsg } = storeToRefs(animeStore)

const $q = useQuasar()

onMounted(() => {
  animeStore.fetchAnimes()
})
// search
const keyword = ref('')

// กรองตามชื่อ
const results = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  if (!kw) return []
  return animes.value.filter((anime) => (anime.name ?? '').toLowerCase().includes(kw))
})

// detail
const showDetail = ref(false)
const selected = ref(null)

const openDetail = (anime) => {
  selected.value = anime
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
