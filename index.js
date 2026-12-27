const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/pages/index.html');
})

app.get('/about', (req, res) => {
    res.send('About Page');
})

app.listen(3000, () => {
    console.log('server active on 3000 port')
})
