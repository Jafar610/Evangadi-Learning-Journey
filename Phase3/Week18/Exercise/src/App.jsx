import { Component } from "react";
import menuData from "../src/assets/Resource/data";
import Header from "./Components/Header/Header";
import FoodItem from "./Components/FoodItem/FoodItem";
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
