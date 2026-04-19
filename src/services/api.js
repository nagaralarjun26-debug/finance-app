import axios from 'axios';

const EXCHANGE_RATE_API = 'https://api.exchangerate-api.com/v4/latest/INR';

export const getExchangeRates = async () => {
  try {
    const response = await axios.get(EXCHANGE_RATE_API);
    return response.data.rates;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw error;
  }
};

export const convertCurrency = async (amount, fromCurrency = 'INR', toCurrency = 'USD') => {
  try {
    const response = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
    );
    const rate = response.data.rates[toCurrency];
    return amount * rate;
  } catch (error) {
    console.error('Error converting currency:', error);
    throw error;
  }
};
