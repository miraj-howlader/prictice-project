"use client"
import { Delete, Edit } from 'lucide-react'
import React, { useState } from 'react'

const ProductCard = ({ product, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(product)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    onEdit(formData)
    setIsEditing(false)
  }

  return (
    <div className='border p-4 px-6 rounded-lg shadow-md'>
      {isEditing ? (
        <>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border p-1 w-full mb-2"
          />
          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="border p-1 w-full mb-2"
          />
          <input
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="border p-1 w-full mb-2"
          />

          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>${product.price}</p>

          <div className='flex mt-4 justify-between'>
            <Edit
              className="cursor-pointer"
              onClick={() => setIsEditing(true)}
            />
            <Delete
              className="cursor-pointer text-red-500"
              onClick={() => onDelete(product.id)}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default ProductCard