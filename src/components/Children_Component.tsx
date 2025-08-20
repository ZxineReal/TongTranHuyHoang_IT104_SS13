import React, { Component } from "react";

interface Props {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default class Children_Component extends Component<Props> {
  render() {
    return <div>
        <h1>Dữ liệu trong component con:</h1>
        <h2>Id: {this.props.id}</h2>
        <h2>Product Name: {this.props.name}</h2>
        <h2>Price: {this.props.price}</h2>
        <h2>Quantity: {this.props.quantity}</h2>
    </div>;
  }
}
