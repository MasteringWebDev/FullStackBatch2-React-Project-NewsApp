const NEWSDATAIO_API_KEY = '' // Add your API Key

export const FETCH_CATEGORY_NEWS_LOADING = 'FETCH_CATEGORY_NEWS_LOADING'
export const FETCH_CATEGORY_NEWS_SUCCESS = 'FETCH_CATEGORY_NEWS_SUCCESS'
export const FETCH_CATEGORY_NEWS_ERROR = 'FETCH_CATEGORY_NEWS_ERROR'

export const fetchCategoryNewsLoading = () => {
  return {
    type: FETCH_CATEGORY_NEWS_LOADING
  }
}

export const fetchCategoryNewsSuccess = (category, categoryNews) => {
  return {
    type: FETCH_CATEGORY_NEWS_SUCCESS,
    payload: { category, categoryNews }
  }
}

export const fetchCategoryNewsError = (error) => {
  return {
    type: FETCH_CATEGORY_NEWS_ERROR,
    payload: error
  }
}

export const fetchCategoryNews = (category) => {
  return async (dispatch) => {
    try {
      dispatch(fetchCategoryNewsLoading())
      const response = await fetch(`https://newsdata.io/api/2/news?apikey=${NEWSDATAIO_API_KEY}&category=${category}&language=en&remove_duplicate=1`)
      const data = await response.json()
      dispatch(fetchCategoryNewsSuccess(category, data.results))
    } catch (error) {
      dispatch(fetchCategoryNewsError(error.message))
    }
  }
}