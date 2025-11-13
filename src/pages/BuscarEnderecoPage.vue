<template>
  <q-page class="flex flex-center column bg-blue-1 q-pa-lg">
    <q-card class="q-pa-lg shadow-4" style="max-width: 600px; width: 100%;">
      <q-card-section class="text-center">
        <div class="text-h5 text-primary q-mb-sm">Buscar CEP por Endereço</div>
        <div class="text-subtitle2 text-grey">
          Digite UF, cidade e logradouro
        </div>
      </q-card-section>

      <q-separator spaced />

      <!-- Campos -->
      <q-card-section class="q-gutter-md" @keyup.enter="buscarEndereco">
        <q-input v-model="uf" label="UF" maxlength="2" outlined color="primary" />
        <q-input v-model="cidade" label="Cidade" outlined color="primary" />
        <q-input v-model="logradouro" label="Logradouro" outlined color="primary"   />

        <q-btn
          color="primary"
          label="Buscar"
          icon="search"
          class="full-width q-mt-md"
          @click="buscarEndereco"
          
        />
      </q-card-section>

      <q-separator spaced />

      <!-- Resultados -->
      <q-card-section v-if="enderecos.length">
        <div class="text-subtitle2 q-mb-md text-center">
          {{ enderecos.length }} resultado(s) encontrado(s)
        </div>
        <q-list bordered separator>
          <q-item v-for="(item, i) in enderecos" :key="i">
            <q-item-section>
              <q-item-label overline>{{ item.cep }}</q-item-label>
              <q-item-label>{{ item.logradouro }}</q-item-label>
              <q-item-label caption>{{ item.bairro }} — {{ item.localidade }}/{{ item.uf }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>

      <!-- Nenhum resultado -->
      <q-card-section v-else-if="buscou && !loading && !enderecos.length" class="text-center">
        <q-icon name="search_off" size="40px" color="grey" />
        <div class="text-grey q-mt-sm">Nenhum endereço encontrado</div>
      </q-card-section>

      <div v-if="loading" class="q-my-md text-center">
        <q-spinner color="primary" size="40px" />
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const uf = ref('')
const cidade = ref('')
const logradouro = ref('')
const enderecos = ref([])
const loading = ref(false)
const buscou = ref(false)

const buscarEndereco = async () => {
  if (!uf.value || !cidade.value || !logradouro.value) {
    $q.notify({
      message: 'Preencha todos os campos (UF, cidade e logradouro)',
      color: 'negative',
      position: 'top'
    })
    return
  }

  loading.value = true
  buscou.value = true
  enderecos.value = []

  try {
    const { data } = await axios.get('http://localhost:3000/api/endereco', {
      params: {
        uf: uf.value.trim(),
        cidade: cidade.value.trim(),
        logradouro: logradouro.value.trim()
      }
    })
    enderecos.value = Array.isArray(data) ? data : [data]
  } catch (error) {
    $q.notify({
      message: error.response?.data?.error || 'Erro ao buscar endereço',
      color: 'negative',
      position: 'top'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.q-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
}
</style>
