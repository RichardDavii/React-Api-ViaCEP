import { useState } from 'react'
import "./App.css"
import conexao from './assets/api'
import type { Cep } from './Cep'


function App() {
  const [cep, setCep] = useState<string>("")
  const [endereco, setEndereco] = useState<Cep | null>(null)
  const [erro, setErro] = useState<string>("")

  async function buscarCep() {
    try {
      setErro("")
      const response = await conexao.get<Cep>(`ws/${cep}/json`)
      setEndereco(response.data)
    }
    catch {
      setErro("Cep inválido")
      setEndereco(null)
    }
  }


  return (
    <div className="cep-container">
      <h2 className="cep-title">Consulta de CEP</h2>

      <div className="cep-form">
        <input
          type="text"
          value={cep}
          onChange={e => setCep(e.target.value)}
          placeholder="Digite um CEP"
          className="cep-input"
        />

        <button
          onClick={buscarCep}
          className="cep-button"
        >
          Pesquisar
        </button>
      </div>

      {erro && (
        <p className="cep-error">
          {erro}
        </p>
      )}

      {endereco && (
        <div className="cep-result">
          <p className="cep-item">
            <strong>Rua:</strong> {endereco.logradouro}
          </p>
          <p className="cep-item">
            <strong>Bairro:</strong> {endereco.bairro}
          </p>
          <p className="cep-item">
            <strong>Cidade:</strong> {endereco.localidade}
          </p>
          <p className="cep-item">
            <strong>UF:</strong> {endereco.uf}
          </p>
        </div>
      )}
    </div>

  )
}

export default App
