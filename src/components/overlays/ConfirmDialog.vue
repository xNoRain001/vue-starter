<template>
  <UDrawer v-if="isMobile" :title="title" :description="description">
    <template #footer>
      <UButton
        label="取消"
        color="neutral"
        class="justify-center"
        @click="emits('close', false)"
      />
      <UButton
        label="确认"
        class="justify-center"
        @click="emits('close', true)"
      />
    </template>
  </UDrawer>
  <UModal
    v-else
    :title="title"
    :description="description"
    :dismissible="false"
    :ui="{ footer: 'justify-end' }"
  >
    <template #footer>
      <UButton label="取消" color="neutral" @click="emits('close', false)" />
      <UButton label="确认" @click="emits('close', true)" />
    </template>
  </UModal>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { storeToRefs } from 'pinia'

export type ConfirmDialogProps = {
  title: string
  description?: string
}

defineProps<ConfirmDialogProps>()
const emits = defineEmits<{ close: [value: boolean] }>()
const { isMobile } = storeToRefs(useUserStore())
</script>
