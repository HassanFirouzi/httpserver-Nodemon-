const fs = require ("fs");

const requestHandler = (req, res) => {
  console.log("ISTEK ENDPOINTI: ", req.url);

  const Q = req.url;

  if (Q == "/health") {
    res.statusCode = 200;
    res.end("Sunucu Saglikli");
    return;
  }

  if (Q == "/users") {
    const users = JSON.parse(fs.readFileSync("./data/users.json", "utf-8"));

    res.statusCode = 200;
    
    res.end(
      JSON.stringify({
        success: true,
        message: "Kullanicilar basariyla getirildi.",
        data: users,
      })
    );
    return;
  }

  if (Q == "/posts") {
    const posts = JSON.parse(fs.readFileSync("./data/posts.json", "utf-8"));

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        success: true,
        message: "Gönderiler başarıyla getirildi.",
        count: posts.length,
        data: posts,
      })
    );
    return;
  }

  res.statusCode = 404;
  res.end("Bu endpoint sunucuda tanimli degil (404)");
};

module.exports = requestHandler;
