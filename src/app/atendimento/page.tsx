'use client';
import { useAtendimento}  from '../hooks/useAtendimento';
import "./Atendimento.css";

export default function Atendimento(){
   
    const { form, handleChange, handleSubmit } = useAtendimento(); 

    return(
       
        <section> 

        <header>
        <nav className="menu">
        <div className="logo-titulo">
          <img className='img' src="logo.png" alt="logo" />
          <h1 className="Titulo">Portal cidadão</h1></div>

        <div className="secoes">
          <a className="um" href="#">Novidades</a>

          <a className="dois" href="#">Serviços</a>
          <a className='tres' href="#">Suporte</a>
          <button className="btn1">Login</button>
        </div>

      </nav>
      </header>
            

            <div className="caixa">
                <h1 className="titulo">Central de Atendimento</h1>

                <div className="container">
                    <div className="image">
                            <img src="/aten.png" alt="imagem atendente" />
                    </div>

                    <div className="form-column">
                        <div className="form-card">
                            <h2>Abrir solicitação para?</h2>
                            
                            
                            <form onSubmit={handleSubmit}> 
                             
                              
                                
                                <div className="select">
                                 
                                    <select 
                                        name="tipo" 
                                        
                                        value={form.tipo}
                                        className="form-select"
                                    >
                                        <option value="" disabled>Selecione a opção</option>
                                        <option value="duvida">Dúvida</option>
                                        <option value="sugestao">Sugestão</option>
                                        <option value="reclamacao">Reclamação</option>
                                    </select>
                                   <input 
                                    onChange={handleChange} 
                                    name="assunto"
                                    value={form.assunto}
                                    type="text" 
                                    placeholder="Assunto" 
                                    className="form-input"
                                />

                                </div>
                            
                                <a href="/registro" className='text-blue-900 hover:underline font-medium m-auto'>Não enviou sua mensagem? <strong>Cadastre-se</strong> </a>
                                
                                <button type="submit" className="submit-button">Enviar</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}