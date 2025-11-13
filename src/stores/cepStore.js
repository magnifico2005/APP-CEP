import { defineStore } from 'pinia'
import axios from 'axios'

export const useCepStore = defineStore('cep', {
  state: () => ({
    cep: '',
    endereco: null,
    enderecos: [],
    loading: false
  }),

  actions: {
    async buscarPorCep(cep) {
      this.loading = true
      try {
        const { data } = await axios.get(`http://localhost:3000/api/cep/${cep}`)
        this.endereco = data
      } catch (error) {
        console.error('Erro ao buscar CEP:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    async buscarPorEndereco(uf, cidade, logradouro) {
      this.loading = true
      try {
        const { data } = await axios.get('http://localhost:3000/api/endereco', {
          params: { uf, cidade, logradouro }
        })
        this.enderecos = Array.isArray(data) ? data : [data]
      } catch (error) {
        console.error('Erro ao buscar endereço:', error)
        throw error
      } finally {
        this.loading = false
      }
    },

    limpar() {
      this.cep = ''
      this.endereco = null
      this.enderecos = []
    }
  }
})
  