export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/free/index',
    'pages/share/index',
    'pages/mine/index',
    'pages/templates/index',
    'pages/editor/index',
    'pages/preview/index',
    'pages/photo/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '个人简历',
    navigationBarTextStyle: 'black'
  },
  cloud: true
})
