"use client"
import ProductCard from '@/components/ProductCard'
import React, { useState } from 'react'

const ProductsClient = ({ initialProducts }) => {
  const [productsList, setProductsList] = useState(initialProducts)

  const handleDelete = (id) => {
    setProductsList(prev => prev.filter(p => p.id !== id))
  }

  const handleEdit = (updatedProduct) => {
  setProductsList(prev =>
    prev.map(p =>
      p.id === updatedProduct.id ? updatedProduct : p
    )
  )
}

  return (
    <div>
      <h1 className='flex justify-center mt-6 mb-7 text-2xl font-semibold'>
        Products
      </h1>

      <ul className='grid grid-cols-1 lg:grid-cols-4 gap-4 p-4'>
        {productsList.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </ul>
    </div>
  )
}

export default ProductsClient