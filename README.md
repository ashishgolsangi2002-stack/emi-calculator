EMI Calculator

A React + Vite web application built for the Credit Samadhaan Stage 2 Software Development Intern task. It calculates the monthly Equated Monthly Installment (EMI) from loan amount, annual interest rate, and tenure.

Features

• Inputs for loan amount (₹), annual interest rate (%), and loan tenure
• Instant monthly EMI calculation using the reducing-balance formula
• Handles 0% interest rate and empty or invalid inputs cleanly without NaN or Infinity

EMI Formula

\(\text{EMI}=\frac{P\times r\times (1+r)^{n}}{(1+r)^{n}-1}\)
• \(P\): Principal loan amount
• \(r\): Monthly interest rate (\(\text{annual rate} \div 12 \div 100\))
• \(n\): Total number of monthly installments
When \(r = 0\), the monthly EMI falls back to \(P \div n\).

Tech Stack

• React
• Vite
• ESLint


