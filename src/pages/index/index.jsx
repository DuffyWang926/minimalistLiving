import React, { useState, useMemo } from 'react';
import Taro, { 
  useShareAppMessage, 
  useReachBottom, 
  usePullDownRefresh,
  useDidShow  
} from "@tarojs/taro";
import { View, Swiper, SwiperItem, Image } from '@tarojs/components';
import { useSelector, useDispatch } from 'react-redux';

import './index.scss';
import { changeHomeData, postLogin } from "../../actions/home";
import { getProducts, changePage, changeCategory, productAddTime } from "../../actions/product";

import TapCom from "../../components/TapCom";
import TotalCard from "../../components/TotalCard";
import GoodsDisplaySection from "../../components/GoodsDisplaySection";

// 资源引入
const bannerImgA = require("../../assets/banner/banner1.jpg");
const bannerImgB = require("../../assets/banner/banner2.png");

const Index = () => {
  const dispatch = useDispatch();

  // 1. 从 Redux 获取状态 (代替 mapStateToProps)
  const { 
    categoryId, 
      categoryPath,  page, pageSize, leftProducts, rightProducts, hasMore 
  } = useSelector(state => state.product);

  const reduxCategories = useSelector(state => state.categories.categoriesList || []);
  const productsList = useSelector(state => state.product.products || []);
  const allPrice = useSelector(state => state.product.allPrice );
  const allQuantity = useSelector(state => state.product.allQuantity );
  const reduxCategoryId = useSelector(state => state.product.categoryId );
  
  const userId = useSelector(state => state.home.userId );
  
  
  // 2. 本地状态 (代替 this.state)
  const [bannerCurrent, setBannerCurrent] = useState(0);
  const [currentTab, setCurrentTab] = useState(0);

  // 静态数据
  const bannerList = useMemo(() => [
    { url: '/module/shareGroups/pages/index', imgSrc: bannerImgA },
    { url: '/module/shareGroups/pages/index?type=1', imgSrc: bannerImgB },
  ], []);

   useDidShow(() => {
    console.log('页面显示，执行数据更新');
    // 每次进入页面都刷新第一页数据
    dispatch(getProducts({ 
      userId, 
      categoryId, 
      categoryPath, 
      page,      // 强制回归第一页
      pageSize, 
      isRefresh: true 
    }));
    
  });

  // 4. Taro 专用钩子
  
  // 分享配置
  useShareAppMessage((res) => {
    if (res.from === 'menu') {
      console.log('来自右上角菜单');
    }
    return {
      title: '梦都二手闲置',
      path: 'pages/index/index',
    };
  });

  // 下拉刷新
  usePullDownRefresh(() => {
    console.log('下拉刷新触发');
    dispatch(getProducts({ userId, category: '0', page: 1, pageSize, isRefresh: true }));
    Taro.stopPullDownRefresh();
  });

  // 上拉加载更多
  useReachBottom(() => {
    if (hasMore) {
      console.log('加载更多触发');
      const nextPage = page + 1;
      dispatch(changePage({ page: nextPage }));
      dispatch(getProducts({ page: nextPage, pageSize }));
    } else {
      Taro.showToast({ title: '没有更多商品啦。', icon: 'none' });
    }
  });

  // 5. 事件处理函数
  const onBannerClick = () => {
    const target = bannerList[bannerCurrent];
    if (target && target.url) {
      Taro.navigateTo({ url: target.url });
    }
  };

  const onBannerChange = (e) => {
    setBannerCurrent(e.detail.current);
  };

  const selectCategory = (obj) => {
    console.log('选中分类:', obj);
    dispatch(changeCategory({ categoryId: obj.id, categoryPath: obj.path }));
    dispatch(getProducts({ userId, categoryId: obj.id, categoryPath: obj.path, page: 1, pageSize, isRefresh: true }));
    dispatch(changePage({ page: 1 }));

    

  };
 const productAdd = async (obj) => { // 1. 这里一定要加 async
    console.log('productAdd:', obj);
    
    // 2. 这里一定要加 await
    // 此时程序会在这里“停住”，直到后端返回 200 成功
    await dispatch(productAddTime({ productId: obj.id, userId }));
    
    // 3. 只有上面的请求彻底完成了，才会执行下面这一行去获取新列表
    dispatch(getProducts({ userId, categoryId, categoryPath, page: 1, pageSize, isRefresh: true }));
    
    dispatch(changePage({ page: 1 }));
};
  

  

  const cardProps = { 
    price: allPrice, 
    quantity: allQuantity, 
    url: '/module/search/index' 
  };

  

  return (
    <View className='home'>
      {/* 轮播图部分 (如果需要可以取消注释) */}
      {/* 
      <Swiper
        onClick={onBannerClick}
        onChange={onBannerChange}
        className='homeSwiper'
        circular
        autoplay
      >
        {bannerList.map((item, index) => (
          <SwiperItem key={index}>
            <Image src={item.imgSrc} className='homeImg' />
          </SwiperItem>
        ))}
      </Swiper> 
      */}

      <TotalCard props={cardProps} />

      <GoodsDisplaySection 
        categories={reduxCategories}
        onCategoryChange={selectCategory}
        isMultiSelect={false}
        data={productsList}
        onAddTime={productAdd}
        categoryId={reduxCategoryId}
        
        
      />
      
      <TapCom />
    </View>
  );
};

export default Index;