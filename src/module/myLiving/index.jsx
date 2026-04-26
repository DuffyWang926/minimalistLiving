import React, { useEffect, useState, useRef, useMemo } from 'react';
import Taro from '@tarojs/taro';
import { View, Text, Image, Canvas } from '@tarojs/components';
import { useSelector, useDispatch } from 'react-redux';
import { getCategories } from "../../actions/categories";
import GoodsDisplaySection from "@/components/GoodsDisplaySection";
import ShowGoods from "@/components/ShowGoods";
import './index.scss';

const Index = () => {
  const dispatch = useDispatch();
  const [previewFlag, setPreviewFlag] = useState(false);
  const [posterUrl, setPosterUrl] = useState(''); // 最终生成的图片路径

  const { userInfo } = useSelector(state => state.home);
  const { userId } = userInfo || {};
  const reduxCategories = useSelector(state => state.categories.categoriesList || []);
  const [goodsList, setGoodsList] = useState([]);
  const [imgUrl, setImgUrl] = useState(''); // 用户生活照预览

  // 计算总价
  const totalPrice = useMemo(() => {
    return goodsList.reduce((sum, item) => {
      // 确保 price 是数字，如果是字符串则通过 parseFloat 转换
      const val = parseFloat(item.price) || 0;
      return sum + val;
    }, 0).toFixed(2);
  }, [goodsList]);

  // 1. 绘制海报的主函数
  const drawPoster = async () => {
    Taro.showLoading({ title: '生成中...' });

    // 获取 Canvas 实例 (Canvas 2D)
    const query = Taro.createSelectorQuery();
    query.select('#posterCanvas')
      .fields({ node: true, size: true })
      .exec(async (res) => {
        const canvas = res[0].node;
        const ctx = canvas.getContext('2d');

        // 设置高清分辨率
        const dpr = Taro.getSystemInfoSync().pixelRatio;
        canvas.width = res[0].width * dpr;
        canvas.height = res[0].height * dpr;
        ctx.scale(dpr, dpr);

        // --- 开始绘制 ---
        
        // 填充背景
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, res[0].width, res[0].height);

        // 绘制文字：第一行
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#333333';
        ctx.fillText('梦都', 20, 50);

        // 第二行
        ctx.font = '18px sans-serif';
        ctx.fillText('我的极简生活', 20, 85);

        // 第三行：总价
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#ff4d4f';
        ctx.fillText(`￥${totalPrice}/天`, 20, 120);

        // 2. 绘制生活照 (需要先转换成临时路径并加载成图片对象)
        if (imgUrl) {
          const mainImg = canvas.createImage();
          mainImg.src = imgUrl;
          await new Promise(resolve => mainImg.onload = resolve);
          // 绘制生活照，假设区域高度为 200
          ctx.drawImage(mainImg, 20, 140, res[0].width - 40, 200);
        }

        // 3. 绘制 GoodsList (横向排列)
        let startX = 20;
        let startY = 360;
        const itemWidth = 80;

        for (const item of goodsList) {
          if (startX + itemWidth > res[0].width) break; // 简单处理超出宽度

          // 绘制物品图片
          if (item.imgUrl) {
             try {
                const itemImg = canvas.createImage();
                // 建议先把远程图片下载到本地 Taro.downloadFile
                itemImg.src = item.imgUrl; 
                await new Promise(resolve => itemImg.onload = resolve);
                ctx.drawImage(itemImg, startX, startY, 70, 70);
             } catch (e) { console.log(e) }
          }

          // 绘制物品价格
          ctx.font = '12px sans-serif';
          ctx.fillStyle = '#666';
          ctx.fillText(`￥${item.price}/天`, startX, startY + 90);

          startX += itemWidth + 10; // 间距
        }

        // 4. 绘制二维码 (右下角)
        const qrSize = 80;
        const qrImg = canvas.createImage();
        qrImg.src = 'https://your-api.com/qrcode.png'; // 替换成真实的二维码地址
        await new Promise(resolve => qrImg.onload = resolve);
        ctx.drawImage(qrImg, res[0].width - qrSize - 20, res[0].height - qrSize - 20, qrSize, qrSize);

        // --- 绘制结束 ---

        // 生成临时图片用于显示和保存
        setTimeout(() => {
          Taro.canvasToTempFilePath({
            canvas,
            success: (result) => {
              setPosterUrl(result.tempFilePath);
              setPreviewFlag(true);
              Taro.hideLoading();
            }
          });
        }, 300);
      });
  };

  const previewImg = () => {
    if (goodsList.length === 0) {
        Taro.showToast({ title: '请先选择物品', icon: 'none' });
        return;
    }else if (!imgUrl) {
        Taro.showToast({ title: '请上传生活照', icon: 'none' });
        return;
    }

    drawPoster();
  };

  const onUpload = () => {
    Taro.chooseImage({
      count: 1,
      success: (res) => {
        setImgUrl(res.tempFilePaths[0]);
      }
    });
  };

  const saveToAlbum = () => {
    Taro.saveImageToPhotosAlbum({
      filePath: posterUrl,
      success: () => Taro.showToast({ title: '已保存到相册' })
    });
  };

  return (
    <View className='myLiving'>
      {/* 隐藏的画布，只用于生成海报 */}
      <Canvas 
        type='2d' 
        id='posterCanvas' 
        style={{ width: '375px', height: '600px', position: 'fixed', left: '-9999px' }} 
      />

      {!previewFlag ? (
        <View className='header'>
          <GoodsDisplaySection
            categories={reduxCategories}
            onSelectionChange={onSelectionChange}
            isMultiSelect={true}
            // ...其他传参
          />
          <ShowGoods data={goodsList} />
          
          <View className='uploadCom' onClick={onUpload}>
            <View className='uploadLabel'><Text>选择生活照：</Text></View>
            <View className='imgBox'>
              {imgUrl && <Image src={imgUrl} className='uploadImg' mode='aspectFit' />}
            </View>
          </View>
          
          <Text className='homeButton' onClick={previewImg}>预览海报</Text>
        </View>
      ) : (
        <View className='preview-container'>
          <Image src={posterUrl} className='poster-preview-img' mode='widthFix' />
          <View className='btn-group'>
            <Text className='homeButton' onClick={() => setPreviewFlag(false)}>返回修改</Text>
            <Text className='homeButton' onClick={saveToAlbum}>保存图片</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default Index;