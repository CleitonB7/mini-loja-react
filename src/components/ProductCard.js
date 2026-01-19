import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

  function ProductCard({ product }) {

    // Definimos como será o topo do card (a imagem do produto)
    console.log(product.image);

    const header = (
        <img 
            alt={product.title} 
            src={product.image} 
            style={{ height: '200px', objectFit: 'cover' }} 
            className="w-full border-round-top" 
        />
    );

    return (
        // O Card do PrimeReact já traz bordas e sombras prontas
        <Card 
            title={product.title.substring(0, 20)} 
            subTitle={`R$ ${product.price}`} 
            header={header} 
            className="h-full shadow-2 hover:shadow-5 transition-duration-300"
        >
            <p className="m-0 text-600 text-sm">
                {product.description}
            </p>
            <Button 
                label="Ver Detalhes" 
                icon="pi pi-search" 
                className="w-full mt-3 p-button-outlined p-button-help" 
            />
        </Card>
    );
};

export default ProductCard;
