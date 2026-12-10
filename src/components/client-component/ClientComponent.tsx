import React, { useEffect } from 'react'
export default function ClientComponent() {
    useEffect(() => {
        fetch("https://dummyjson.com/products?limit=0")
        .then((response)=>response.json())
        .then((data)=>console.log(data))
        .catch((error)=> console.error("Error when fetching",error));
    
    }, []);
  return (
    <div>ClientComponent</div>
  )
}
