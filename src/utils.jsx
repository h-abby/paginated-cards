
const paginate = (recipes)=> {
    const itemsPerPage = 3;
    const numOfPages = Math.ceil(recipes.length / itemsPerPage);

    const newRecipes = Array.from({length: numOfPages}, (_, idx)=> {
        const start = idx * itemsPerPage;

        return recipes.slice(start, start + itemsPerPage)
    })

    return newRecipes
}
export default paginate