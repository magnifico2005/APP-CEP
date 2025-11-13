<template>
  <q-page class="flex flex-center column bg-blue-1">
    <Motion
      :initial="{ opacity: 0, y: 50 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.6 }"
      class="text-center"
    >
      <h4 class="text-primary q-mb-md">Bem-vindo ao APP-CEP</h4>
      <q-btn
        color="primary"
        label="Ir para Página Animada"
        push
        size="lg"
        @click="goToAnimated"
      />
    </Motion>
  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Motion } from '@motionone/vue'

const router = useRouter()
const goToAnimated = () => router.push('/animated')
</script>

<style scoped>
.q-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
}
</style>
