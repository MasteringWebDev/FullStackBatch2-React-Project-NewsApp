import Card from 'react-bootstrap/Card';

const fallbackImg = 'https://images.unsplash.com/photo-1779114756777-4bf094fc07e6?q=80&w=3569&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

function NewsArticle({ article }) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img 
        variant="top" 
        src={article.media?.image_url || fallbackImg} 
        height={200} 
      />
      <Card.Body>
        <Card.Title style={{ minHeight: '120px' }}>
          {article.title?.length > 110 
            ? `${article.title?.slice(0, 110)}...`
            : article.title
          }
        </Card.Title>
        <Card.Text style={{ minHeight: '145px' }}>
          {article.meta_description?.length > 175 
            ? `${article.meta_description?.slice(0, 175)}...`
            : article.meta_description
          }
        </Card.Text>
        <a 
          href={article.url} 
          className='btn btn-primary'
          target='_blank'
        >Read from official source</a>
      </Card.Body>
    </Card>
  );
}

export default NewsArticle;