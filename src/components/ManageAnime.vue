<template>
  <div class="q-mt-lg">
    <!-- header + btn -->
    <div class="flex flex-center justify-between">
      <div class="flex q-gutter-md">
        <q-icon name="list" size="24px" />
        <p class="text-h6">Anime List</p>
      </div>
      <q-btn color="accent" unelevated icon="add" label="New Anime" @click="openAddDialog" />
    </div>
    <!-- โหลด -->
    <div v-if="loading" class="flex flex-center q-pa-lg">
      <q-spinner-box color="primary" size="3rem" :thickness="5" class="q-mr-md" /> Loading ...
    </div>
    <!-- error -->
    <q-card v-else-if="errMsg" class="q-mt-md text-negative">
      <q-card-section class="flex items-center">
        <q-icon name="warning" size="sm" />
        <span>{{ errMsg }}</span>
      </q-card-section>
    </q-card>
    <!-- ถ้าไม่มีข้อมูล -->
    <q-card v-else-if="animes.length === 0" class="q-mt-md text-grey">
      <q-card-section class="flex items-center">
        <q-icon name="inbox" size="sm" />
        <span>No anime yet. Press "New Anime" to add one.</span>
      </q-card-section>
    </q-card>
    <!-- ถ้ามีข้อมูล -->
    <q-list v-else class="q-mt-md" bordered separator>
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
        <!-- จัดการ แก้ไข/ลบ -->
        <q-item-section side>
          <div>
            <q-btn icon="edit" unelevated text-color="black" @click.stop="openEditDialog(anime)" />
            <q-btn
              icon="delete"
              unelevated
              text-color="negative"
              @click.stop="openDeleteDialog(anime)"
            />
          </div>
        </q-item-section>
      </q-item>
    </q-list>
    <!-- dialog detail -->
    <AnimeDetailDialog v-model="showDetail" :anime="seleted" />

    <!-- dialog component for add/edit -->
    <FormDialog
      v-model="showForm"
      :anime="editing"
      :loading="saving"
      :err-msg="formErr"
      @submit="onSubmit"
    ></FormDialog>

    <!-- dialog ลบข้อมูล -->
    <q-dialog v-model="showDeleteDialog" persistent>
      <q-card style="min-width: 320px">
        <q-card-section class="text-h6 text-negative">Delete anime</q-card-section>
        <q-card-section>
          <p>
            <span class="text-weight-bold">Do you want to delete {{ target?.name }} ?</span>
          </p>
        </q-card-section>
        <!-- ถ้ามี err -->
        <q-card-section v-if="deleteErr">
          <q-banner rounded class="bg-red-1 text-negative">{{ deleteErr }}</q-banner>
        </q-card-section>
        <!-- btn -->
        <q-card-section>
          <q-btn flat label="Cancel" :disable="deleting" v-close-popup />
          <q-btn unelevated color="negative" label="Delete" :loading="deleting" @click="onDelete" />
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAnimeStore } from '@/stores/animeStore'
import FormDialog from './FormDialog.vue'
import AnimeDetailDialog from './AnimeDetailDialog.vue'

const animeStore = useAnimeStore()
const { animes, loading, errMsg } = storeToRefs(animeStore)

// ดึงข้อมูล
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

// เพิ่ม/แก้ไข
const showForm = ref(false)
const editing = ref(null)
const saving = ref(false)
const formErr = ref('')

// เปิด add dialog
const openAddDialog = () => {
  editing.value = null
  formErr.value = ''
  showForm.value = true
}

// เปิด edit dialog
const openEditDialog = (anime) => {
  editing.value = anime
  formErr.value = ''
  showForm.value = true
}

// submit form
const onSubmit = async (data) => {
  saving.value = true
  formErr.value = ''
  // บันทึกข้อมูล
  try {
    if (editing.value) {
      // แก้ไขข้อมูล
      await animeStore.editAnime(editing.value.id, data)
    } else {
      // เพิ่มข้อมูลใหม่
      await animeStore.addAnime(data)
    }
    showForm.value = false
  } catch (err) {
    formErr.value = err.response?.message || err.message || `Can't save, try again.`
  } finally {
    saving.value = false
  }
}

// ลบ
const showDeleteDialog = ref(false)
const target = ref(null)
const deleting = ref(false)
const deleteErr = ref('')

// delete dialog
const openDeleteDialog = (anime) => {
  target.value = anime
  deleteErr.value = ''
  showDeleteDialog.value = true
}

// delete btn
const onDelete = async () => {
  deleting.value = true
  deleteErr.value = ''
  // ลบข้อมูล
  try {
    await animeStore.removeAnime(target.value.id)
    showDeleteDialog.value = false
  } catch (err) {
    deleteErr.value = err.response?.data?.message || err.message || `Can't delete, try again.`
  } finally {
    deleting.value = false
  }
}
</script>
