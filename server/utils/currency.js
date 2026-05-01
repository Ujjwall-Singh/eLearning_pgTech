import axios from 'axios';

// Cache for exchange rates (valid for 1 hour)
let exchangeRateCache = {
  rate: 83, // Default fallback rate
  lastUpdated: null,
  expiryTime: 60 * 60 * 1000, // 1 hour in milliseconds
};

/**
 * Get live USD to INR exchange rate
 * Uses free exchangerate-api.com service
 */
export const getUSDtoINRRate = async () => {
  try {
    // Check if cache is still valid
    if (
      exchangeRateCache.lastUpdated &&
      Date.now() - exchangeRateCache.lastUpdated < exchangeRateCache.expiryTime
    ) {
      console.log('💰 Using cached exchange rate:', exchangeRateCache.rate);
      return exchangeRateCache.rate;
    }

    // Fetch live rate from API
    console.log('🌐 Fetching live exchange rate...');
    const response = await axios.get('https://api.exchangerate-api.com/v4/latest/USD', {
      timeout: 5000, // 5 second timeout
    });

    if (response.data && response.data.rates && response.data.rates.INR) {
      const rate = response.data.rates.INR;
      
      // Update cache
      exchangeRateCache.rate = rate;
      exchangeRateCache.lastUpdated = Date.now();
      
      console.log('✅ Live exchange rate fetched:', rate, 'INR per USD');
      return rate;
    }

    // Fallback to default rate
    console.log('⚠️ Using fallback rate:', exchangeRateCache.rate);
    return exchangeRateCache.rate;
    
  } catch (error) {
    console.error('❌ Error fetching exchange rate:', error.message);
    console.log('⚠️ Using fallback rate:', exchangeRateCache.rate);
    return exchangeRateCache.rate; // Return cached/default rate on error
  }
};

/**
 * Convert USD to INR
 */
export const convertUSDtoINR = async (usdAmount) => {
  const rate = await getUSDtoINRRate();
  const inrAmount = usdAmount * rate;
  return Math.round(inrAmount * 100) / 100; // Round to 2 decimal places
};

/**
 * Get formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  if (currency === 'USD') {
    return `$${amount.toFixed(2)}`;
  } else if (currency === 'INR') {
    return `₹${amount.toFixed(2)}`;
  }
  return `${amount.toFixed(2)} ${currency}`;
};

/**
 * Get currency info for display
 */
export const getCurrencyInfo = async (usdPrice) => {
  const inrPrice = await convertUSDtoINR(usdPrice);
  const rate = await getUSDtoINRRate();
  
  return {
    usd: {
      amount: usdPrice,
      formatted: formatCurrency(usdPrice, 'USD'),
      currency: 'USD',
    },
    inr: {
      amount: inrPrice,
      formatted: formatCurrency(inrPrice, 'INR'),
      currency: 'INR',
    },
    exchangeRate: rate,
    lastUpdated: exchangeRateCache.lastUpdated,
  };
};

export default {
  getUSDtoINRRate,
  convertUSDtoINR,
  formatCurrency,
  getCurrencyInfo,
};
