import React from 'react';
import { View, Image } from "@tarojs/components";
import Taro from '@tarojs/taro';
import "./index.scss";

const ProductCom = ({ props }) => {
  const { 
    id, 
    imgUrl, 
    title, 
    price, 
    showPrice,
    isSelectable, // 是否开启多选模式
    isSelected,    // 是否被选中
    onSelect,      // 选择回调
    isDeletable,   // 是否开启删除功能
    onDelete,       // 删除回调
    onAddTime,
    costMode
  } = props;
console.log('ProductCom', props)
  let isTime = costMode == 1 ? true : false

  // 点击卡片跳转详情
  const onCardClick = () => {
    // 如果是选择模式，点击卡片触发选择逻辑
    if (isSelectable) {
      onSelect && onSelect(props);
      return;
    }
    Taro.navigateTo({
      url: `/pages/product/index?id=${id}`
    });
  };

  // 独立处理删除逻辑
  const handleDelete = (e) => {
    e.stopPropagation(); // 阻止冒泡，防止触发卡片点击跳转
    Taro.showModal({
      title: '提示',
      content: '确定要删除这个物品吗？',
      cancelText: '取消',
      confirmText: '删除',
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          onDelete && onDelete(props); // 将当前 product 数据传回父组件
        }
      }
    });
  };
  const addTime = (e) => {
    e.stopPropagation(); // 阻止冒泡，防止触发卡片点击跳转
    onAddTime && onAddTime(props);
  };

  // 独立处理选择框点击
  const handleSelectClick = (e) => {
    e.stopPropagation();
    onSelect && onSelect(props);
  };

  return (
    <View className='productCom' onClick={onCardClick}>
      {/* 图片部分 */}
      <Image
        src={imgUrl || "https://via.placeholder.com/150"}
        className={`productComImg ${price ? 'productHigher' : ''}`}
        mode='widthFix'
      />

      <View className="detail">
        <View className="title">{title}</View>
        
        <View className="foot">
          {/* 价格信息 */}
          {price ? (
            <View className="priceBox">
              <View className="price">￥{showPrice}/</View>
              <View className="unit">{isTime ? '次' : '天'}</View>
            </View>
          ) : <View />}

          {/* 右侧动作区 */}
          <View className="actionArea">
            {/* 情况 1：显示多选框 */}
            {isSelectable && (
              <View 
                className={`select-radio ${isSelected ? 'is-active' : ''}`} 
                onClick={handleSelectClick}
              >
                <View className="radio-inner" />
              </View>
            )}

            {/* 情况 3：普通展示模式（显示加号） */}
            {!isSelectable && !isDeletable && isTime && (
              <View className='addBtn' onClick={addTime}>+</View>
            )}
          </View>
        </View>
        {isDeletable && !isSelectable && (
              <View className="deleteBtn" onClick={handleDelete}>
                删除
              </View>
            )}
      </View>
    </View>
  );
};

export default ProductCom;