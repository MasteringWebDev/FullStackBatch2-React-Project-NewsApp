import { useEffect } from 'react'
import { useParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategoryNews } from '../store/actions/category'
import NewsArticle from '../components/NewsArticle'
import { Row, Col } from 'react-bootstrap'

function CategoryNews() {
  const { categoryId } = useParams()
  const dispatch = useDispatch()
  const categoryReducer = useSelector(store => store.categoryReducer)
  
  useEffect(() => {
    if(!categoryReducer[categoryId].length)
      dispatch(fetchCategoryNews(categoryId))

  }, [categoryId])

  return (
    <div>
      {categoryReducer.loading && <p>Loading ...</p>}
      <Row>
        {categoryReducer[categoryId].map((article => (
          <Col key={article.id} className='mb-3'>
            <NewsArticle article={article} />
          </Col>
        )))}
      </Row>
      {categoryReducer.error && <p className='text-danger'>{categoryReducer.error}</p>}
    </div>
  )
}

export default CategoryNews