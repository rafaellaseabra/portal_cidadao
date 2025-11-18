'use client';

import useLogin from "./hooks/useLogin";
import './home.css'

export default function Home() {
  const {form, handleChange} = useLogin();
  return (
    <section>
        <div className="image">
        </div>

        <div className="formulario">
          
          <form action="">
            <div className="logo">
            <img className="logo" src="logo.png" alt="logotipo" />
            <h1><strong>Portal cidadão</strong></h1>
            </div>
            
            <h2 className=' text-2xl font-bold mb-6'>Login</h2>

            <label htmlFor="usuario">Usuário</label>
            <input onChange={handleChange} type="text" name="usuario" placeholder='Digite seu usuário' />

            <label htmlFor="senha">Senha</label>
            <input onChange={handleChange} type="password" name="senha" placeholder="Digite sua senha" />

           <button type='submit'> Entrar </button>
           
                <a href="/registro" className='text-blue-500 hover:underline font-medium m-auto'> Não tem uma conta?  Cadastre-se</a>
         </form>
        </div>
    
      
    </section>
  );
}