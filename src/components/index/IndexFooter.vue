<template>
  <div class="bg-default border-t-default fixed bottom-0 h-16 w-full border-t">
    <UTabs
      ref="tabsRef"
      v-model="activeTab"
      variant="link"
      :ui="{
        list: 'flex justify-evenly border-none',
        indicator: 'hidden',
        trigger: 'flex flex-col text-xs'
      }"
      :content="false"
      :items="footerNavs"
    >
    </UTabs>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const footerNavs = [
  {
    label: '大厅',
    icon: 'lucide:house',
    value: '/'
  },
  {
    label: '广场',
    icon: 'lucide:aperture',
    value: '/playground'
  }
]
const route = useRoute()
const router = useRouter()
const activeTab = computed({
  get() {
    return route.path
  },
  set(tab) {
    router.push(tab)
  }
})
</script>
