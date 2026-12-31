import { Component } from 'react'
import FoodItem from '../FoodItem/FoodItem';

export default class FoodList extends Component {
  render() {
    return (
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
    )
  }
}
