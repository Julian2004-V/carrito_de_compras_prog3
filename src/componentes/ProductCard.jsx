const ProductCard = ({product, onAdd}) => {


    return(
        <>
        <h1>
            {product.name} 
            {"$"+product.price}
        </h1>
        <p>Disponible: {product.isAvailable ? "Si" : "No"}</p>
        
        <button 
            onClick={()=>onAdd(product)}
            disabled={!product.isAvailable}
            
        >Agregar al carrito</button>
        </>
    )

}

export default ProductCard;
