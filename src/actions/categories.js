  
import api from '../services/api'

export const getCategories = (payload) => {
  return async dispatch => {
    let res = await api.post('/getcategories',payload)
    dispatch({
      type: 'GETCATEGORIES',
      payload: res
    })
  }
}
export const saveCategories = (payload) => {
  return async dispatch => {
    let res = await api.post('/saveCategories',payload)
    dispatch({
      type: 'SAVECATEGORIES',
      payload: {...res, ...payload}
    })
  }
}
  
