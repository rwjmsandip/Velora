

export async function fetchData() {
    try {
        let response = await fetch("https://fakestoreapi.com/products")
        response = await response.json()
        let products = JSON.stringify(response)
        localStorage.setItem("products", products)
    } catch (error) {
        console.log(error);
    }
}