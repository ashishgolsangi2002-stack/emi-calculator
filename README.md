# EMI Calculator

A React + Vite web application for calculating the monthly Equated Monthly Installment (EMI) from a loan amount, annual interest rate, and tenure. Built for the Credit Samadhaan Stage 2 Software Development Intern task.

## Features

- Inputs for loan amount (₹), annual interest rate (%), and loan tenure in months
- Calculates the monthly EMI using the reducing-balance formula
- Handles 0% interest and uses required fields with browser input validation

## EMI Formula

For a positive monthly interest rate:

$$
\text{EMI} = \frac{P \times r \times (1+r)^n}{(1+r)^n - 1}
$$

Where:

- $P$ is the principal loan amount
- $r$ is the monthly interest rate (annual rate ÷ 12 ÷ 100)
- $n$ is the number of monthly installments

When $r = 0$, EMI is $P \div n$.

## Tech Stack

- React
- Vite
- ESLint

## Run Locally

1. Install [Node.js](https://nodejs.org/).
2. Clone this repository and open its directory in a terminal.
3. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite, usually `http://localhost:5173`.
