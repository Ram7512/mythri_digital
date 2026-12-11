import bankingArt from '../assets/visual-mobile-banking.jpg'
import aepsArt from '../assets/visual-aadhaar-banking.jpg'
import billsArt from '../assets/visual-finance-guide.jpg'
import loanArt from '../assets/visual-business-finance.jpg'

export const articles = [
  {
    id: 'paying-utility-bills',
    category: 'Payments',
    title: 'A guide to digital utility bill payments',
    summary: 'Know what to check before paying an electricity, water, or gas bill digitally.',
    image: billsArt,
    sections: [
      ['Find the right bill', 'Choose the biller listed on your bill and verify the customer or account reference before reviewing the amount due.'],
      ['Review the payment details', 'Check the amount, the biller name, and any fees shown before you authorize a payment.'],
      ['Keep a reference', 'Save the receipt or transaction reference. If the status is unclear, check it with the payment provider before trying again.'],
    ],
  },
  {
    id: 'understanding-aeps',
    category: 'Digital banking',
    title: 'What is Aadhaar-enabled banking?',
    summary: 'Understand the role of AePS and the kinds of transactions it can support.',
    image: aepsArt,
    sections: [
      ['Where AePS fits', 'The Aadhaar Enabled Payment System allows certain banking transactions at supported service points using Aadhaar-based authentication.'],
      ['What a service point can handle', 'Depending on the bank and provider, available services can include cash withdrawal, balance enquiry, and mini statements.'],
      ['Check the result', 'Ask for the receipt or transaction reference. If your account is debited and the transaction does not complete, contact your bank or provider with that reference.'],
    ],
  },
  {
    id: 'business-loan-basics',
    category: 'Finance',
    title: 'What to compare before choosing a business loan',
    summary: 'Review the purpose, repayment schedule, and total cost of financing.',
    image: loanArt,
    sections: [
      ['Define the funding need', 'Start with the amount and purpose, such as inventory, equipment, or a temporary cash-flow gap.'],
      ['Compare the full cost', 'Read the lender’s eligibility criteria and terms. Compare the interest rate, fees, repayment schedule, and any security requirements.'],
      ['Review repayment against cash flow', 'Look at when repayments fall due and how they would fit the business’s normal income and expenses.'],
    ],
  },
  {
    id: 'digital-banking-locally',
    category: 'Digital banking',
    title: 'How local service points bring banking closer',
    summary: 'Explore the role of neighborhood merchants in assisted banking and payments.',
    image: bankingArt,
    sections: [
      ['A local point of access', 'Assisted digital services can help people complete everyday tasks when a bank branch is far away or a self-service channel is inconvenient.'],
      ['Check what is supported', 'A service point may handle different tasks depending on its provider, such as bill payments, transfers, or balance enquiries.'],
      ['Confirm the transaction', 'Review what will be submitted and keep the receipt or reference for any follow-up.'],
    ],
  },
]

export const faqs = [
  ['What is AePS?', 'The Aadhaar Enabled Payment System supports certain banking transactions at participating service points. Depending on the provider, these can include withdrawals, balance enquiries, and mini statements.'],
  ['What can a micro ATM do?', 'A micro ATM is a portable device that can be used for assisted banking. Cash withdrawals and balance enquiries depend on the service point and provider.'],
  ['What if an AePS transaction fails?', 'Keep the transaction reference and check the status with your bank or service provider. Reversal timelines depend on the transaction and provider.'],
  ['Can I pay utility bills digitally?', 'Digital payments can be used for supported billers, including electricity, water, gas, and mobile services. Review the account reference and amount before authorizing payment.'],
  ['How can a merchant offer assisted services?', 'Merchant onboarding depends on the service provider. Confirm the supported services, documentation, and any equipment requirements before enrolling.'],
  ['When are merchant commissions paid?', 'Commission eligibility, amounts, and payout schedules depend on the provider and merchant agreement.'],
  ['How can I check a payment?', 'Keep the receipt or transaction reference, then consult the transaction history or contact the provider that handled the payment.'],
]


