import React, { useEffect } from 'react';
import axios from 'axios'; // Importamos o Axios para falar com o servidor
import ProductCard from './ProductCard';

const ProductList = ({ products, setProducts }) => {
    
    // O useEffect com [] vazio roda apenas UMA vez quando o site abre
    useEffect(() => {
        // Buscamos 8 produtos da API para não abrir a loja vazia
        axios.get('https://fakestoreapi.com/products?limit=8')
            .then(res => {
                // Atualizamos o estado com os dados que chegaram
                setProducts(res.data);
            })
            .catch(err => {
                console.error("Erro ao conectar com a API", err);
            });
    }, [setProducts]);

    return (
        // 'grid' ativa o sistema de colunas do PrimeFlex
        <div className="grid">
            {products.map(item => (
                // Responsividade: 1 coluna no celular, 2 no tablet, 4 no PC
                <div key={item.id} className="col-12 md:col-6 lg:col-3">
                    <ProductCard product={item} />
                </div>
            ))}
        </div>
    );
};

export default ProductList;
