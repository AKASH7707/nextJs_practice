export default async function Products() {

    let apiResponse = await fetch("https://dummyjson.com/products");
    let {products} = await apiResponse.json();


    return(
        <>
            {
                products?.map((eachProduct: any, index : number) => (
                    <div key={index}>
                        <h2>{eachProduct.title}</h2>
                        <img src={eachProduct.thumbnail} alt="Images" />
                    </div>
                ))
            }
        </>
    )
}