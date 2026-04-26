import React, { useState, useMemo } from 'react';
import { View } from '@tarojs/components';
import ProductCom from "../ProductCom";
import CategoryBox from "../CategoryBox";
import './index.scss';

/**
 * @param {Array} data - 原始物品数据总数组
 * @param {Array} categories - 分类树数据
 * @param {Boolean} isMultiSelect - 分类栏是否多选
 * @param {Function} onCategoryChange - 分类改变回调
 * @param {Function} onSelectionChange - 选中项发生变化时的回调
 */
const GoodsDisplaySection = ({
  data = [],
  categories = [],
  isMultiSelect = false,
  onCategoryChange,
  onSelectionChange,
  onAddTime,
  categoryId
}) => {
  // 1. 状态管理
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

  // 2. 【核心修改】将 data 三分为三个数组
  // 使用 useMemo 保证只有当 data 变化时才重新计算
  const { leftData, midData, rightData } = useMemo(() => {
    const left = [];
    const mid = [];
    const right = [];

    data.forEach((item, index) => {
      if (index % 3 === 0) {
        left.push(item);
      } else if (index % 3 === 1) {
        mid.push(item);
      } else {
        right.push(item);
      }
    });

    return { leftData: left, midData: mid, rightData: right };
  }, [data]);

  // 3. 处理物品选择逻辑
  const handleProductSelect = (item) => {
    let newIds = [...selectedIds];
    let newItems = [...selectedItems];
    const index = newIds.indexOf(item.id);

    if (index > -1) {
      newIds.splice(index, 1);
      newItems = newItems.filter(v => v.id !== item.id);
    } else {
      newIds.push(item.id);
      newItems.push(item);
    }

    setSelectedIds(newIds);
    setSelectedItems(newItems);

    if (onSelectionChange) {
      onSelectionChange(newItems);
    }
  };

  // 4. 内部渲染方法
  const renderProductList = (list, type = 0) => {
    return Array.isArray(list) && list.map((item, index) => {
      // 兼容数据字段
      const { imgList = [] } = item;
      const imgUrl = imgList.length > 0 ? imgList[0] : item.img_url || item.imgUrl;

      const productProps = {
        ...item,
        imgUrl,
        isSelectable: isMultiSelect, 
        isSelected: selectedIds.includes(item.id),
        onSelect: handleProductSelect,
        onAddTime,
        type
      };

      return <ProductCom key={item.id || `prod-${index}`} props={productProps} />;
    });
  };

  const categoryProps = {
    categories,
    onCategoryChange,
    isMultiSelect,
    categoryId
  };

  return (
    <View className='goodsSection'>
      {/* 分类栏 */}
      <View className='categoryWrapper'>
        <View className='categoryList'>
          <CategoryBox props={categoryProps} />
        </View>
      </View>

      {/* 内容展示区 - 三栏布局 */}
      <View className='homeContent'>
        <View className='leftCon'>
          {renderProductList(leftData, 0)}
        </View>
        <View className='midCon'>
          {renderProductList(midData, 1)}
        </View>
        <View className='rightCon'>
          {renderProductList(rightData, 1)}
        </View>
      </View>
    </View>
  );
};

export default GoodsDisplaySection;