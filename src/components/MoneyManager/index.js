import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    title: '',
    amount: '',
    type: transactionTypeOptions[0].optionId,
    historyList: [],
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onChangeType = event => {
    this.setState({type: event.target.value})
  }

  onAddAmount = event => {
    event.preventDefault()

    const {title, amount, type} = this.state

    if (title === '' || amount === '') {
      return
    }

    const selectedType = transactionTypeOptions.find(
      each => each.optionId === type,
    )

    const newHistory = {
      id: uuidv4(),
      titleName: title,
      amountEntered: amount,
      typeChoosed: selectedType.displayText,
    }

    this.setState(prevState => ({
      historyList: [...prevState.historyList, newHistory],
      title: '',
      amount: '',
      type: transactionTypeOptions[0].optionId,
    }))
  }

  deleteTransaction = id => {
    this.setState(prevState => ({
      historyList: prevState.historyList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {title, amount, type, historyList} = this.state

    const income = historyList
      .filter(each => each.typeChoosed === 'Income')
      .reduce((acc, each) => acc + Number(each.amountEntered), 0)

    const expenses = historyList
      .filter(each => each.typeChoosed === 'Expenses')
      .reduce((acc, each) => acc + Number(each.amountEntered), 0)

    const balance = income - expenses

    return (
      <div>
        <div>
          <h1>Hi, Richard</h1>
          <p>Welcome back to your Money Manager</p>
        </div>

        <MoneyDetails balance={balance} income={income} expenses={expenses} />

        <form onSubmit={this.onAddAmount}>
          <label htmlFor="title">TITLE</label>
          <input
            id="title"
            type="text"
            placeholder="TITLE"
            value={title}
            onChange={this.onChangeTitle}
          />

          <label htmlFor="amount">AMOUNT</label>
          <input
            id="amount"
            type="number"
            placeholder="AMOUNT"
            value={amount}
            onChange={this.onChangeAmount}
          />

          <label htmlFor="type">TYPE</label>
          <select id="type" value={type} onChange={this.onChangeType}>
            {transactionTypeOptions.map(eachType => (
              <option key={eachType.optionId} value={eachType.optionId}>
                {eachType.displayText}
              </option>
            ))}
          </select>

          <button type="submit">Add</button>
        </form>

        <div>
          <h2>History</h2>

          <div>
            <p>Title</p>
            <p>Amount</p>
            <p>Type</p>
          </div>

          <ul>
            {historyList.map(eachHistory => (
              <TransactionItem
                key={eachHistory.id}
                historyDetails={eachHistory}
                deleteTransaction={this.deleteTransaction}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default MoneyManager
