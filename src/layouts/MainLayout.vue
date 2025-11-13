<template>
  <q-layout view="lHh Lpr lFf">

  <div class="row">
  <q-btn color="indigo" label="Botao" no-caps/>
  </div>
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> APP-CEP </q-toolbar-title>

        <div>APP_CEP Versão 1.0</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
    <q-img src="~/assets/logo.png" alt="CEP"/>
      <q-list>
        <q-item-label class="text-center " header> Menu</q-item-label>

        <EssentialLink v-for="link in linksList" :key="link.title" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view :key="$route.fullPath" />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import EssentialLink from 'components/EssentialLink.vue'

const linksList = [
  {
    title: 'Teste',
    caption: 'Página teste',
    icon: 'school',
    link: '#/test',
  },
  {
    title: 'Buscar CEP',
    caption: 'Pesquisar CEP',
    icon: 'search',
    link: '#/busca-cep',
  },
  {
    title: 'Buscar Endereço',
    caption: 'Pesquisar Endereço',
    icon: 'search',
    link: '#/busca-endereco',
  },
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style>
.q-header{
  background-color: black;

}
.q-drawer{
  background-color: black;
  color: aliceblue;
  padding-top: 2%;

}
.q-img{
  width: 250px;
  margin-left: 8%;
  border-radius: 10%;
}
.q-page-container{
  background-color: aqua;
}
</style>
