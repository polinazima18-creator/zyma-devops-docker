function sum(a, b) {
  return a + b;
}

if (require.main === module) {
  console.log('Node.js Docker app by Polina Zyma is running!');
}

module.exports = { sum };
