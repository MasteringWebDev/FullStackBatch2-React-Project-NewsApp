import './App.css'
import { Routes, Route } from "react-router";
import Container from 'react-bootstrap/Container'
import AppNavbar from './components/AppNavbar';
import Home from './pages/Home'
import CategoryNews from './pages/CategoryNews';

function App() {

  return (
    <>
      <AppNavbar />
      
      <Container className='mt-5'>
        <Routes>
          <Route 
            path="/" 
            element={<Home />} 
          />
          <Route 
            path="/categories/:categoryId" 
            element={<CategoryNews />} 
          />
        </Routes>
      </Container>
    </>
  )
}

export default App


/*
  # Free News API:
    - Newsdata.io
      - Documentation: https://newsdata.io/documentation/news-api
      - News API: https://newsdata.io/api/2/news?apikey=[API_KEY]
*/