const express = require('express');
const { Pool } = require('pg');
const app = express();
const port = 3000;

// 데이터베이스 연결을 위한 Pool 설정
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.get('/', async (req, res) => {
  try {
    // 'test' 테이블에서 한 레코드 불러오기
    const result = await pool.query('SELECT name FROM test LIMIT 1');
    const name = result.rows[0] ? result.rows[0].name : 'Unknown';
    
    res.send(`HELLO ${name}`);
  } catch (error) {
    console.error('Error fetching data from database', error);
    res.status(500).send('Internal Server Error');
  }
});

// 서버 시작
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
