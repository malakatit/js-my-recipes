const router = require('express').Router()
const recipes = require('../../../data/recipes.json')

router.get('/', (request, response) => {
	const summaries = recipes.map(({ id, title, image, prepTime, difficulty }) =>
		({ id, title, image, prepTime, difficulty }))
	response.json(summaries)
})

router.post('/recipe/add', (request, response) => {
	const newRecipe = { ...request.body, id: recipes.length + 1 }
	recipes.push(newRecipe)
	response.json(newRecipe)
})

router.get('/recipe/:id', (request, response) => {
	const id = parseInt(request.params.id, 10)
	response.json(recipes.find(recipe => recipe.id === id))
})

module.exports = router