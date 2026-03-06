import React, { useState } from "react"
import { paginate } from "./utils"

const url = 'https://dummyjson.com/recipes?limit=30'

export const useFetch = ()=> {
//   const [loading, setLoading] = useState(true)
//   const [data, setData] = useState([])

//   const fetchRecipes = async ()=> {
//     const res = await fetch(url);
//     const recipes = await res.json();
    
//     setData(paginate(recipes))
//     setLoading(false)
//   }
//   React.useEffect(()=> {
//     fetchRecipes()
//   },[])
//   return {loading, data}

  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])

  const getProducts = async () => {
    const response = await fetch(url)
    const data = await response.json()
    setData(paginate(data))
    setLoading(false)
  }

  React.useEffect(() => {
    getProducts()
    if (!data.length ) {
        console.log('lllll')
    }else console.log('data')
  }, [loading])


  return { loading, data }

}