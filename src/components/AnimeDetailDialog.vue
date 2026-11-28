<template>
  <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
    <q-card v-if="anime" style="width: 560px; max-width: 92vw">
      <!-- รูป -->
      <q-img :src="anime.imgUrl" :ratio="16 / 9">
        <template #error>
          <div class="absolute-full flex flex-center bg-grey-3 text-grey">No image</div>
        </template>
      </q-img>

      <!-- ชื่อ + ผู้สร้าง -->
      <q-card-section>
        <div class="text-h5 text-weight-bold">{{ anime.name }}</div>
        <div class="text-caption text-grey">Create by : {{ anime.createBy }}</div>
      </q-card-section>

      <!-- เนื้อเรื่องย่อ -->
      <q-card-section class="q-pt-none scroll" style="max-height: 40vh; white-space: pre-line">
        {{ anime.narative }}
      </q-card-section>

      <q-card-section v-if="errMsg" class="q-pt-none">
        <q-banner rounded class="bg-red-1 text-negative">{{ errMsg }}</q-banner>
      </q-card-section>

      <q-card-section align="right">
        <q-btn flat label="cancel" v-close-popup />
      </q-card-section>
      <q-separator />
    </q-card>
  </q-dialog>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  // เปิด/ปิด
  modelValue: Boolean,
  //   เรื่องที่เลือก
  anime: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue'])

watch(
  () => props.modelValue,
)
</script>
