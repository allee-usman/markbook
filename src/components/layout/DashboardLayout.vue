<script setup>
import SideBar from '@/components/SideBar.vue'
</script>

<template>
  <div
    class="dashboard h-screen flex overflow-hidden bg-white dark:bg-gray-900"
  >
    <!-- Sidebar -->
    <SideBar />

    <!-- Right Content -->
    <div class="main-layout flex-1 flex flex-col min-w-0">
      <!-- Header -->
      <!-- Page Content -->
      <div class="page-content flex-1 overflow-auto">
        <router-view />
      </div>
    </div>
  </div>
</template>
