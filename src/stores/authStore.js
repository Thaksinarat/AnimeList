import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUserById, updateUser, createUser, deleteUser, getUsers } from '@/services/auth.service'
import { createFakeToken } from '@/utils/fakeToken'

// session time 60 นาที
const SESSION = 60 * 60 * 1000

export const useAuthStore = defineStore(
  'auth',
  () => {
    // state
    const user = ref(null)
    const accessToken = ref(null)
    const sessionExpireAt = ref(null)
    const loading = ref(false)
    const errMsg = ref('')
    const isAuthenticated = computed(() => {
      return (
        accessToken.value !== null &&
        sessionExpireAt.value !== null &&
        Date.now() < sessionExpireAt.value
      )
    })
    const role = computed(() => user.value?.role ?? null)
    // id ของเรื่องที่ user กด save
    const savedIds = computed(() => (user.value?.animeList ?? []).map(String))
    // ตรวจว่าเรื่องนี้ถูก save ไหม
    const isSaved = (animeId) => savedIds.value.includes(String(animeId))
    // validate
    const validateSession = () => {
      if (!accessToken.value || !sessionExpireAt.value) {
        return false
      }
      if (Date.now() >= sessionExpireAt.value) {
        logOut()
        return false
      }
      return true
    }
    //   startsession
    const startSession = (data) => {
      user.value = data
      sessionExpireAt.value = Date.now() + SESSION
      accessToken.value = createFakeToken(user.value, sessionExpireAt.value)
    }
    //   login
    const logIn = async (username, password) => {
      loading.value = true
      errMsg.value = ''
      try {
        // ตรวจสอบ user
        const res = await getUsers()
        const findUser = res.data.find(
          (item) => item.username === username && item.password === password,
        )
        // ถ้าไม่เจอ
        if (!findUser) {
          throw new Error('Username or password incorrect, Try again.')
        }
        // ถ้าเจอให้เริ่ม session ของ user คนนี้
        startSession(findUser)
        return user.value
      } catch (err) {
        errMsg.value = err.response?.data?.message || err.message || `Can't log in, Try again.`
        throw err
      } finally {
        loading.value = false
      }
    }

    //   new user (ให้เลือกได้ว่าจะสมัครเป็น role อะไร)
    const register = async ({ name, username, password, role }) => {
      loading.value = true
      errMsg.value = ''
      try {
        const res = await getUsers()
        // เช็ค user ซ้ำ
        if (res.data.some((item) => item.username === username)) {
          throw new Error('This username already exist.')
        }
        // สร้าง user
        const { data } = await createUser({
          username,
          name,
          password,
          role,
          animeList: [],
          profileUrl: 'https://media1.tenor.com/m/zCTU9e8SmVMAAAAC/1000-yard-stare-cat-meme.gif',
        })
        startSession(data)
        return user.value
      } catch (err) {
        errMsg.value = err.response?.data?.message || err.message || `Can't register, try again.`
        throw err
      } finally {
        loading.value = false
      }
    }

    //   แก้ไขข้อมูล user
    const updateProfile = async (dataUpdate) => {
      // ถ้ายังไม่ได้ login
      if (!user.value) {
        throw new Error('Please Log-in.')
      }
      // ดึงข้อมูลล่าสุด
      const { data: current } = await getUserById(user.value.id)
      // แก้ข้อมูล
      const { data } = await updateUser(user.value.id, { ...current, ...dataUpdate })
      user.value = data
      accessToken.value = createFakeToken(user.value, sessionExpireAt.value)
      return user.value
    }

    // toggle save/unsave
    const toggleSave = async (animeId) => {
      if (!user.value) {
        throw new Error('Please Log-in.')
      }
      const id = String(animeId)
      // ข้อมูลใหม่ที่จะอัปเดตใน animeList
      const next = isSaved(id) ? savedIds.value.filter((item) => item !== id) : [...savedIds.value, id]
      return updateProfile({animeList: next})
    }

    // logout
    const logOut = () => {
      user.value = null
      accessToken.value = null
      sessionExpireAt.value = null
      errMsg.value = ''
    }
    //   delete account
    const deleteAccount = async () => {
      if (!user.value) {
        throw new Error('Please Log-in')
      }
      await deleteUser(user.value.id)
      logOut()
    }

    //   return
    return {
      user,
      accessToken,
      sessionExpireAt,
      loading,
      errMsg,
      isAuthenticated,
      role,
      savedIds,
      isSaved,
      toggleSave,
      validateSession,
      logIn,
      register,
      updateProfile,
      logOut,
      deleteAccount,
    }
  },
  {
    persist: true,
  },
)
