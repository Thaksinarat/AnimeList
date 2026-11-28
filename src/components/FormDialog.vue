<template>
  <q-dialog
    :model-value="modelValue"
    persistent
    @update:model-value="emit('update:modelValue', $event)"
  >
    <q-card style="width: 480px; max-width: 90vw">
      <!-- header -->
      <q-card-section class="text-h6">
        {{ isEdit ? 'Edit anime' : 'New anime' }}
      </q-card-section>
      <!-- form -->
      <q-form @submit="onSubmit">
        <q-card-section>
          <!-- err -->
          <q-banner v-if="errMsg" rounded class="bg-red-1 text-negative">{{ errMsg }}</q-banner>
          <!-- form input -->
          <!-- name -->
          <q-input
            v-model="form.name"
            label="Anime's name"
            outlined
            lazy-rules
            autofocus
            :rules="[(val) => !!val.trim() || 'Please enter anime name.']"
          />
          <!-- narative -->
          <q-input
            v-model="form.narative"
            label="Narative"
            type="textarea"
            outlined
            autogrow
            lazy-rules
            :rules="[(val) => !!val.trim() || 'Please enter anime narative.']"
          />
          <!-- img -->
          <q-input
            v-model="form.imgUrl"
            label="Image Url"
            outlined
            lazy-rules
            :rules="[
              (val) => /^https?:\/\/.+/i.test(val.trim()) || 'Enter a valid URL (http/https)',
            ]"
          />
          <!-- btn -->
          <q-card-section>
            <q-btn
              flat
              label="Cancel"
              :disable="loading"
              @click="emit('update:modelValue', false)"
            />
            <q-btn
              type="submit"
              unelevated
              color="accent"
              :label="isEdit ? 'Save' : 'Add'"
              :loading="loading"
            />
          </q-card-section>
        </q-card-section>
      </q-form>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { reactive, computed, watch } from 'vue'

// props
const props = defineProps({
  // ใช้ เปิด/ปิด dialog
  modelValue: Boolean,
  // ข้อมูลอนิเมะ
  anime: { type: Object, default: null },
  // ตัวโหลด
  loading: Boolean,
  // errMsg
  errMsg: { type: String, default: '' },
})
// emit
const emit = defineEmits(['update:modelValue', 'submit'])

// เก็บข้อมูลใน form
const form = reactive({ name: '', narative: '', imgUrl: '' })
// แก้ไข?
const isEdit = computed(() => !!props.anime)

// reset form ทุกครั้งเมื่อเปิด dialog
watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      form.name = props.anime?.name ?? ''
      form.narative = props.anime?.narative ?? ''
      form.imgUrl = props.anime?.imgUrl ?? ''
    }
  },
)

const onSubmit = () => {
    emit('submit', {
        name: form.name.trim(),
        narative: form.narative.trim(),
        imgUrl: form.imgUrl.trim(),
    })
}
</script>
