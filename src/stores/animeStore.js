import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getAnimes, createAnime, updateAnime, deleteAnime } from '@/services/anime.service'
import { getUsers } from '@/services/auth.service'
import { useAuthStore } from './authStore'

export const useAnimeStore = defineStore('anime', () => {
  // state
  const animes = ref([])
  const creators = ref({})
  // load
  const loading = ref(false)
  // error
  const errMsg = ref('')

  // function
  // ดึงข้อมูลทั้งหมด
  const fetchAnimes = async () => {
    loading.value = true
    errMsg.value = ''

    // โหลดข้อมูล
    try {
      const res = await getAnimes()
      animes.value = res.data
    } catch (err) {
      errMsg.value = err.message || err.response?.data?.message || `Can't load anime list.`
    } finally {
      loading.value = false
    }

    // ดึงชื่อ creator
    try {
      const res = await getUsers()
      creators.value = Object.fromEntries(res.data.map((user) => [String(user.id), user.name]))
    } catch {
      creators.value = {}
    }
  }

  // เพิ่มข้อมูล
  const addAnime = async ({ name, narative, imgUrl }) => {
    const authStore = useAuthStore()
    if (!authStore.user) {
      throw new Error('Please log-in.')
    }

    // เพิ่มข้อมูล
    const res = await createAnime({
      name,
      narative,
      imgUrl,
      createBy: authStore.user.name,
    })
    animes.value.push(res.data)
  }

  // แก้ข้อมูล
  const editAnime = async (id, data) => {
    const current = animes.value.find((anime) => String(anime.id) === String(id))
    const res = await updateAnime(id, {...current, ...data})
    const i = animes.value.findIndex((anime) => String(anime.id) === String(id))
    if (i !== -1) {
      animes.value[i] = res.data
    }
  }

  // ลบข้อมูล
  const removeAnime = async (id) => {
    await deleteAnime(id)
    animes.value = animes.value.filter((anime) => String(anime.id) !== String(id))
  }

  return {
    animes,
    loading,
    errMsg,
    fetchAnimes,
    addAnime,
    removeAnime,
    editAnime,
  }
})
