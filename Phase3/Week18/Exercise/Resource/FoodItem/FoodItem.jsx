import { Component } from 'react'

export default class FoodItem extends Component {
  render() {
    return (
        <div class="single-food">
          <div class="img">
            <img
              src={this.props.img}
            />
          </div>
          <div class="title-price">
            <h3>{this.props.title}</h3>
            <p>{this.props.price}</p>
          </div>
          <div class="food-desc">
            {this.props.description}
          </div>
        </div>
    )
  }
}
