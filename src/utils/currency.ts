export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const parseCurrency = (currencyString: string): number => {
  const parsedNumber = parseFloat(currencyString.replace(/[^0-9.-]+/g, ""));
  return isNaN(parsedNumber) ? 0 : parsedNumber;
};