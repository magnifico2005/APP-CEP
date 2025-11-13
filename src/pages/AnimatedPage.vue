<template>
  <q-page class="flex flex-center column bg-deep-purple-1">
    <transition name="fade-scale" appear>
      <div key="animated" class="text-center">
        <h4 class="text-deep-purple-8 q-mb-lg">Página com Animação</h4>
        <q-btn
          color="deep-purple-8"
          glossy
          icon="arrow_back"
          label="Voltar"
          size="lg"
          @click="goBack"
        />
      </div>
    </transition>
  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goBack = () => router.push('/')
</script>

<style scoped>
.q-page {
  min-height: 100vh;
  background: linear-gradient(145deg, #ede7f6, #d1c4e9);
}

/* Efeito de animação */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.6s ease;
}
.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
