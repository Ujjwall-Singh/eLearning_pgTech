import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing Razorpay Configuration...\n');

console.log('Environment Variables:');
console.log('RAZORPAY_KEY_ID:', process.env.RAZORPAY_KEY_ID ? '✅ Set' : '❌ Not Set');
console.log('RAZORPAY_KEY_SECRET:', process.env.RAZORPAY_KEY_SECRET ? '✅ Set' : '❌ Not Set');
console.log('');

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.log('❌ Razorpay keys are missing in .env file');
  process.exit(1);
}

try {
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  console.log('✅ Razorpay instance created successfully');
  console.log('');

  // Test order creation
  console.log('🧪 Testing order creation...');
  
  const options = {
    amount: 50000, // 500 INR in paise
    currency: 'INR',
    receipt: 'test_receipt_' + Date.now(),
    notes: {
      test: 'true'
    }
  };

  const order = await razorpay.orders.create(options);
  
  console.log('✅ Test order created successfully!');
  console.log('Order ID:', order.id);
  console.log('Amount:', order.amount / 100, 'INR');
  console.log('Currency:', order.currency);
  console.log('');
  console.log('🎉 Razorpay is configured correctly!');
  
} catch (error) {
  console.log('❌ Error:', error.message);
  console.log('');
  console.log('Possible issues:');
  console.log('1. Invalid Razorpay keys');
  console.log('2. Network connection issue');
  console.log('3. Razorpay API is down');
  process.exit(1);
}
