import { allProducts } from "../data/Products";
//import { useState } from "react";
import ProductCard from "./ProductCard";
import {useState} from 'react';

const Products = ()=>{

    const [cart, setCart] = useState([]); //cart inicia como arreglo vacio

    //estado para los mensajes
    //const [message, setMessage] = useState("");      <--------

    const addToCart = (product)=>{
        //la constante va a tener, o el valor ue se pase (porque encontro uno igual) o nada (array vacio, que seria como un false)
        const exists = cart.find(el => el.code === product.code)

        if(exists){
            //añadir mensaje de "producto ya existente"
            return;
        }
        //añadir mensaje de "producto agregado con exito"(???¿¿ 
        setCart([...cart, product])//basicamente setera el carrito con todo lo que ya hay, mas el producto que paso el filtro de no estar en el carrito previamente

    }

    //lógica para eliminar un producto del cart
    const removeProduct = (code) => {

        const newCart = cart.filter(item => item.code !== code);
        //el nuevo array tiene todos los prod ue ta tenia menos el que queremos

        setCart(newCart);
        //añadir el emnsaje de "eliminacion con exito"

    }



    //RETORNO
    return(
    <>
        <h2>Productos</h2>

        <ProductCard product={product} onAdd={addToCart}/>
        {
            allProducts.map( (obj) => (
                <ProductCard key={obj.code} product={obj} onAdd={addToCart} />
            ))
        }

        <section>
            <h2>Carrito</h2>
            {
                <ul>
                    {cart.map()}     
                    <button onClick={removeProduct}>Eliminar Producto</button>
                </ul>
            }
            <h3>Total:</h3>
            <button>Comprar</button>
        </section>
    </>
    )

    //hay que seguir el map de la limea 54 <-------------------------------
    //el total tiene q calcular el total
    //EL BOTON DE COMOPRAR TIENE QUE VACIAR EL CARRITO

}

export default Products;