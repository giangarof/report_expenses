const Form = ({
    income, savings, expenses, remaining,
    handleChangeIncome, inputIncome, handleSubmitIncome,
    handleChangeSavings, savingsInput, handleSubmitSavings,
    handleSubmitExpense, handleChangeExpense, inputExpenses,
    generateReport


}) => {
    
return (
  <div className="container py-5">

    {/* Dashboard header */}
    <div className="mb-4">
      <h2 className="fw-bold">Finance Dashboard</h2>
      <p className="text-muted">
        Manage your monthly income, savings and expenses.
      </p>
    </div>

    {/* Financial overview */}
    <div className="row g-3 mb-4">

      <div className="col-md-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <p className="text-muted mb-1">Monthly Income</p>
          <h3 className="fw-bold text-success">
            ${income || 0}
          </h3>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <p className="text-muted mb-1">Monthly Savings</p>
          <h3 className="fw-bold text-primary">
            ${savings || 0}
          </h3>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <p className="text-muted mb-1">Available Balance</p>
          <h3 className="fw-bold">
            ${remaining}
          </h3>
        </div>
      </div>

    </div>

    {/* Income and savings */}
    <div className="row g-3 mb-4">

      <div className="col-md-6">
        <div className="card border-0 shadow-sm p-4 h-100">
          <h5 className="fw-bold mb-3">Update Income</h5>

          <label htmlFor="income" className="form-label">
            Monthly income
          </label>

          <div className="input-group">
            <span className="input-group-text">$</span>
            <input
              type="number"
              id="income"
              name="income"
              min={1}
              className="form-control"
              onChange={handleChangeIncome}
              value={inputIncome}
            />
            <button
              className="btn btn-primary"
              onClick={handleSubmitIncome}
            >
              Update
            </button>
          </div>
        </div>
      </div>

      <div className="col-md-6">
        <div className="card border-0 shadow-sm p-4 h-100">
          <h5 className="fw-bold mb-3">Update Savings</h5>

          <label htmlFor="savings" className="form-label">
            Monthly savings
          </label>

          <div className="input-group">
            <span className="input-group-text">$</span>
            <input
              type="number"
              id="savings"
              name="savings"
              min={1}
              className="form-control"
              onChange={handleChangeSavings}
              value={savingsInput}
              disabled={!income}
            />
            <button
              className="btn btn-primary"
              onClick={handleSubmitSavings}
              disabled={!income}
            >
              Save
            </button>
          </div>
        </div>
      </div>

    </div>

    {/* Add expense */}
    <div className="card border-0 shadow-sm p-4 mb-4">

      <h5 className="fw-bold mb-3">Add New Expense</h5>

      <form onSubmit={handleSubmitExpense}>

        <div className="row g-3 align-items-end">

          <div className="col-md-5">
            <label htmlFor="name" className="form-label">
              Expense name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              placeholder="e.g. Groceries"
              onChange={handleChangeExpense}
              value={inputExpenses.name}
              disabled={!income}
            />
          </div>

          <div className="col-md-5">
            <label htmlFor="amount" className="form-label">
              Amount
            </label>
            <div className="input-group">
              <span className="input-group-text">$</span>
              <input
                type="number"
                id="amount"
                min={1}
                name="amount"
                className="form-control"
                placeholder="0.00"
                onChange={handleChangeExpense}
                value={inputExpenses.amount}
                disabled={!income}
              />
            </div>
          </div>

          <div className="col-md-2">
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={!income}
            >
              Add
            </button>
          </div>

        </div>

      </form>
    </div>

    {/* Summary and expenses */}
    <div className="row g-3">

      <div className="col-md-5">
        <div className="card border-0 shadow-sm p-4 h-100">

          <h5 className="fw-bold mb-4">Monthly Summary</h5>

          <div className="d-flex justify-content-between mb-3">
            <span className="text-muted">Income</span>
            <strong>${income}</strong>
          </div>

          <div className="d-flex justify-content-between mb-3">
            <span className="text-muted">Savings</span>
            <strong>${savings}</strong>
          </div>

          <div className="d-flex justify-content-between mb-3">
            <span className="text-muted">Expenses</span>
            <strong>
              ${income - savings - remaining}
            </strong>
          </div>

          <hr />

          <div className="d-flex justify-content-between">
            <span className="fw-bold">Remaining balance</span>
            <strong className="text-success">
              ${remaining}
            </strong>
          </div>

        </div>
      </div>

      <div className="col-md-7">
        <div className="card border-0 shadow-sm p-4 h-100">

          <h5 className="fw-bold mb-3">Recent Expenses</h5>

          {expenses.length > 0 ? (

            expenses.map((x) => (
              <div
                key={x.id}
                className="d-flex justify-content-between align-items-center border-bottom py-3"
              >
                <span className="fw-medium">{x.name}</span>
                <strong>${x.amount}</strong>
              </div>
            ))

          ) : (
            <p className="text-muted text-center py-4">
              No expenses to display.
            </p>
          )}

        </div>
      </div>

    </div>

    {/* Report */}
    <div className="d-flex justify-content-end mt-4">
      <button
        className="btn btn-dark px-4"
        onClick={generateReport}
      >
        Generate Report
      </button>
    </div>

  </div>
);

}
 
export default Form;