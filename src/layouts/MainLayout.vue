<template>
  <q-layout view="hHh lpR fFf">
    <q-header class="bg-primary text-white" height-hint="98">
      <q-toolbar>
        <q-toolbar-title>
          {{ title }}
        </q-toolbar-title>
        <!-- ถ้า login แล้ว -->
        <q-btn v-if="isLoggedIn" flat no-caps to="/setting">
          <div class="q-gutter-xs">
            <q-badge v-if="isAdmin" color="green" label="Admin"></q-badge>
            <span class="q-mr-sm">{{ authStore.user?.name }}</span>
          </div>
          <q-avatar size="32px">
            <img :src="authStore.user?.profileUrl" alt="profile" />
          </q-avatar>
        </q-btn>

        <!-- ถ้ายังไม่ login -->
        <template v-else>
          <q-btn flat no-caps label="Log in" to="/log-in" />
          <q-btn
            unelevated
            no-caps
            color="accent"
            label="Register"
            to="/register"
            class="q-ml-sm"
          />
        </template>
      </q-toolbar>

      <!-- เมนู -->
      <q-tabs align="left">
        <!-- รายการอนิเมะ -->
        <q-route-tab to="/" label="Anime list" />
        <!-- ค้นหาอนิเมะ -->
        <q-route-tab to="/explore" label="explore" />
        <!-- เมนูเฉพาะ admin -->
        <q-route-tab v-if="isAdmin" to="/admin" label="Manage" />
      </q-tabs>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'

const title = import.meta.env.QCLI_APP_TITLE
const authStore = useAuthStore()

const isLoggedIn = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => isLoggedIn.value && authStore.role === 'admin')
</script>
