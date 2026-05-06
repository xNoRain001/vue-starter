<template>
  <UDashboardPanel id="home">
    <template #header>
      <IndexHeader />
    </template>
    <template #body>
      <IndexBody />
    </template>
    <template v-if="isMobile" #footer>
      <div class="h-16"></div>
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store'
import { storeToRefs } from 'pinia'

const { isMobile } = storeToRefs(useUserStore())
</script>
