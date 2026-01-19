import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const ProductForm = ({ onAddProduct }) => {
    // Estados locais para controlar o que é digitado nos campos
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault(); // Impede o navegador de recarregar a página
        
        // Criamos o objeto do produto seguindo o modelo que a loja usa
        const newProduct = {
            id: Math.random(), // Gera um ID único provisório
            title: title,
            price: price,
            image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500', // Imagem padrão de arte
            description: 'Material de alta qualidade para pintura em aquarela.'
        };

        onAddProduct(newProduct); // Envia para o App.js

        // Limpa os campos para o próximo cadastro
        setTitle('');
        setPrice('');
    };

    return (
        <form onSubmit={handleSubmit} className="p-fluid p-formgrid grid mb-5 p-4 border-round surface-card shadow-3">
            <div className="field col-12 md:col-5">
                <label className="font-bold">Item de Aquarela</label>
                <InputText 
                    placeholder="Ex: Tinta Azul Cobalto" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    required 
                />
            </div>
            <div className="field col-12 md:col-5">
                <label className="font-bold">Preço (R$)</label>
                <InputText 
                    placeholder="Ex: 45.90" 
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)} 
                    required 
                />
            </div>
            <div className="field col-12 md:col-2 flex align-items-end">
                <Button type="submit" label="Cadastrar" icon="pi pi-check" className="p-button-help" />
            </div>
        </form>
    );
};

export default ProductForm;