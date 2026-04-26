import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View } from '@tarojs/components'
import { useSelector, useDispatch } from 'react-redux'
import './index.scss'

// 引入 Action
import { getCategories, saveCategories } from "../../actions/categories"
import EditableTree from "@/components/EditableTree"

const Index = () => {
  const dispatch = useDispatch();

  // 从 Redux Store 获取数据 (对应原来的 mapStateToProps)
  const userId = useSelector(state => state.home.userInfo.userId);
  // 假设你的 reducer 里存了从后端获取的分类列表
  const reduxCategories = useSelector(state => state.categories.categoriesList || []);

  // 局部状态 (如果需要的话，通常用于控制 UI)
  const [localCategories, setLocalCategories] = useState([]);

  // 对应 componentDidMount: 仅在组件挂载和 userId 变化时执行
  useEffect(() => {
    if (userId) {
      dispatch(getCategories({ userId }));
    }
  }, [userId, dispatch]);

  // 处理保存逻辑
  const handleSave = (updatedData) => {
    console.log('父组件收到最终数据:', updatedData);
    
    // 发送请求给后端同步数据
    // 假设你有一个 saveCategories 的 action 处理异步请求
    Taro.showLoading({ title: '保存中...' });
    
    // 调用接口保存
    dispatch(saveCategories({ 
      userId, 
      categoriesList: updatedData 
    })).then(() => {
      Taro.hideLoading();
      Taro.showToast({ title: '保存成功', icon: 'success' });
    });

    // 更新本地状态
    setLocalCategories(updatedData);
  };

  return (
    <View className='category'>
      <EditableTree 
        data={reduxCategories} // 优先使用从 redux 获取的后端树状数据
        onSave={handleSave} 
        isEditMode={true} 
      />
    </View>
  )
}


export default Index;