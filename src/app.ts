import { Component, PropsWithChildren } from 'react'

class App extends Component<PropsWithChildren> {
  componentDidMount() {
    if (process.env.TARO_ENV === 'weapp') {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const Taro = require('@tarojs/taro')
      Taro.cloud.init({
        env: 'your-env-id',
        traceUser: true
      })
    }
  }

  render() {
    return this.props.children
  }
}

export default App
