import './RecipeCard.css'

function RecipeCard({ name }) {
  return (
    <div className="recipe-card">
      <h2>{name}</h2>
      <p>Easy to make</p>
    </div>
  )
}

export default RecipeCard
