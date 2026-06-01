import { Component, PropsWithChildren } from "react";
import "./tailwind.css";
import "./app.scss";

class App extends Component<PropsWithChildren> {
  componentDidMount() {
    // 本地模式：简历与图片文件均存储在用户本地，无需云开发初始化
  }

  render() {
    return this.props.children;
  }
}

export default App;
