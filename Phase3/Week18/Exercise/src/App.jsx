import { Component } from "react";
import menuData from "../src/assets/Resource/data";
import Header from "./Components/Header/Header";
import FoodItem from "./Components/FoodItem/FoodItem";
import "./App.css";
export default class App extends Component {
  render() {
    return (
      <div className="all-container">
        <Header />
        <div className="foods-container">
          {menuData.map((singleItem) => {
            return (
              <FoodItem
                key={singleItem.id}
                img={singleItem.img}
                title={singleItem.title}
                price={singleItem.price}
                description={singleItem.desc}
              />
            );
          })}
        </div>
      </div>
    );
  }
}
