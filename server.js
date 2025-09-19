const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(express.urlencoded({ extended: true}));

app.get('/', (req, res) => {
  res.send('Server is running');
});

let userData = [
    {
        email: 'ahmer@gmail.com',
        pass: '12345'
    },
    {
        email: 'ali@gmail.com',
        pass: '54321'
    }
];


app.post('/signup', (req, res,next) => {
    const { userEmail, password } = req.body;

    if (!userEmail || !password) {
        return res.status(400).send(
            { message: 'Email and password are required' });
    }

    const userExists = userData.find(user => user.email === userEmail);
    if (userExists) {
        return res.status(409).send(
            { message: 'User already exists' });
    }


    userData.push({ email: userEmail, pass: password });
    res.status(201).send(
        { message: 'Signup successful' });
});


app.post('/login', (req, res,next) => {
    const { userEmail, password } = req.body;

    if (!userEmail || !password) {
        return res.status(400).send(
            { message: 'Email and password are required' });
    }


    const user = userData.find(u => u.email === userEmail && u.pass === password);
    if (user) {
        res.send(
            { message: 'Login successfully' });
    } else {
        res.status(401).send(
            { message: 'Invalid email or password' });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});