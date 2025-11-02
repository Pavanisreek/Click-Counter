// Write your code here
import {Component} from 'react'
import './index.css'

class ClickCounter extends Component {
  state = {count: 0}

  onIncrement = () => {
    this.setState(e => ({count: e.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="con">
        <h1 className="head">
          The Button has been clicked <span className="c">{count}</span> times
        </h1>
        <p className="para">Click the button to increase the count!</p>
        <div>
          <button type="button" className="but" onClick={this.onIncrement}>
            Click Me!
          </button>
        </div>
      </div>
    )
  }
}

export default ClickCounter
