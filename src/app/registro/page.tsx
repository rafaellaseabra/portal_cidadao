'use client';
import { useRegistro } from '../hooks/useRegistro';
import './Registro.css';

export default function Registro() {
    const{form,handleChange} = useRegistro();
  return (
    <section>
      <div className="formulario">

        <form>
            <div className="logo">
            <img className="logo" src="logo.png" alt="logotipo" />
            <h1><strong>Portal cidadão</strong></h1>
            </div>

            <h1 className="text-2xl font-bold mb-6">Cadastro</h1>

           <div className="conteiner-inputs">

            
            <div className="cont-input">
              <input onChange= {handleChange}type="text" name="NomeCompleto" placeholder="Nome completo" />
              <input onChange= {handleChange} type="text" name="Telefone" placeholder="Telefone" />
            </div>

            
            <input onChange= {handleChange} type="text" name="usuario" placeholder="Usuário (Username)" />

            
            <div className="cont-input">
              <input onChange= {handleChange} type="password" name="senha" placeholder="Senha" />
              <input onChange= {handleChange} type="password" name="confirmeSenha" placeholder="Confirme Senha" />
            </div>

            
             <a href="/" className='text-gray-900 hover:underline font-medium m-auto'> Já tem um <strong>Cadastro?</strong>  Vá para Login</a>

          </div>
        <button type="submit">     Entrar   </button>
        </form>
      </div>
      <div className='image'></div>
    </section>
  );
}
