import { Component } from "react";
import Header from "./Components/Header/Header";
import "./App.css";
import FoodList from "./Components/FoodList/FoodList";
export default class App extends Component {
  render() {
    return (
      <div className="all-container">
        <Header />
        <FoodList/>
      </div>
    );
  }
}
