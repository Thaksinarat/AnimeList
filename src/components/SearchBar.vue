<!-- ช่องค้นหา -->
<template>
  <div class="q-mt-md">
    <q-input
      rounded
      standout
      outlined
      v-model="text"
      placeholder="Search anime name..."
      input-class="text-right"
      class="q-ml-md"
    >
      <template #append>
        <q-icon v-if="text === ''" name="search" />
        <q-icon v-else name="clear" class="cursor-pointer" @click="text = ''" />
      </template>
    </q-input>
  </div>
</template>

<script setup>
const text = defineModel({ type: String, default: '' })
</script>