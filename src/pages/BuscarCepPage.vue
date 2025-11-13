<template>
  <q-page class="flex flex-center column bg-blue-1 q-pa-lg">
    <q-card class="q-pa-lg shadow-4" style="max-width: 500px; width: 100%;">
      <q-card-section class="text-center">
        <div class="text-h5 text-primary q-mb-sm">Busca de Endereço por CEP</div>
        <div class="text-subtitle2 text-grey">Consome a API local (http://localhost:3000)</div>
      </q-card-section>

      <q-separator spaced />

      <!-- Campo de busca -->
      <q-card-section>
        <q-input
          v-model="cep"
          label="Digite o CEP"
          mask="#####-###"
          outlined
          color="primary"
          clearable
          @keyup.enter="buscar"
        >
          <template #append>
            <q-btn
              flat
              rounded
              color="primary"
              icon="search"
              
              @click="buscar"
              no-caps
            >
            Pesquisar <br> CEP
            </q-btn>
          </template>
          
        </q-input>
      </q-card-section>

      <!-- Resultado -->
      <q-slide-transition>
        <q-card-section v-if="endereco">
          <div v-if="loading" class="text-center q-my-md">
            <q-spinner color="primary" size="40px" />
          </div>

          <div v-else>
            <q-list bordered separator class="rounded-borders">
              <q-item>
                <q-item-section>
                  <q-item-label overline>Logradouro</q-item-label>
                  <q-item-label>{{ endereco.logradouro || '—' }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section>
                  <q-item-label overline>Bairro</q-item-label>
                  <q-item-label>{{ endereco.bairro || '—' }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section>
                  <q-item-label overline>Cidade</q-item-label>
                  <q-item-label>{{ endereco.cidade || '—' }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section>
                  <q-item-label overline>UF</q-item-label>
                  <q-item-label>{{ endereco.uf || '—' }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </div>
        </q-card-section>
      </q-slide-transition>

      <q-separator spaced />

      <q-card-actions align="center">
        <q-btn
          v-if="endereco"
          label="Limpar"
          color="secondary"
          flat
          @click="limpar"
        />
      </q-card-actions>


    
    <q-separator></q-separator>
    <q-card-section>
            <q-btn
          
          label="Voltar"
          color="secondary"
          flat
          @click="$router.push('/')"
        />
        </q-card-section>
    </q-card>
     

  </q-page>
</template>

<script setup>
import { useCepStore } from 'stores/cepStore'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const cepStore = useCepStore()
const { cep, endereco, loading } = storeToRefs(cepStore)

const buscar = async () => {
  if (!cep.value) {
    $q.notify({ message: 'Informe um CEP válido', color: 'negative' })
    return
  }
  try {
    await cepStore.buscarPorCep(cep.value)
    
  } catch {
    $q.notify({ message: 'CEP não encontrado', color: 'negative' })
  }
 
}


function limpar(){
cep.value= '',
endereco.value= ''

}

</script>


<style scoped>
.q-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
}

.fade-enter-active,.fade-leave-active{ transition:opacity .2s ease }
.fade-enter-from,.fade-leave-to{ opacity:0 }
</style>
