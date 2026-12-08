import { useState } from "react";

import Perfil from "./components/Perfil";
import ReposList from "./components/RepoList";


function App() {
  const [nomeUsuario, setNomeUsuario] = useState('');

  return (
    <>
      <label className="label-perfil" htmlFor="usuario-github">Insira o nome de usuário do GitHub:</label>
      <input
        id="usuario-github"
        className="input-perfil"
        type="text"
        value={nomeUsuario}
        onChange={(e) => setNomeUsuario(e.target.value.trim())}
        placeholder="Nome do usuário"
      />

      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario} />
        </>
      )}
    </>
  )
}

export default App
