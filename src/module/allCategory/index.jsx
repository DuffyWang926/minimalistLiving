import { Component } from 'react'
import Taro, { getCurrentInstance } from '@tarojs/taro'
import { View, Image, Text } from '@tarojs/components'
import './index.scss'
import { connect } from "../../utils/connect";
import {
    getCategories,

} from "../../actions/categories";

const mapStateToProps = (state)=>{
    const { home } = state
    const { userInfo } = home
    const { userId } = userInfo
    
      return {
        userId,
        
      }
  
  }
  const mapDispatchToProps = (dispatch) =>{
    return {
      
      
      
      
    }
  }
  @connect( mapStateToProps , mapDispatchToProps )
export default class Index extends Component {
  constructor(){
    super()

    const today = new Date();
    const dayOfWeek = today.getDay();

    let nextFriday = new Date(today);
    nextFriday.setDate(today.getDate() + (5 - dayOfWeek) );
    nextFriday.setHours(20, 0, 0, 0);
    let nextSaturday = new Date(today);
    nextSaturday.setDate(today.getDate() + (6 - dayOfWeek));
    nextSaturday.setHours(20, 0, 0, 0); 
    
    let startDay = ''
    let endDay = ''
    const thisSaturday = new Date(today);
    thisSaturday.setDate(thisSaturday.getDate() + 1);
    thisSaturday.setHours(20, 0, 0, 0); 
    const thisFriday = new Date(today);
    thisFriday.setDate(thisFriday.getDate() - 1);
    thisFriday.setHours(20, 0, 0, 0); 
    today.setHours(20, 0, 0, 0); 
    if(dayOfWeek == 5){
      startDay = today
      endDay = thisSaturday
    }else if(dayOfWeek == 6){
      startDay = thisFriday
      endDay = today
    }else{
      startDay = nextFriday
      endDay = nextSaturday
    }
    function formatDate(date) {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 月份从0开始，所以加1
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    this.state={
        startDay:formatDate(startDay),
        endDay:formatDate(endDay),
        endCashDay:formatDate(nextFriday),
        startDayTime:startDay.getTime(),
        endDayTime:endDay.getTime(),
      
      
    }
  }
  componentDidMount(){
  }

  
 

  
 

  render () {
    
    
   
    
    return (
        <View className='welfare'>
            
        </View>
    )
  }
}
