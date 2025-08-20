import React, { Component } from "react";
import Children_Comp from "./Children_Comp";

interface State {
  name: string;
}

export default class Parent_Comp extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "Nguyễn Văn A",
    };
  }
  render() {
    return (
      <div>
        <h1>Họ và Tên component cha: {this.state.name}</h1>
        <Children_Comp name={this.state.name} />
      </div>
    );
  }
}
