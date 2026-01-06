const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet()); // Protección robusta

// Esquema de Usuario (Niños)
const UserSchema = new mongoose.Schema({
    email: { type: String, unique: true },
    energy: { type: Number, default: 10 },
    isAdmin: { type: Boolean, default: false }
});
const User = mongoose.model('User', UserSchema);

// Conexión a Base de Datos
mongoose.connect(process.env.MONGO_URI);

// API: Recargar Energía por PayPal
app.post('/api/paypal-webhook', async (req, res) => {
    const { email, orderID } = req.body;
    // Aquí validarías con PayPal el orderID
    await User.findOneAndUpdate({ email }, { $inc: { energy: 50 } });
    res.json({ success: true, message: "Energía Cargada" });
});

app.listen(5000, () => console.log("Servidor en Puerto 5000"));