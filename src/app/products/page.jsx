

import ProductsClient from '@/components/ProductClient'
import { getProducts } from '@/lib/db'


const Products =async () => {
    const productsData =  await getProducts()
   
   

   
  return (
   <ProductsClient initialProducts={productsData} />
  )
}

export default Products