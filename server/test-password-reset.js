// Test file for Password Reset functionality
// Run this file using: node test-password-reset.js

import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/v1/user';

// Test user email (use a real registered user email)
const TEST_EMAIL = 'test@example.com'; // Change this to your test user email

console.log('🧪 Testing Password Reset Functionality\n');

// Test 1: Forgot Password
async function testForgotPassword() {
  console.log('📧 Test 1: Forgot Password Request');
  try {
    const response = await axios.post(`${BASE_URL}/forgot-password`, {
      email: TEST_EMAIL
    });
    console.log('✅ Success:', response.data);
    console.log('📬 Check your email for reset link!\n');
    return true;
  } catch (error) {
    console.log('❌ Error:', error.response?.data || error.message);
    return false;
  }
}

// Test 2: Forgot Password with Invalid Email
async function testForgotPasswordInvalidEmail() {
  console.log('📧 Test 2: Forgot Password with Invalid Email');
  try {
    const response = await axios.post(`${BASE_URL}/forgot-password`, {
      email: 'nonexistent@example.com'
    });
    console.log('Response:', response.data);
  } catch (error) {
    console.log('✅ Expected Error:', error.response?.data?.message);
    console.log('');
  }
}

// Test 3: Verify Invalid Token
async function testVerifyInvalidToken() {
  console.log('🔍 Test 3: Verify Invalid Token');
  try {
    const response = await axios.get(`${BASE_URL}/verify-reset-token/invalid-token-123`);
    console.log('Response:', response.data);
  } catch (error) {
    console.log('✅ Expected Error:', error.response?.data?.message);
    console.log('');
  }
}

// Test 4: Reset Password with Invalid Token
async function testResetPasswordInvalidToken() {
  console.log('🔐 Test 4: Reset Password with Invalid Token');
  try {
    const response = await axios.post(`${BASE_URL}/reset-password/invalid-token-123`, {
      password: 'newPassword123'
    });
    console.log('Response:', response.data);
  } catch (error) {
    console.log('✅ Expected Error:', error.response?.data?.message);
    console.log('');
  }
}

// Test 5: Forgot Password without Email
async function testForgotPasswordNoEmail() {
  console.log('📧 Test 5: Forgot Password without Email');
  try {
    const response = await axios.post(`${BASE_URL}/forgot-password`, {});
    console.log('Response:', response.data);
  } catch (error) {
    console.log('✅ Expected Error:', error.response?.data?.message);
    console.log('');
  }
}

// Run all tests
async function runAllTests() {
  console.log('='.repeat(60));
  console.log('🚀 Starting Password Reset Tests');
  console.log('='.repeat(60));
  console.log('');

  await testForgotPassword();
  await testForgotPasswordInvalidEmail();
  await testVerifyInvalidToken();
  await testResetPasswordInvalidToken();
  await testForgotPasswordNoEmail();

  console.log('='.repeat(60));
  console.log('✅ All Tests Completed!');
  console.log('='.repeat(60));
  console.log('\n📝 Notes:');
  console.log('- Make sure the server is running on port 8080');
  console.log('- Update TEST_EMAIL with a real registered user email');
  console.log('- Check your email inbox for the reset link');
  console.log('- To test the full flow, click the link in the email');
}

// Run tests
runAllTests();
