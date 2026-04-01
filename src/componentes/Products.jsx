import { allProducts } from "../data/Products";
//import { useState } from "react";
import ProductCard from "./ProductCard";
import {useState} from 'react';

const Products = ()=>{

    const [cart, setCart] = useState([]); //cart inicia como arreglo vacio

    //estado para los mensajes
    const [message, setMessage] = useState("Carrito vacío");

    const addToCart = (product)=>{
        //la constante va a tener, o el valor que se pase (porque encontro uno igual) o nada (array vacio, que seria como un false)
        const exists = cart.find(el => el.code === product.code)

        if(exists){
            setMessage("El producto "+ product.name +" ya está en el carrito")
            return;
        }
        //añadir mensaje de "producto agregado con exito"(???¿¿ 
        setCart([...cart, product])//basicamente setea el carrito con todo lo que ya hay, mas el producto que paso el filtro de no estar en el carrito previamente
        setMessage("El producto "+ product.name +" fue agregado con éxito")
    }

    //lógica para eliminar un producto del cart
    const removeProduct = (code) => {

        const newCart = cart.filter(item => item.code !== code);
        //el nuevo array tiene todos los prod que ya tenia menos el que queremos

        setCart(newCart);
        //acá podría detallar el producto si en vez de recibir code recibiera
        //product, después lo agrego.


        if (newCart.length === 0){
            setMessage("Carrito vacío") //acá evito que se renderice "prod eliminado" cuando se borran todos.
        }
        else{
            setMessage("Producto eliminado")
        }       
    }

    //para acumular los valores de los productos en el carrito
    const total = cart.reduce((acumulador, prod) =>{
        return acumulador + prod.price,0
    }, 0)

    //para manejar el evento de compra (solo borra el carrito)
    const handleBuy = () =>{
        setCart([]);
        setMessage("Compra realizada");
    }

    //RETORNO
    return(
    <>
        <h2>Productos</h2>

        {
            allProducts.map( (obj) => (
                <ProductCard key={obj.code} product={obj} onAdd={addToCart} />
            ))
        }
        
        <section>
            <h2>Carrito</h2>
            {
                <>
                {message && <p>{message}</p>}

                
                <ul>
                    {cart.map( (prod) =>(
                        <li
                            key={prod.code}>
                            {prod.name}: ${prod.price} 

                            <button onClick={()=> removeProduct(prod.code)} >
                                Eliminar Producto
                            </button>
                        </li>

                    ) )}     

                </ul>
                </>
            }
            <h3>Total: ${total}</h3>
            <button onClick={handleBuy}>Comprar</button>
        </section>
    </>
    )

    /*
    respecto a "{message && <p>{message}</p>}"
    Es como una forma práctica de renderizar con el operador &&
    Es false solamente si message vale "", es decir, false.
    */


    //el total tiene q calcular el total
    //EL BOTON DE COMOPRAR TIENE QUE VACIAR EL CARRITO

}

export default Products;