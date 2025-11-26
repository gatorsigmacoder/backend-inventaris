## PETUNJUK SET UP 📖

### A. Set Up Express.js ⚡

1. Clone repository ini ke lokal direktori
2. Pindah ke direktori project
3. Jalankan `npm install` atau `pnpm install`
4. Set Up database menggunakan postgresql (Dijelaskan pada point B)
5. Copy environment pada lampiran 1.1
6. Jalankan `npm run migrate:up` atau `pnpm migrate:up` pastikan database sudah running
7. Jalankan service `npm run dev` atau `pnpm dev`

### B. Set Up Database 🏢

1. Bisa menggunakan tools pengembangan seperti Laragon (windows) atau Docker untuk plaform yang lebih luas.
2. Jalankan database postgresql
3. Buka database driver (pgadmin, dbeaver dsb)
4. Buat database, isi nama database dan user postgresql

### Lampiran

1.1. Environment

```
DB_USER=postgres #sesuaikan dengan nama user postgresql masing-masing
DB_PASSWORD=postgres #sesuaikan dengan password postgresql masing-masing
DB_HOST=localhost #localhost untuk development
DB_PORT=5432 #sesuaikan dengan port postgresql masing-masing
DB_NAME=inventaris #sesuaikan dengan nama database yang telah dibuat

JWT_ACCESS_SECRET=batudibalikudang
JWT_REFRESH_SECRET=kasurdibalikrusak
JWT_ACCESS_EXPIRES_IN=3600
JWT_REFRESH_EXPIRES_IN=25200

NODE_ENV=development

APP_PORT=3000
```

1.2. Postman Collection  
https://www.postman.com/koleksi-api-pribadi/workspace/my-workspace/collection/41780136-a02de2a4-e8ac-4f68-9c03-6542f358929a?action=share&creator=41780136&active-environment=41780136-d38dcd38-36a3-44d7-a805-8dfd924a674a

Note:

- Jika postman collection tidak bisa diakses, saya sertakan juga untuk file environment dan collectionnya pada repository ini.
- Jika menggunakan import postman collection dan environmentnya, maka isikan baseUrl dengan nilai ini : http://localhost:3000/api/v1/
- Jika ada yang ingin ditanyakan bisa hubungi Whatsapp (085714613967)
