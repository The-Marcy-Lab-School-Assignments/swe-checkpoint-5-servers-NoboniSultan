const express = require('express');
const path = require('path');

// TODO: Import your controllers from ./controllers/petControllers.js
const petControllers = require('./controllers/petControllers');

const app = express();

/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
const logRoutes = (req, res, next) => {
    const time = (new Date().toLocaleString());
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next();
};

// TODO: Add the express.json() middleware to parse JSON request bodies.
app.use(logRoutes);
app.use(express.json());

// TODO: Serve the frontend/ folder as static assets using express.static()
app.use(express.static(path.join(__dirname, '../frontend')));

/////////////////////
// Endpoints
/////////////////////


// TODO: Define RESTful endpoints for managing pets.
app.post('/api/pets', petControllers.createPet);
app.get('/api/pets', petControllers.listPets);
app.get('/api/pets/:id', petControllers.getPet);
app.patch('/api/pets/:id', petControllers.updatePet);
app.delete('/api/pets/:id', petControllers.deletePet);

const port = 8080;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
