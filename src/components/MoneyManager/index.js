import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

import TransactionItem from '../TransactionItem'

import './index.css'

import MoneyDetails from '../MoneyDetails'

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

// Write your code here
const initialTransactionsList = [
  {
    id: '1',
    title: 'Salary',
    amount: '5000',
    type: 'INCOME',
  },
  {
    id: '2',
    title: 'Food',
    amount: '1000',
    type: 'EXPENSES',
  },
]

class MoneyManager extends Component {
  state = {
    title: '',
    amount: '',
    type: 'INCOME',
    transactionsList: initialTransactionsList,
  }

  addTransactions = event => {
    event.preventDefault()

    const {title, amount, type} = this.state

    const newObj = {
      id: uuidv4(),
      title,
      amount,
      type,
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newObj],
      title: '',
      amount: '',
      type: '',
    }))
  }

  updateTitle = event => {
    this.setState({title: event.target.value})
  }

  updateAmount = event => {
    this.setState({amount: event.target.value})
  }

  updateType = event => {
    console.log(event.target.value)
    this.setState({type: event.target.value})
  }

  getTotalIncome = () => {
    const {transactionsList} = this.state

    return transactionsList.reduce((acc, eachObj) => {
      if (eachObj.type === 'INCOME') {
        return acc + parseInt(eachObj.amount)
      }
      return acc
    }, 0)
  }

  getTotalExpenses = () => {
    const {transactionsList} = this.state

    return transactionsList.reduce((acc, eachObj) => {
      if (eachObj.type === 'EXPENSES') {
        return acc + parseInt(eachObj.amount)
      }
      return acc
    }, 0)
  }

  onDeleteTransaction = transactionId => {
    const {transactionsList} = this.state
    const filteredList = transactionsList.filter(
      eachObj => eachObj.id !== transactionId,
    )
    this.setState({transactionsList: filteredList})
  }

  render() {
    const {title, amount, type, transactionsList} = this.state

    const totalIncome = this.getTotalIncome()

    const totalExpenses = this.getTotalExpenses()

    const totalBalance = totalIncome - totalExpenses

    return (
      <div className="container">
        <div className="detailed-container">
          <div className="greeting-container">
            <h1 className="greet">Hi, USER</h1>
            <p className="caption">
              Welcome back to your <span className="name">Money Manager</span>
            </p>
          </div>

          <MoneyDetails
            balance={totalBalance}
            income={totalIncome}
            expenses={totalExpenses}
          />

          <div className="form-and-history-container">
            <form className="form-container" onSubmit={this.addTransactions}>
              <h1 className="title">Add Transaction</h1>
              <div className="form-card">
                <label htmlFor="title" className="input-label">
                  TITLE
                </label>
                <input
                  id="title"
                  type="text"
                  className="input-element"
                  placeholder="TITLE"
                  value={title}
                  onChange={this.updateTitle}
                />
              </div>
              <div className="form-card">
                <label htmlFor="amount" className="input-label">
                  AMOUNT
                </label>
                <input
                  id="amount"
                  type="text"
                  className="input-element"
                  placeholder="AMOUNT"
                  value={amount}
                  onChange={this.updateAmount}
                />
              </div>
              <div className="form-card">
                <label htmlFor="type" className="input-label">
                  TITLE
                </label>
                <select
                  id="type"
                  className="input-element"
                  value={type}
                  onChange={this.updateType}
                >
                  {transactionTypeOptions.map(eachOption => (
                    <option
                      name="type"
                      value={eachOption.optionId}
                      key={eachOption.optionId}
                    >
                      {eachOption.displayText}
                    </option>
                  ))}
                </select>
              </div>
              <button className="add-btn" type="submit">
                Add
              </button>
            </form>

            <div className="history-container">
              <h1 className="title">History</h1>
              <ul className="transactions-list">
                <li className="title-row">
                  <p className="row-title">Title</p>
                  <p className="row-title">Amount</p>
                  <p className="row-title">Type</p>
                </li>

                {transactionsList.map(eachItem => (
                  <TransactionItem
                    transactionDetails={eachItem}
                    onDeleteTransaction={this.onDeleteTransaction}
                    key={eachItem.id}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
