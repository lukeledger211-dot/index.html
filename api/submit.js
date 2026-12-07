module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const response = await fetch('https://api.mailerlite.com/api/v2/subscribers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-MailerLite-ApiKey': 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI0IiwianRpIjoiMmM2MDE5NmYyNTljOGQ0MmZlMTg4YjMyYmNmYTA0OWE3Y2IwYjNhMWRhMzRiMDFjNTNiZTRiMjNjNTgxNmExZjdmMjQxYWZhODVlZmEyMzciLCJpYXQiOjE3OTY1OTE3ODIuNjU0MzgzLCJuYmYiOjE3OTY1OTE3ODIuNjU0Mzg1LCJleHAiOjQ5NTIyNjUzODIuNjQ3MjIxLCJzdWIiOiIyODU3MjQ5Iiwic2NvcGVzIjpbXX0.ZQPWXc2N_swwUnjKIG_rkmocqHDfOnp8gX6VvT9jnp-Jp_uCuvty6yTCeyOJn4ZeFHR5Q1Vmx9_2yYQAfbaRf5jWHsUdy_R2l4vVa9jrmgyHy26Yx70D5qtV2jLXshA-scmAGfXtnglkK8J46A0R6cWmX_6oAU9JiZZ02_TT233HdiY4t-bDicwi8gDDs-GN-UhMNUYNeM_kwjKBtPeHEfPz8QQ6Y_20cOSnhnjc5X-nEVNyG2e5qN69YITACP13yR2lwn5KMkv1QE8_BP5W7aeCPLyO2WPdscqJ7dVDR5oQU7ZyEHHj2lb8CbP4EjVQ3OI-rc4_Bm_DS4WJiPnCv6p4FUqFqrPPMw9hDqri2-9oPBdm9wvRckzdfKZ4Zr-cjEqItqY8QRTfclDFpz9ewHQeCQK42-_IwNBGvGrrxXQFDFfKGm3A7WE6QdI7mgmnblHpwpNvo_7gtxTDuERMkV-rks7QWmWliEAiJLHWCFLGnlcUs1nVLsq9TzWkSvs1TTMarM6VpUnzVjWmpYX3QHQ0jwd-HGYHrXlQqKlXoARethMmx76qlGC-zSMBcFxfFxjEvERzgSdhQQFbMYKxHPlq_6HoQ2W0HztJmIKrCwgvzdWSzIm59mFHzIgIHMNt6VGWMUu21H43NkoItoYHAvKfJJdEu690IrVTJYAr40M'
      },
      body: JSON.stringify({
        email: email,
        fields: {}
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json({ 
        message: 'Failed to subscribe', 
        error: errorData.message || 'Unknown error' 
      });
    }

    return res.status(200).json({ message: 'Subscription successful!' });

  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
