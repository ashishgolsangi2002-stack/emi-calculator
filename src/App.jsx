import {useState} from  'react'
import './App.css'

function App(){
  const[amount, setAmount]= useState('')
  const[rate, setRate]= useState('')
  const[tenure, setTenure]= useState('')
  const[emi, setEmi]= useState(null)

  function calculateEmi(event){
    event.preventDefault()

    const principal= Number(amount)
    const annualRate= Number(rate)
    const months= Number(tenure)
    const monthlyRate= annualRate/100/12 

    let monthlyEmi

    if(monthlyRate==0){
      monthlyEmi= principal/months
    }
    else{
      const factor= Math.pow(1+monthlyRate, months)
      montlyEmi= (principal*monthlyRate*factor)/(factor-1)
    }

    setEmi(monthlyEmi)

  }

  return(
    <main className="calculator">
      <h1> EMI Calculator</h1>
      <p> Find your estimated monthly loan payment.</p>

      <form onSubmit={calculateEmi}>
<label htmlFor="amount">Loan amount (₹)</label>
<input
id="amount"
type="number"
min="1"
step="any"
value={amount}
onChange={(event)=> {
  setAmount(event.target.value)
  setEmi(null)
}}
required
/>
<label htmlFor="rate">Annual interest rate (%)</label>
<input
id="rate"
type="number"
min="0"
step="any"
value={rate}
onChange={(event)=>{
  setAmount(event.target.value)
  setEmi(null)
}}
required
/>
<label htmlFor="tenure"> Tenure(months)</label>
<input
id="tenure"
type="number"
min="1"
step="1"
value={tenure}
onChange={(event)=>{
  setTenure(event.target.value)
  setEmi(null)
}}
required
/>
<button type="submit"> Calculate EMI </button>
      </form>
{emi !== null &&(
  <div className="result" aria-live="polite">
    Monthly EMI:{''}
    {new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(emi)}
  </div>
)}

    </main>
  )
}

export default App 