//^ 1. ADIM
const http = require("http");

// ^ 2. ADIM
const server = http.createServer(
    // ^ 3. ADIM
    (req, res) => {
        console.log("sunucuya istek atildi");

        res.statusCode = 200;
        res.end("Sunucu saglikli bicimde calisiyor.");
    }
);

const PORT = 4000;
// ^ 4. ADIM
server.listen(PORT, () => {
  console.log(`Sunucu ${PORT} adresinden atilan istekleri dinlemeye basladi.`);
});

// ^ 5.ADIM

// npm run server
// nmp run start
// ya da: npm start