// Write your code here
import './index.css'

const TransactionItem = props => {
  const {transactionDetails, onDeleteTransaction} = props

  const {id, title, amount, type} = transactionDetails

  if (title === '' || amount === '' || isNaN(amount)) {
  alert('Enter valid title and amount')
  return
  }

  const onClickDeleteBtn = () => {
    onDeleteTransaction(id)
  }

  const typeResult = type === 'INCOME' ? 'Income' : 'Expenses'

  return (
    <li className="item-card">
      <p className="col-value">{title}</p>
      <p className="col-value">Rs {amount}</p>
      <p className="col-value">{typeResult}</p>

      <button
        className="delete-btn"
        type="button"
        data-testid="delete"
        onClick={onClickDeleteBtn}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
          alt="delete"
          className="delete-img"
        />
      </button>
    </li>
  )
}

export default TransactionItem
