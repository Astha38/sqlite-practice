const express = require('express');
const initSqlJs = require('sql.js');

const app = express();
app.use(express.json());

async function startServer() {
    const SQL = await initSqlJs();
    const db = new SQL.Database();
    
    console.log('Database connected!');
    db.run(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        marks INTEGER
    )
`);
app.post('/students', (req, res) => {
    const { name, marks } = req.body;
    
    db.run(`INSERT INTO students (name, marks) VALUES (?, ?)`, 
        [name, marks]
    );
    
    res.json({ message: 'Student added!' });
});

console.log('Table created!');
    app.listen(3000, () => {
        console.log('Server running on port 3000');
    });
}

startServer();