import Taro from "@tarojs/taro";
import { View } from "@tarojs/components";
import { useState, useMemo, useEffect } from "react";
import "./index.scss";

const CategoryBox = ({ props }) => {
  // 1. 从 props 中解构数据
  const { categories = [], onCategoryChange, categoryId } = props;

  // 2. 使用 useMemo 将嵌套的树形结构转换成一维数组 (第一层 + 第二层)
  const displayList = useMemo(() => {
    if (categories.length === 0) return [];
    
    const firstLevel = categories[0]; // 第一层 (例如：id: '0', title: '全部')
    const secondLevel = firstLevel.children || []; // 第二层 (例如：数码、护肤品等)
    
    // 合并在一起：[全部, 数码, 护肤品, ...]
    return [firstLevel, ...secondLevel];
  }, [categories]);

  // 3. 使用 id 作为选中的标识，而不是索引 index
  // 默认选中第一个元素的 id
  const [activeId, setActiveId] = useState('');

  // 当数据加载完成后，初始化默认选中项
  useEffect(() => {
     if (displayList.length > 0) {
      if (categoryId) {
        // 如果传入了有效的 categoryId，则选中它
        setActiveId(categoryId);
      } else {
        // 如果 categoryId 为空/null/undefined，默认选中第一个
        setActiveId(displayList[0].id);
      }
    }
  }, [categoryId, displayList]);

  // 4. 点击事件处理函数
  const btnClick = (item) => {
    setActiveId(item.id); // 设置当前选中的 ID
    console.log("当前选中项的 ID：", item.id);
    
    // 5. 【核心修改】调用父组件回调，返回 id
    if (onCategoryChange) {
      onCategoryChange(item); 
    }
  };

  // 6. 渲染列表
  const listNode = displayList.map((item) => {
    // 根据 ID 判断是否选中
    const isChecked = item.id === activeId;
    
    // 动态拼接 class
    const categoryClass = isChecked ? 'btn categoryChecked' : 'btn category';

    return (
      <View 
        className={categoryClass} 
        key={item.id} // 使用唯一的 id 作为 key
        onClick={() => btnClick(item)}
      >
        {/* 【修复错误】这里渲染 item.title (字符串)，而不是整个 item (对象) */}
        {item.title}
      </View>
    );
  });

  return (
    <View className="categoryBox">
      {listNode}
    </View>
  );
};

export default CategoryBox;