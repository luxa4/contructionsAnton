import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const isNavOpen = ref(false)
  const isContactFormSubmitted = ref(false)

  const isNavOpenComputed = computed({
    get: () => isNavOpen.value,
    set: (v: boolean) => {
      isNavOpen.value = v
    },
  })

  function toggleNav() {
    isNavOpen.value = !isNavOpen.value
  }

  function closeNav() {
    isNavOpen.value = false
  }

  function setContactFormSubmitted(value: boolean) {
    isContactFormSubmitted.value = value
  }

  return {
    isNavOpen: isNavOpenComputed,
    isContactFormSubmitted: computed(() => isContactFormSubmitted.value),
    toggleNav,
    closeNav,
    setContactFormSubmitted,
  }
})
