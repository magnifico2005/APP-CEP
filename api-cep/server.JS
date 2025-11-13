import express from 'express'
import axios from 'axios'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

// Rota principal
app.get('/', (req, res) => {
  res.json({ message: 'API CEP ativa 🚀' })
})

// Rota para buscar endereço por CEP
app.get('/api/cep/:cep', async (req, res) => {
  try {
    const { cep } = req.params
    const cleanCep = cep.replace(/\D/g, '')

    if (cleanCep.length !== 8) {
      return res.status(400).json({ error: 'CEP inválido. Deve conter 8 dígitos.' })
    }

    const { data } = await axios.get(`https://viacep.com.br/ws/${cleanCep}/json/`)

    if (data.erro) {
      return res.status(404).json({ error: 'CEP não encontrado.' })
    }

    const endereco = {
      cep: data.cep,
      logradouro: data.logradouro,
      complemento: data.complemento,
      bairro: data.bairro,
      cidade: data.localidade,
      uf: data.uf,
      ibge: data.ibge,
      ddd: data.ddd,
    }

    res.json(endereco)
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar o CEP.' })
  }
})


// Busca por endereço (UF, cidade, logradouro)
app.get('/api/endereco', async (req, res) => {
  try {
    const { uf, cidade, logradouro } = req.query

    if (!uf || !cidade || !logradouro) {
      return res.status(400).json({ error: 'Informe UF, cidade e logradouro.' })
    }

    const url = `https://viacep.com.br/ws/${uf}/${encodeURIComponent(cidade)}/${encodeURIComponent(logradouro)}/json/`
    const { data } = await axios.get(url)

    if (!data || data.length === 0 || data.erro) {
      return res.status(404).json({ error: 'Endereço não encontrado.' })
    }

    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Erro ao consultar o endereço.' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`✅ Servidor rodando em http://localhost:${PORT}`))
