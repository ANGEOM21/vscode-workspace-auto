# vscodews

Script CLI sederhana untuk membuat file `.code-workspace` secara otomatis untuk setiap folder project di dalam sebuah direktori.  
Berguna untuk mengelola banyak project di VS Code tanpa harus bikin workspace satu per satu.

---

## 📦 Instalasi

### 1. Clone Repository
```sh
git clone https://github.com/ANGEOM21/vscode-workspace-auto.git
cd vscodews
````

### 2. Install secara global

Pastikan sudah terinstall **Node.js** (versi 14+).

```sh
npm install -g .
```

---

## 🚀 Cara Penggunaan

```sh
vscodews -d <path_ke_folder_project>
```

**Contoh:**

```sh
vscodews -d D:\<path-folder-project>
```

Perintah ini akan:

1. Membuat folder `WORKSPACE` di dalam `D:\pemograman\react` jika belum ada.
2. Membuat file `.code-workspace` untuk **setiap folder** di `D:\pemograman\react` (kecuali `WORKSPACE`).
3. Format file `.code-workspace` seperti berikut:

   ```json
   {
     "folders": [
       {
         "path": "../nama-folder"
       }
     ],
     "settings": {}
   }
   ```

---

## 📂 Struktur Contoh

Misal folder `D:\pemograman\react` isinya:

```
path-project/
├── project1/
├── project2/
└── WORKSPACE/
```

Setelah menjalankan:

```sh
vscodews -d path-project
```

Hasilnya:

```
path-project/
├── project1/
├── project2/
└── WORKSPACE/
    ├── project1.code-workspace
    └── project2.code-workspace
```

---

## 🛠 Development

Kalau mau develop tanpa install global:

```sh
node index.js -d <path_ke_folder_project>
```

---

## 📜 Lisensi

MIT License © 2025 \[ANGEOM21]
