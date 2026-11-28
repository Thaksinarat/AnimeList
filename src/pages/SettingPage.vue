<template>
  <div class="q-pa-md">
    <!-- profile -->
    <div>
      <div class="text-h5 text-weight-bold">Profile & Setting</div>
      <div class="text-subtitle1">Manage you profile and setting.</div>
      <ShowProfile></ShowProfile>
    </div>
    <!-- Save list -->
    <div class="q-mt-xl">
      <div class="text-h5 text-weight-bold">Save list</div>
      <div class="text-subtitle1">Show saved anime list.</div>
      <SavedList></SavedList>
    </div>
    <!-- Danger zone -->
    <div class="q-mt-xl">
      <div class="text-h5 text-weight-bold">Account manage</div>
      <div class="text-subtitle1">Log out & Delete Account.</div>
      <DangerZone></DangerZone>
    </div>
  </div>
</template>
<script setup>
import ShowProfile from '@/components/ShowProfile.vue'
import SavedList from '@/components/SavedList.vue'
import DangerZone from '@/components/DangerZone.vue';
</script>
