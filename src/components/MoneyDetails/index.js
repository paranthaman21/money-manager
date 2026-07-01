import {Component} from 'react'

class MoneyDetails extends Component {
  render() {
    const {balance, income, expenses} = this.props

    return (
      <div>
        <div>
          <p>Your Balance</p>
          <p>₹ {balance}</p>
        </div>

        <div>
          <p>Your Income</p>
          <p>₹ {income}</p>
        </div>

        <div>
          <p>Your Expenses</p>
          <p>₹ {expenses}</p>
        </div>
      </div>
    )
  }
}

export default MoneyDetails
