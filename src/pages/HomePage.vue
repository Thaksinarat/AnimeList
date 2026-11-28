<!-- แสดงรายการรายชื่อที่ admin เพิ่ม -->
<template>
  <div class="q-pa-md">
    <!-- header -->
    <div class="text-h5 text-weight-bold">All our anime</div>
    <div class="text-subtitle1">Here is anime in our site! let's have fun.</div>
    <!-- lists -->
    <AnimeList></AnimeList>
  </div>
</template>

<script setup>
import AnimeList from '@/components/AnimeList.vue'
</script>
