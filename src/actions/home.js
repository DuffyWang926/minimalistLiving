  
import api from '../services/api'
import Taro from '@tarojs/taro';
import { getCategories } from './categories';
import { changeCategory } from './product';
export const postLogin = (payload) => {
  return async dispatch => {
    const { oldUrl } = payload
     // 1. 开启 Loading
    Taro.showLoading({
      title: '登录中...',
      mask: true // 开启透明蒙层，防止用户在此期间乱点
    });
     try {
      let res = await api.post('/login', payload);
      
      dispatch({
        type: 'LOGIN',
        payload: res
      });
      Taro.hideLoading();
      // 如果登录后还要连着调数据接口，Loading 可以在这里继续开着
      if (res && res.data) {
         const { data = {} } = res
        const { userInfo = {} } = data
        const { userId = '' } = userInfo
        await dispatch(getCategories({ userId }));
        await dispatch(changeCategory({ categoryId:'', categoryPath:'' }));

        Taro.navigateTo({
          url:oldUrl
        });
      }

    } catch (err) {
      console.error(err);
      Taro.showToast({ title: '登录失败', icon: 'none' });
    } finally {
      // 2. 无论成功还是失败，最后一定要关闭 Loading
      Taro.hideLoading();
    }
    
  }
}

export const changeHomeData = (payload) => {
  return {
    type: 'CHANGEHOMEDATA',
    payload
  }
}

export const recordTime = (payload) => {
  return async dispatch => {
    let res = await api.post('/recordTime',payload)
    
    
  }
}

export const changeCity = (payload) => {
  return {
    type: 'CHANGECITY',
    payload
  }
}
  
