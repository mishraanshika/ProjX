const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// Example endpoint
app.post('/api/v1/get_settings', (req, res) => {
  res.json({
    web_settings: {
      web_logo: "https://yourdomain.com/logo.png",
      customer_web_maintenance_mode: 0,
      cookie_consent_status: 1,
      cookie_consent_title: "We use cookies",
      cookie_consent_description:
        "This website uses cookies to ensure you get the best experience."
    }
  });
});

console.log(
  app._router.stack
    .filter(r => r.route)
    .map(r => ({
      method: Object.keys(r.route.methods)[0].toUpperCase(),
      path: r.route.path
    }))
);

// Add more endpoints as needed

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));