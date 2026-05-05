"use client";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Input,
  Label,
  TextArea,
  TextField
} from '@heroui/react';
import { redirect } from 'next/navigation';
import React from 'react';

const CreateProduct = () => {

  const onSubmit =async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData.entries())
    const res = await fetch('http://localhost:3000/products', {
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
    const resData = await res.json()
    console.log(resData)
    if(resData.ok){
      alert("Product created successfully!")
    }else{
      redirect('/products')
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg"
        onSubmit={onSubmit}
      >
        <Fieldset>
          <Fieldset.Legend className="text-xl font-semibold mb-2">
            Profile Settings
          </Fieldset.Legend>

          <Description className="mb-4 text-gray-500">
            Update your profile information.
          </Description>

          <FieldGroup className="space-y-4">
            <TextField isRequired name="name">
              <Label>Name</Label>
              <Input placeholder="John Doe" />
              <FieldError />
            </TextField>

            <TextField isRequired name="price" type="price">
              <Label>Price</Label>
              <Input placeholder="price" />
              <FieldError />
            </TextField>

            <TextField isRequired name="description">
              <Label>Description</Label>
              <TextArea placeholder="Enter product description..." />
              <FieldError />
            </TextField>
          </FieldGroup>

          <Fieldset.Actions className="flex gap-3 mt-6">
            <Button type="submit" className="w-full">
              Create
            </Button>
            <Button type="reset" variant="secondary" className="w-full">
              Cancel
            </Button>
          </Fieldset.Actions>
        </Fieldset>
      </form>
    </div>
  );
};

export default CreateProduct;