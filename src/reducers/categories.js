import Taro from '@tarojs/taro'

  
  const INITIAL_STATE = {
    categoriesList:[
          {
            id: '0',
            title: '全部',
            parentId: null,
            path: '0',
            sortOrder: 0,
            children: [
              {
                id: '1',
                title: '数码',
                parentId: '0',
                path: '0/1',
                sortOrder: 0,
                children: []
              },
              {
                id: '2',
                title: '护肤品',
                parentId: '0',
                path: '0/2',
                sortOrder: 1,
                children: []
              },
              {
                id: '3',
                title: '日用品',
                parentId: '0',
                path: '0/3',
                sortOrder: 1,
                children: []
              },
              {
                id: '4',
                title: '衣柜',
                parentId: '0',
                path: '0/4',
                sortOrder: 1,
                children: []
              },
              {
                id: '5',
                title: '鞋子',
                parentId: '0',
                path: '0/5',
                sortOrder: 1,
                children: []
              },
              {
                id: '6',
                title: '厨具',
                parentId: '0',
                path: '0/6',
                sortOrder: 1,
                children: []
              },
            ]
          },
          
        ],
  }
  
  export default function categories (state = INITIAL_STATE, action) {
    if(action.type ==  "GETCATEGORIES"){
      const { data = [] } = action.payload 
      let categoriesList = data
      return {
        ...state,
        categoriesList:categoriesList
      }

    }else if(action.type ==  "SAVECATEGORIES"){
      const { categoriesList = [] } = action.payload 
      return {
        ...state,
        categoriesList:categoriesList
      }

    }
    return state
    
  }
  