export async function getProducts() {
    const res = await fetch('http://localhost:3000/products')
    const productsData = await res.json()
    return productsData
}