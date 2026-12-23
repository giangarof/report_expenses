import { useEffect, useState } from 'react'

import './App.css'
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Form from './components/Form';

function App() {
  const [income,setIncome]= useState(0)
  const [inputIncome, setInputIncome] = useState(0)


  const [expenses, setExpenses] = useState([])
  const [inputExpenses, setInputExpenses] = useState({
    name:"",
    amount:0
  })


  const [savings, setSavings] = useState(0)
  const [savingsInput, setSavingsInput] = useState(0)



  let totalExpenses = expenses.reduce((total, expense) => total + Number(expense.amount),0)
  
  
  let remaining = income - totalExpenses - savings

  // handle change Income
  const handleChangeIncome = (e) => {
    e.preventDefault()
    const {value} = e.target
    // console.log(e.target)
    setInputIncome(value)
  }

  // submit Income
  const handleSubmitIncome = (e) => {
    e.preventDefault()
    setIncome(Number(inputIncome))
    setInputIncome(0)
  }


  // handle change expenses
  const handleChangeExpense = (e) => {
    e.preventDefault()
    // console.log(e.target.value)
    setInputExpenses({
      ...inputExpenses,

      [e.target.name]:e.target.value
    })
    
  }

  // add expenses to state
  const handleSubmitExpense = (e) => {
    e.preventDefault()
    // console.log(inputExpenses)

    setExpenses((prev) => [{

      ...inputExpenses, 
      id: crypto.randomUUID(),
    }, ...prev
    ])

    setInputExpenses({
      name:"",
      amount:0
    })
    
  }

  const handleChangeSavings = (e) =>{
    e.preventDefault()
    const {value} = e.target
    setSavingsInput(value)
    
  }

  const handleSubmitSavings = (e) => {
    e.preventDefault()
    setSavings(Number(savingsInput))

    if(Number(savingsInput) > income){
      alert('error')
    }
    setSavingsInput(0)
  }



  
const generateReport = () => {

  const doc = new jsPDF();

  // Report configuration
  const margin = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const textWidth = pageWidth - margin * 2;

  let y = 20;

  // Format currency
  const formatCurrency = (value) =>
    `$${Number(value || 0).toFixed(2)}`;

  // Add a section title
  const addSectionTitle = (title) => {
    y += 10;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(title, margin, y);
    y += 10;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
  };

  // Add paragraphs and handle line wrapping
  const addParagraph = (paragraph) => {

    const lines = doc.splitTextToSize(paragraph, textWidth);

    // Check if another page is needed
    if (y + lines.length * 6 > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }

    doc.text(lines, margin, y);

    y += lines.length * 6 + 4;
  };


  // 1. Report header
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('Financial Report', margin, y);

  y += 10;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, y);


  // 2. Financial overview
  addSectionTitle('Financial Overview');

  const overview = [
    ['Monthly Income', formatCurrency(income)],
    ['Monthly Savings', formatCurrency(savings)],
    ['Total Expenses', formatCurrency(totalExpenses)],
    ['Remaining Balance', formatCurrency(remaining)]
  ];

  autoTable(doc, {
    startY: y,
    head: [['Description', 'Amount']],
    body: overview,
    theme: 'striped',
    margin: { left: margin, right: margin },
    styles: {
      fontSize: 10,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [40, 55, 80]
    }
  });

  y = doc.lastAutoTable.finalY;


  // 3. Expense breakdown
  addSectionTitle('Expense Breakdown');

  const expenseRows = expenses.length > 0
    ? expenses.map((x) => [
        x.name,
        formatCurrency(x.amount)
      ])
    : [['No expenses recorded', '$0.00']];

  autoTable(doc, {
    startY: y,
    head: [['Expense', 'Amount']],
    body: expenseRows,
    theme: 'striped',
    margin: { left: margin, right: margin },
    styles: {
      fontSize: 10,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [40, 55, 80]
    }
  });

  y = doc.lastAutoTable.finalY;


  // 4. Financial status
  addSectionTitle('Financial Status');

  if (remaining < 0) {

    addParagraph(
      `You exceeded your available monthly budget by ${formatCurrency(Math.abs(remaining))}.`
    );

  } else if (remaining === 0) {

    addParagraph(
      'You have used your entire available monthly budget.'
    );

  } else {

    addParagraph(
      `You have ${formatCurrency(remaining)} remaining after your savings and expenses.`
    );

  }


  // 5. Financial analysis
  addSectionTitle('Financial Analysis');

  const paragraphs = [

    `Your monthly income is ${formatCurrency(income)}. You allocate ${formatCurrency(savings)} to savings and spend ${formatCurrency(totalExpenses)} on expenses.`,

    `Your available balance is calculated by subtracting your savings and expenses from your monthly income.`,

    remaining < 0
      ? `Your expenses and savings exceed your income by ${formatCurrency(Math.abs(remaining))}. Consider reviewing your spending habits and adjusting your budget.`
      : remaining === 0
        ? 'Your entire income has been allocated. Consider reviewing your budget to create additional financial flexibility.'
        : `You currently have ${formatCurrency(remaining)} available. Consider maintaining your savings contributions and monitoring your expenses.`

  ];

  paragraphs.forEach(addParagraph);


  // 6. Export PDF
  doc.save('financial-report.pdf');

};



  // Mounting
  useEffect(() => {
    console.log('mounted')
  },[])


  // Update Budget
  useEffect(() => {
    console.log('Income has been updated')
  },[income])

  return (
    <Form income={income} savings={savings} expenses={expenses} remaining={remaining}
    handleChangeIncome={handleChangeIncome} inputIncome={inputIncome} handleSubmitIncome={handleSubmitIncome}
    handleChangeSavings={handleChangeSavings} savingsInput={savingsInput} handleSubmitSavings={handleSubmitSavings}
    handleSubmitExpense={handleSubmitExpense} handleChangeExpense={handleChangeExpense} inputExpenses={inputExpenses}
    generateReport={generateReport}
    
    
    />
  )
}

export default App
