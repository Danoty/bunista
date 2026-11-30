window.BUNISTA_LOANS = [
  {
    "name": "Normal Loan",
    "rate": 1,
    "term": 48
  },
  {
    "name": "Bahari Loan",
    "rate": 1.5,
    "term": 96
  },
  {
    "name": "Home Development Loan",
    "rate": 1.5,
    "term": 60
  },
  {
    "name": "Emergency Loan",
    "rate": 1.5,
    "term": 12
  },
  {
    "name": "School Fees Loan",
    "rate": 1,
    "term": 12
  },
  {
    "name": "Karibu Loan",
    "rate": 1.5,
    "term": 36
  }
];

window.bunistaMonthlyRepayment = (principal, monthlyPercent, months) => {
  const rate = monthlyPercent / 100;
  return principal * rate / (1 - (1 + rate) ** -months);
};
