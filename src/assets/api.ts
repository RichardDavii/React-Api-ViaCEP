import axios from "axios";

const conexao = axios.create(
    { baseURL: 'https://viacep.com.br/' });

export default conexao

