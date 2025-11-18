'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from 'sweetalert2';


export function useRegistro(){
    const router = useRouter();
    const[form, setForm]= useState({NomeCompleto: "", Telefone: "", usuario:"", senha:"", confirmeSenha:""});

    /*if(form.senha !== form.confirmeSenha){
        alert (' As senhas não são iguais')
    }*/

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm( f => ({...f,[e.target.name]: e.target.value}));

    const handleRegister =(e:React.FormEvent)=>{
        e.preventDefault();

        const {NomeCompleto, Telefone, usuario, senha, confirmeSenha} = form;
       /* api.post('/users/register', {primeiroNome, segundoNome, usuario, email, senha, confirmeSenha})
        .then(()=>{
            Swal.fire('Sucesso','Usuário cadastro com sucesso!','success')
            .then(() => router.push('/'));

            })
            .catch(()=> Swal.fire('Erro','Não foi possível cadastrar o usuário.','error'));*/
    };
        return{form,handleChange, handleRegister}

    }