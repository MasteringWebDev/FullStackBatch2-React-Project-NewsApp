import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk'
import { composeWithDevTools } from '@redux-devtools/extension';
import categoryReducer from './reducers/category'

const rootReducer = combineReducers({
  categoryReducer
})

const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(thunk)))

export default store