  
import api from '../services/api'
export const publishProduct = (payload) => {
  return async dispatch => {
    
      let res = await api.post('/publish',payload)
      dispatch({
        type: 'PUBLISH',
        payload: res
      })
    
  }
}

export const getProducts = (payload) => {
  return async dispatch => {
    const { userId, isRefresh } = payload
      let res = await api.post('/productlist',payload)
      
        dispatch({
          type: 'GetPRODUCTS',
          payload: {...res, ...payload}
        })

  }
}
export const productAddTime = (payload) => {
  return async dispatch => {
    
      let res = await api.post('/productaddtime',payload)
     return res
  }
}


export const deleteProducts = (payload) => {
  return async dispatch => {
    
    let res = await  api.post('/deleteproducts',payload)
    
    // if(res){
    //   const { userId, page, pageSize, isRefresh } = payload
    //   let response = await api.post('/productlist',{userId, page:1, pageSize,})
      
    //   if(userId){
    //     dispatch({
    //       type: 'GetUSERPRODUCTS',
    //       payload: { ...response, isRefresh}
    //     })

    //   }
    // }
    
      
  }
}


export const changePage = (payload) => {
  return async dispatch => {
     dispatch({
      type: 'CHANGEPAGE',
      payload: payload
    })
      
  }
}

export const changeCategory = (payload) => {
  return async dispatch => {
     dispatch({
      type: 'CHANGECATEGORY',
      payload: payload
    })
      
  }
}

export const checkProducts = (payload) => {
  return async dispatch => {
    
    await  api.post('/checkProducts',payload)
    
    
    
      
  }
}


