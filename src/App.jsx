import React, {useState} from "react";
// import { useFetch } from "./useFetch"
import Card from './Card'
import paginate from "./utils"
import { Masonry } from 'react-masonry'
const url = 'https://dummyjson.com/recipes?limit=30'

function App() {
// const {loading, data} = useFetch();
const [loading, setLoading] = useState(true)
const [data, setData] = useState([])
const [recipes, setRecipes] = React.useState([]);
const [page, setPage] = React.useState(0);

const fetchRecipes = async ()=> {
  const res = await fetch(url);
  const recipes = await res.json();
  setData(paginate(recipes.recipes))
   
  setLoading(false)
}

const nextPage = ()=> {
  setPage(oldPage=> {
    let nextPage = oldPage + 1;
    if (nextPage > data.length -1) {
      return 0
    }
    return nextPage
  })
}
const prevPage = ()=> {
  setPage(oldPage=> {
    let prevPage = oldPage - 1;
    if (prevPage < 0 ) {
      return data.length -1
    }
    return prevPage
  })
}
const handlePage = (idx)=> {
  setPage(idx)
}

React.useEffect(()=> {
 fetchRecipes()

},[]);

React.useEffect(()=> {
 if (loading) return;
 setRecipes(data[page])
},[loading,page])

  return (
    <React.Fragment>
      <header>
        <h2>Recipes</h2>
      </header>
      <main>
        <section className="recipes">
          <div className='container' >
            {recipes.map(recipe => {
              return <Card key={recipe.id} {...recipe}/>
            })}
          </div>
          <div className="btn-container">
            <button className="prev" onClick={prevPage}>Prev</button>
            {data.map((item, idx)=> {
              return <button className={`${idx === page? "page-btn active" : "page-btn"}`} onClick={()=> handlePage(idx)} key={idx}>{idx + 1}</button>
            })}
            <button className="next" onClick={nextPage}>next</button>
          </div>
        </section>
      </main>
    </React.Fragment>
  )
}

export default App
