export default function Home({ products }) {

    return (
        <div style={{padding:"40px"}}>

            <h1>Marketplace</h1>

            {products.map((product) => (
                <div key={product.id} style={{border:"1px solid #ccc", padding:"10px", margin:"10px"}}>
                    <h2>{product.name}</h2>
                    <p>Price: {product.price}</p>
                    <p>{product.description}</p>
                </div>
            ))}

        </div>
    );
}