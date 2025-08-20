import React, { Component } from "react";
import Children_Component from "./Children_Component";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default class Parent_Component extends Component<object, Product> {
  constructor(props: object) {
    super(props);
    this.state = {
      id: 1,
      name: "Bưởi ba roi",
      price: 16000,
      quantity: 6,
    };
  }
  render() {
    return (
      <div>
        <Children_Component
          id={this.state.id}
          name={this.state.name}
          price={this.state.price}
          quantity={this.state.quantity}
        />
      </div>
    );
  }
}
