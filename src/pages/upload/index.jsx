import React, { useState, useEffect } from 'react';
import Taro, { getCurrentInstance } from '@tarojs/taro';
import { View, Input, Text, RadioGroup, Radio, Image, Picker, ScrollView } from '@tarojs/components';
import { useSelector, useDispatch } from 'react-redux';
import './index.scss';

import getUrlCode from "../../utils/getUrlCode";
import TapCom from "../../components/TapCom";
import EditableTree from "@/components/EditableTree";
import { publishProduct, changePage } from "../../actions/product";
import { getCategories, saveCategories } from "../../actions/categories"
// 假设 BASE_URL 在全局变量或常量文件中

const Index = () => {
  const dispatch = useDispatch();
  
  // 从 Redux 获取状态
  const userId = useSelector(state => state.home.userId);
  const isPublished = useSelector(state => state.product.isPublished);
  const reduxCategories = useSelector(state => state.categories.categoriesList || []);
  // 本地状态管理
  const [title, setTitle] = useState('');
  const [categories, setCategories] = useState([]);
  
  const [date, setDate] = useState('2026-04-01');
  const [price, setPrice] = useState('');
  const [imgUrl, setImgUrl] = useState(''); // 用于预览的临时路径
  const [imgUrlList, setImgUrlList] = useState([]); // 存储服务器返回的路径
  const [imgIdList, setImgIdList] = useState([]); // 存储服务器返回的附件ID (用于后端status转正)
  const [costMode, setCostMode] = useState('');
  const [isPickerVisible, setIsPickerVisible] = useState(false);

  // 静态配置数据
  const costModeData = [
    { label: '按次计算', value: 1 },
    { label: '按天计算', value: 2 },
    { label: '无使用成本', value: 3 },
  ];

  // 相当于 componentDidMount
  useEffect(() => {
    if (!userId) {
      Taro.showModal({
        title: '提示',
        content: '请先登录',
        confirmText: '确定',
        success: (res) => {
          if (res.confirm) {
            const { path } = getCurrentInstance()?.router || {};
            Taro.navigateTo({ url: `/pages/login/index?oldUrl=${path}` });
          }
        }
      });
    }else{
          dispatch(getCategories({ userId }));
    }
   
  }, [userId]);

  // 上传图片逻辑
  const onUpload = () => {
    let uploadUrl = BASE_URL + '/upload'
    Taro.chooseImage({
      count: 1,
      sizeType: ['original'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        setImgUrl(tempFilePath); // 立即展示预览图

        Taro.showLoading({ title: '上传中' });
        
        Taro.uploadFile({
          url: uploadUrl, // 对应后端的接口
          name: 'gif', // 需与后端 multer 配置的 fieldName 一致
          filePath: tempFilePath,
          success: (uploadRes) => {
            const data = JSON.parse(uploadRes.data);
            if (data.code === 200) {
              // 关键：保存服务器返回的路径和 ID
              setImgUrlList(prev => [...prev, data.filePath]);
              setImgIdList(prev => [...prev, data.id]);
              Taro.showToast({ title: '上传成功' });
            }
          },
          fail: () => {
            Taro.showToast({ icon: 'none', title: '上传失败' });
          },
          complete: () => Taro.hideLoading()
        });
      }
    });
  };

  // 发布逻辑
  const publish = () => {
    if (!title) return Taro.showToast({ title: '请填写标题', icon: 'none' });
    if (imgUrlList.length === 0) return Taro.showToast({ title: '请上传图片', icon: 'none' });

    // 调用 Redux Action 发布产品
    dispatch(publishProduct({
      title,
      price,
      date,
      costMode,
      imgUrlList,
      imgIdList, // 传给后端，后端根据这些ID把 attachments 表的 status 改为 1
      publisher: userId,
      categories
    }));
  };

  // 清除数据
  const clearData = () => {
    setTitle('');
    setImgUrl('');
    setImgUrlList([]);
    setImgIdList([]);
    setPrice('');
    dispatch(changePage({ isPublished: false }));
  };

  const goHome = () => {
    Taro.navigateTo({ url: '/pages/index/index' });
    clearData();
  };

  const saveCategoryTree = (val) =>{
    console.log('saveCategoryTree',val)
    setCategories(val)
    setIsPickerVisible(false); 

  }

  return (
    <View className='uploadPage'>
      {isPublished ? (
        <View className='publishedBox'>
          <View className='publishedTip'>发布成功，审核中……</View>
          <View className='publishedBtn'>
            <View className='homeButton' onClick={clearData}>继续发布</View>
            <View className='homeButton' onClick={goHome}>返回首页</View>
          </View>
        </View>
      ) : (
        <View className='uploadBox'>
          <View className='uploadTop'>
            <View className='uploadDetail'>
              <View className='topItem'>
                <Text className='itemTitle'>名称：</Text>
                <Input className='itemInput' value={title} onInput={(e) => setTitle(e.detail.value)} />
              </View>

              <View className='topItem' onClick={() => setIsPickerVisible(true)}>
                <Text className='itemTitle'>分类：</Text>
                {categories.length > 0 ? (
                  categories.map((p, i) => (
                    <Text key={i} className="path-item">{p.title}{i !== categories.length - 1 ? ' > ' : ''}</Text>
                  ))
                ) : (
                  <Text className='itemTitle'>请选择分类</Text>
                )}
              </View>
              <View className='topItem'>
                <Text className='itemTitle'>成本计算：</Text>
                <RadioGroup onChange={(e) => setCostMode(e.detail.value)}>
                  {costModeData.map(item => (
                    <Radio key={item.value} value={item.value} className='topRadio'>
                      {item.label}
                    </Radio>
                  ))}
                </RadioGroup>
              </View>

              <View className='topItem'>
                <Text className='itemTitle'>价格：</Text>
                <Input className='itemInput' type='number' value={price} onInput={(e) => setPrice(e.detail.value)} />
                <Text>（元）</Text>
              </View>

              <View className='topItem'>
                <Text className='itemTitle'>日期：</Text>
                <Picker mode='date' value={date} onChange={(e) => setDate(e.detail.value)}>
                  <View className='picker-text'>{date}</View>
                </Picker>
              </View>

              
            </View>
          </View>

          <View className='uploadCom' onClick={onUpload}>
            <View className='uploadLabel'><Text>上传图片（推荐比例1:1）</Text></View>
            <View className='imgBox'>
              <Image src={imgUrl} className='uploadImg' mode='aspectFit' />
            </View>
          </View>

          <View className='publishBox'>
            <View className='publishTip'>注意：为了更好的浏览体验，图片会被压缩。</View>
            <Text className='homeButton' onClick={publish}>发布</Text>
          </View>
          {isPickerVisible && (
            <View className='category-popup-mask' onClick={() => setIsPickerVisible(false)}>
              <View className='category-popup-content' onClick={(e) => e.stopPropagation()}>
                <View className='popup-header'>
                  <Text className='popup-title'>选择分类</Text>
                  <View className='close-btn' onClick={() => setIsPickerVisible(false)}>✕</View>
                </View>
                <ScrollView scrollY className='popup-body'>
                  <EditableTree 
                    data={reduxCategories} 
                    onSave={saveCategoryTree} 
                    isEditMode={false} 
                  />
                </ScrollView>
              </View>
            </View>
          )}

          <TapCom />
        </View>
      )}
    </View>
  );
};

export default Index;