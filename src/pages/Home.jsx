import newHero from '../assets/news-hero.gif'
import { Link } from 'react-router'

const newsCategories = ["Breaking", "Business", "Crime", "Domestic", "Education", "Entertainment", "Environment", "Food", "Health", "Lifestyle", "Other", "Politics", "Science", "Sports", "Technology", "Top", "Tourism", "World"]

function Home() {
  return (
    <div className="text-center">
      <h1 className="display-3">Welcome to InstantNews</h1>
      <p className='lead fs-3'>Get the facts without the fluff. Trusted, round-the-clock journalism covering politics, business, world events, and more.</p>
      <img src={newHero} style={{ width: '40%'}} />
      <hr />
      <p className='fs-4'>Explore the wide range of news categories</p>
      {newsCategories.map((cat, index) => (
        <Link 
          key={index}
          className='btn btn-primary m-1' 
          to={`/categories/${cat.toLowerCase()}`}
        >{cat}</Link>
      ))}
    </div>
  )
}

export default Home