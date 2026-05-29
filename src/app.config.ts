export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/templates/index',
    'pages/editor/index',
    'pages/preview/index',
    'pages/photo/index',
    'pages/mine/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '求职简历在线制作',
    navigationBarTextStyle: 'black'
  },
  cloud: true
})
