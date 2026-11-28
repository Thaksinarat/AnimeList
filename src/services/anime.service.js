import { api } from "@/boot/axios";

// ดึงข้อมูลเรื่องทั้งหมด
export const getAnimes = () => {
    return api.get('/animes')
}

// ดึงข้อมูลแต่ละ id
export const getAnimeById = (id) => {
    return api.get(`/animes/${id}`)
}

// สร้างข้อมูลใหม่
export const createAnime = (data) => {
    return api.post('/animes', data)
}

// แก้ไขข้อมูล
export const updateAnime = (id, updateData) => {
    return api.put(`/animes/${id}`, updateData)
}

// ลบข้อมูล
export const deleteAnime = (id) => {
    return api.delete(`/animes/${id}`)
}