import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useBreakpoints, breakpointsTailwind } from '@vueuse/core'

const useUserStore = defineStore('userStore', () => {
  const breakpoints = useBreakpoints(breakpointsTailwind)
  const isMobile = breakpoints.smaller('lg')

  return {
    isMobile,
    userInfo: ref(localStorage.getItem('token'))
  }
})

export default useUserStore
