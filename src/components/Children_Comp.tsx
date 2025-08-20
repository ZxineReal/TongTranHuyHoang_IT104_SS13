import React, { Component } from 'react'

interface Props {
    name: string
}

export default class Children_Comp extends Component<Props> {
  render() {
    return (
      <div>
        <h1>Họ và tên component con: {this.props.name}</h1>
      </div>
    )
  }
}
