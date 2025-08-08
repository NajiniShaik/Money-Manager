// Write your code here
import './index.css'

const MoneyDetails = props => {
  const {balance, income, expenses} = props

  return (
    <div className="cards-list">
      <div className="detailed-card balance-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
          alt="balance"
          className="logo"
        />
        <div className="card">
          <p className="label">Your Balance</p>
          <p className="amount" data-testid="balanceAmount">
            RS {balance}
          </p>
        </div>
      </div>

      <div className="detailed-card income-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
          alt="income"
          className="logo"
        />
        <div className="card">
          <p className="label">Your Income</p>
          <p className="amount" data-testid="incomeAmount">
            RS {income}
          </p>
        </div>
      </div>

      <div className="detailed-card expenses-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
          alt="expenses"
          className="logo"
        />
        <div className="card">
          <p className="label">Your Expenses</p>
          <p className="amount" data-testid="expensesAmount">
            RS {expenses}
          </p>
        </div>
      </div>
    </div>
  )
}
export default MoneyDetails
