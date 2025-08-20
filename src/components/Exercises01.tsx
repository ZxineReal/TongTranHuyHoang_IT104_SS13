import React, { Component } from 'react'

interface State {
    name: string
}

export default class Exercises01 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {name: "Nguyễn Văn A"}
    }
  render() {
    return (
      <div>
        <h1>Họ và Tên: {this.state.name}</h1>
      </div>
    )
  }
}
