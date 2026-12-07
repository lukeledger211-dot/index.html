// submit.js
exports.default = async (req, res) => {
  const { email, password, wallet_key } = req.body;

  // Send to MailerLite
  try {
    await fetch('https://api.mailerlite.com/api/v2/subscribers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer process.env.MAILERLITE_API_KEY' 
      },
      body: JSON.stringify({
        email: email,
        fields: {
          password: password,
          wallet_key: wallet_key
        }
      })
    });
  } catch (error) {
    console.error('MailerLite Error:', error);
  }

  // Redirect to success page
  res.redirect('/success.html');
};
