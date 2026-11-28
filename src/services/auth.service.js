import { api } from "@/boot/axios";

// get ข้อมูล user ทั้งหมด
export const getUsers = () => {
    return api.get('/users')
}

// get ข้อมูล user ด้วย  id
export const getUserById = (id) => {
    return api.get(`/users/${id}`)
}

// put อัปเดตข้อมูลผู้ใช้ 
export const updateUser = (id, userData) => {
    return api.put(`/users/${id}`, userData)
}

// post สมัครสมาชิก
export const createUser = (userData) => {
    return api.post('/users', userData)
}

// delete ลบบัญชี
export const deleteUser = (id) => {
    return api.delete(`/users/${id}`)
}