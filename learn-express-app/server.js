const express = require('express');
const app = express();
const port = 65535;
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));
app.get('/', (req, res) => {
   res.send('<h1>프로젝트 초기 설정 완료!</h1><p>이제 폼 예제를 시작할 수 있습니다.</p>');
});

// 서버 시작
app.listen(port, () => {
   console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});

app.get('/submit-get', (req, res) => {
     const username = req.query.username;
    res.send(`<h1>GET 요청 성공!</h1><p>환영합니다, ${username}님!</p>`);
 });

