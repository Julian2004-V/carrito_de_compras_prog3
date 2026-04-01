const ProductCard = ({product, onAdd}) => {


    return(
        <>
        <h1>
            {product.name} 
            {"$"+product.price}
        </h1>
        <p>Disponible: {product.isAvaiable ? "Si" : "No"}</p>
        
        <button 
            onClick={()=>onAdd(product)}
            disabled={!product.isAvaiable}
            
            
        >Agregar al carrito</button>
        </>
    )

}

export default ProductCard;
