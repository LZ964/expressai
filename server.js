const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/product', (req, res) => {
    const productId = req.query.id || "10050012345";
    
    // Simulation des données d'origine AliExpress
    const productData = {
        title: "Projecteur Pro 4K - Design Authentique",
        original_description: "Luminosité supérieure, contraste élevé et système Android. Images d'origine certifiées.",
        price: "129.99",
        images: [
            "https://ae04.alicdn.com/kf/S8f2d5a3b4c5d6e7f8g9h0i1j2k3l4m5nO.jpg",
            "https://ae04.alicdn.com/kf/S7a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5pQ.jpg"
        ],
        affiliate_link: "https://s.click.aliexpress.com/e/_Dxxxxxx"
    };
    
    res.render('product', { product: productData });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur prêt sur http://localhost:${PORT}`);
});
