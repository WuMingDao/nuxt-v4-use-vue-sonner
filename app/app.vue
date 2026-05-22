<template>
  <div>
    <Toaster richColors />
     <button @click="() => $toast.info('Event has been created')
">
    Give me a toast
  </button>
  </div>
</template>

<script setup lang="ts">
const { $toast } = useNuxtApp()

const promise = () => new Promise((resolve) => setTimeout(resolve, 2000));

</script>
