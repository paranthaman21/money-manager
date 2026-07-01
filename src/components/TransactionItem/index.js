import {Component} from 'react'

class TransactionItem extends Component {
  render() {
    const {historyDetails, deleteTransaction} = this.props
    const {titleName, amountEntered, typeChoosed} = historyDetails

    return (
      <li>
        <div>
          <p>{titleName}</p>
          <p>{amountEntered}</p>
          <p>{typeChoosed}</p>
        </div>
        <button
          type="button"
          onClick={() => deleteTransaction(historyDetails.id)}
          data-testid="delete"
        >
          Delete
        </button>
      </li>
    )
  }
}

export default TransactionItem
