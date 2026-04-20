# 🚀 Node.js Demo User API (TypeScript)

Project ini merupakan implementasi REST API client menggunakan **Node.js + TypeScript** untuk mengonsumsi API eksternal.

## 📌 Fitur
- GET (Read data)
- POST (Create data)
- PUT (Update data)
- DELETE (Delete data)
- Struktur modular (Controller, Service, Routes)

## 🛠️ Teknologi
- Node.js
- TypeScript
- Express.js
- Axios

## 📂 Struktur Project

src/
├── config/
├── controllers/
├── services/
├── routes/
└── app.ts


## ⚙️ Setup

1. Clone repository
2. Install dependencies
```bash
npm install
Buat file .env
PORT=3000
BASE_URL=https://medapi.mkz.my.id/api/demo-users
API_KEY=your_api_key
BEARER_TOKEN=your_token
Jalankan project
npx ts-node-dev src/app.ts

🌐 Endpoint Local
Method	Endpoint
GET	    /api/demo-users
POST	/api/demo-users
PUT	    /api/demo-users?id=1
DELETE	/api/demo-users?id=1

🧪 Testing

Gunakan tools seperti Insomnia / Postman untuk melakukan testing API.