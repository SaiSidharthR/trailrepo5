import RecipeCard from './components/RecipeCard.jsx'
import './App.css'

function App() {
  return (
    <div className="recipes">
      <h1>My Recipes</h1>
      <RecipeCard name="Pancakes" />
      <RecipeCard name="Fruit Salad" />
      <RecipeCard name="Tomato Pasta" />
    </div>
  )
}

export default App
