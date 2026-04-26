
const INITIAL_STATE = {
    productId:'',
    products:[],
    categoryId:'', 
    categoryPath:'',  
    page:1,
    pageSize:10,
    hasMore:true,
    allPrice: '', // 所有的总价
    allQuantity: 0 
    
}
  
export default function product (state = INITIAL_STATE, action) {
  if(action.type ==  "PUBLISH"){
    let isPublished = true
    return {
      ...state,
      isPublished
      
    }

  }else if( action.type ==  "GetPRODUCTS" ){
    const { data = [], isRefresh } = action.payload;
    const { products, pageSize } = state;

    let nextRaw = isRefresh ? data : products.concat(data);

    // 初始化汇总变量
    let allPrice = 0;
    let allQuantity = nextRaw.length;
    const nowDate = new Date();

    // 辅助函数：根据价格获取回本基数 (breakEvenNum)
    const getBreakEvenNum = (price) => {
      if (price < 100) return 30;
      if (price < 200) return 45;
      if (price < 300) return 60;
      if (price < 500) return 90;
      if (price < 1000) return 120;
      if (price < 3000) return 240;
      if (price < 5000) return 300;
      // 5000以上线性递增：每增加100元，增加3次基数 (即 300 + (price-5000)*0.03)
      return 300 + Math.floor((price - 5000) * 0.03);
    };

    // 遍历处理每个商品
    const next = nextRaw.map(item => {
      let showPrice = null;
      let isBreakEven = false;
      
      const price = parseFloat(item.price) || 0;
      allPrice += price; // 累计总价

      // 获取该商品的回本基数
      const breakEvenNum = getBreakEvenNum(price);
      let currentCount = 0; // 当前已使用的次数或天数
      if (item.costMode == '1') {
        // 模式 1: 按次数
        currentCount = parseInt(item.times) || 0;
      } 
      else if (item.costMode == '2') {
        // 模式 2: 按天数
        const itemDate = new Date(item.itemDate);
        const diffTime = Math.abs(nowDate - itemDate);
        // 天数计算，哪怕是今天也算1天
        currentCount = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
      }

      // 计算 showPrice (剩余回本价值)
      // 公式：总价 - (总价 / 基数 * 已用单位)
      if (item.costMode == '1' || item.costMode == '2') {
        const amortization = price / breakEvenNum; // 每次/每天摊销多少钱
        showPrice = price - (amortization * currentCount);
        
        // 如果算出来小于 0，说明已经彻底回本，设为 0
        if (showPrice < 0) showPrice = 0;
      } else {
        // 模式 3: 不计算
        showPrice = null;
      }

      // 2. 判断是否回本 (isBreakEven)
      // 逻辑：如果剩余价值小于 1 元，则认为已回本
      if (showPrice !== null && showPrice < 1) {
        isBreakEven = true;
      }
      return {
        ...item,
        breakEvenNum, // 顺便把这个存进去，方便前端展示“目标次数”
        showPrice: showPrice !== null ? showPrice.toFixed(2) : null,
        isBreakEven
      };
    });

    let hasMore = true;
    if (data && data.length < pageSize) {
      hasMore = false;
    }

    return {
      ...state,
      products: next,
      hasMore,
      allPrice: allPrice.toFixed(2),
      allQuantity: allQuantity
    };

  }else if( action.type ==  "GetUSERPRODUCTS" ){
    const { data = [], isRefresh } = action.payload
    const { userProducts, userPageSize } = state
    let next = []
    if(isRefresh){
      next = data
    }else{
      next = userProducts.concat(data)
    }
    console.log("GetUSERPRODUCTS",action.payload)
    let userHasMore = true
    if(data && data.length < userPageSize){
      userHasMore = false
    }
    return {
      ...state,
      userProducts:next,
      userHasMore,
    }
    
  }else if( action.type ==  "CHANGEPAGE" ){
    console.log("CHANGEPAGE",action.payload)
    return {
      ...state,
      ...action.payload,
    }
  }if( action.type ==  "CHANGECATEGORY" ){
    console.log("CHANGECATEGORY",action.payload)
    return {
      ...state,
      ...action.payload,
    }
  }
  
  return state
  
}
  