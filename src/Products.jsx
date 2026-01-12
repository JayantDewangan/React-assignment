import useFetch from "./useFetch"
import "./Products.css"

function Products(){

    const { data: products, loading, error, } = useFetch("https://api.escuelajs.co/api/v1/products")

    if(loading){
        return <div className="status">Loading Products...</div>
    }

    if(error){
        return <div className="status error">Error: {error}</div>
    }

    return(
        <>
            <div className="container">
                <h1>Products</h1>
                <div className="grid">
                    {
                        products?.map((product)=>(
                            <div className="card" key={product.id}>
                                <img src={product.images?.[0]} alt={product.title} onError={(e)=>{
                                    e.target.src = "https://lavalamp.com/wp-content/uploads/2016/07/placeholder-600x600.png";
                                }}/>
                                <h3 className="title">{product.title}</h3>
                                <p className="price">${product.price}</p>
                                <p className="description">{product.description}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Products