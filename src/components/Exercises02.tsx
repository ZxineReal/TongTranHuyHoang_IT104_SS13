import React, { Component } from "react";

interface State {
  id: number;
  name: string;
  dateOfBirth: string;
  address: string;
}

export default class Exercises02 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
        id: 1,
        name: "Nguyễn Văn A",
        dateOfBirth: "01/01/2000",
        address: "Thanh Xuân, Hà Nội"
    }
  }
  render() {
    return <div>
        <h1>Thông tin cá nhân:</h1>
        <h2>ID: {this.state.id}</h2>
        <h2>Tên: {this.state.name}</h2>
        <h2>Ngày sinh: {this.state.dateOfBirth}</h2>
        <h2>Địa chỉ: {this.state.address}</h2>
    </div>;
  }
}
