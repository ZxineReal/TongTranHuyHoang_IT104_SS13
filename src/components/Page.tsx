import React, { Component } from "react";

interface State {
  theme: string;
  language: string;
}

export default class Page extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      theme: "light",
      language: "vietnamese",
    };
  }

  render() {
    return (
      <div style={this.state.theme === "light" ? {backgroundColor : "white", color: "black"}: {backgroundColor : "black", color: "white"}}>
        <h2>
          Nền:{" "}
          {this.state.theme === "light"
            ? "Sáng"
            : this.state.theme === "dark"
            ? "Tối"
            : "Không xác định"}
        </h2>
        <h2>
          Ngôn ngữ:{" "}
          {this.state.language === "vietnamese"
            ? "Tiếng Việt"
            : this.state.language === "english"
            ? "English"
            : "Không xác định"}
        </h2>
      </div>
    );
  }
}
