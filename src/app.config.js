export default {
  pages: [
    'pages/index/index',
    'pages/product/index',
    'pages/login/index',
    'pages/mine/index',
    'pages/upload/index',
  ],
  "subPackages": [
    {
      "root": "module",
      "pages": [
        "tips/pages/index",
        "search/index",
        "category/index",
        "allcategory/index",
        "myliving/index",
        
        
      ],
    }
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  },
}
