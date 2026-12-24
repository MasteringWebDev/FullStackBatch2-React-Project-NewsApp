import { FETCH_CATEGORY_NEWS_LOADING, FETCH_CATEGORY_NEWS_SUCCESS, FETCH_CATEGORY_NEWS_ERROR } from '../actions/category'

const initialState = {
  loading: false,
  error: null,
  breaking: [],
  business: [],
  crime: [],
  domestic: [],
  education: [],
  entertainment: [],
  environment: [],
  food: [],
  health: [],
  lifestyle: [],
  other: [],
  politics: [],
  science: [],
  sports: [],
  technology: [],
  top: [],
  tourism: [],
  world: []
}

function categoryReducer(state = initialState, action) {
  switch(action.type) {
    case FETCH_CATEGORY_NEWS_LOADING:
      return {
        ...state,
        loading: true
      }
    case FETCH_CATEGORY_NEWS_SUCCESS:
      return {
        ...state,
        loading: false,
        [action.payload.category]: action.payload.categoryNews
      }
    case FETCH_CATEGORY_NEWS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload
      }
    default:
      return state
  }
}

export default categoryReducer