'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from 'sweetalert2';
import api from '../lib/api';

export function useAtendimento(){
    const router = useRouter();
    const[form, setForm]= useState({assunto:'', tipo:''});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm( f => ({...f,[e.target.name]: e.target.value}));

    const handleSubmit =(e:React.FormEvent)=>{
        e.preventDefault();

        const {assunto, tipo} = form;
        api.post('/users/register', {assunto, tipo})
        .then(()=>{
            Swal.fire('Sucesso','Formulário cadastrado com sucesso!','success')
            .then(() => router.push('/'));

            })
            .catch(()=> Swal.fire('Erro','Não foi possível cadastrar o formulário.','error'));
    };
        return{form,handleChange, handleSubmit}

    }