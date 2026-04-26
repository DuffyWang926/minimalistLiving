import React, { useState, useEffect, useMemo } from 'react';
import Taro, { useRouter } from "@tarojs/taro";
import { View } from '@tarojs/components';
import { useSelector, useDispatch } from 'react-redux';

import './index.scss';
import getUrlCode from "../../utils/getUrlCode";
import { deleteProducts } from "@/actions/product";
import ProductCom from "@/components/ProductCom";

const Index = () => {
  // 1. 从 Redux 中获取数据 (代替 mapStateToProps)
  const products = useSelector(state => state.product.products);
  const dispatch = useDispatch();

  // 2. 定义状态 (代替 this.state)
  const [productItem, setProductItem] = useState(null);
  const [currentId, setCurrentId] = useState(null);

  // 3. 获取路由参数 (Taro 推荐方式)
  const router = useRouter();

  // 定义删除方法 (原代码中 deleteProduct 未定义，这里假设一个占位)
  const deleteProduct = (obj) => {
    dispatch(deleteProducts({ products:[obj] }));
  };

  // 4. 处理初始化逻辑 (代替 componentDidMount)
  useEffect(() => {
    // 获取 ID：优先从 Taro 路由获取，如果没有则走原有的 URL 解析逻辑
    let id = router.params.id;
    
    if (!id) {
      const url = window.location.href;
      const result = getUrlCode(url, true);
      id = result?.id;
    }

    if (id && products && products.length > 0) {
      const filteredList = products.filter(product => product.id == id);
      if (filteredList.length > 0) {
        setCurrentId(id);
        setProductItem(filteredList[0]);
      }
    }
    
    console.log('id', id);
    console.log('productItem', products.find(p => p.id == id));
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, router.params.id]); // 当产品列表加载或路由变化时更新

  

  const productProps = {
    ...productItem,
    isDeletable: true,
    onDelete:  deleteProduct, 
  };

  return (
    <View className='productPage'>
      <ProductCom props={productProps} />
    </View>
  );
};

export default Index;