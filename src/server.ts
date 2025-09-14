// src/server.ts
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

// Rota dosyasını import et
import authRoutes from './routes/authRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('GezginApp Backend Çalışıyor!');
});

// Ana rotaları belirle
// /api/auth ile başlayan tüm istekleri authRoutes yönlendirecek
app.use('/api/auth', authRoutes);

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log('MongoDB veritabanına başarıyla bağlanıldı.');
    app.listen(PORT, () => {
      console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
    });
  })
  .catch((err) => {
    console.error('Veritabanı bağlantı hatası:', err);
  });