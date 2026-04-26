import React from 'react';
import { View, ScrollView } from '@tarojs/components';
import ProductCom from "../ProductCom";
import './index.scss';

/**
 * 横向滚动物品展示组件
 * @param {Array} data - 物品数据数组
 * @param {Boolean} isSelectable - 是否开启选择模式
 * @param {Array} selectedIds - 已选中的ID数组 (建议从父组件传入，保持状态同步)
 * @param {Function} onSelect - 选择回调
 */
const ShowGoods = ({
  data = [],
}) => {

  return (
    <View className='showGoods'>
      <ScrollView 
        className='goods-scroll-view' 
        scrollX 
        scrollWithAnimation
        enhanced // 开启增强特性
        showScrollbar={false} // 隐藏滚动条
      >
        <View className='goods-scroll-content'>
          {Array.isArray(data) && data.map((item, index) => {
            const { imgList = [] } = item;
            const imgUrl = imgList.length > 0 ? imgList[0] : item.imgUrl;

            const productProps = {
              ...item,
              imgUrl,
            };

            return (
              <View className='scroll-item-box' key={item.id || index}>
                <ProductCom props={productProps} />
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default ShowGoods;