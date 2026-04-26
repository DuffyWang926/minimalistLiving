import Taro from "@tarojs/taro";
import { View, Input, Text, Image } from "@tarojs/components";
import { useState } from "react";
import "./index.scss";
const totalImg = require("@/assets/icon/all.svg")
const arrowImg = require("@/assets/icon/arrowRight.svg")
const TotalCard = ({props}) => {
  const { price, quantity, searchClick, url } = props
  const boxClick = () =>{
    if(url){
      Taro.redirectTo({
        url
      });
    }else{
      searchClick()
    }
  }
 

  return (
    <View className="totalCard" onClick={ () =>{boxClick()}}>
      <View className="cardLeft" >
        <Image className='iconImg' src={totalImg}></Image>
        <View className="leftBox" >
          <View className="leftLabel" >
            全部
          </View>
          <View className="leftPrice" >
            ￥{price}
          </View>

        </View>
      </View>
      <View className="cardRight" >
        <View className="cardQuantity" >
          {quantity}
        </View>
        <Image className='arrowRight' src={arrowImg}></Image>
      </View>

    </View>
  );
};

export default TotalCard
