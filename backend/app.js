const fs = require("fs");
const express = require('express');

const tours = JSON.parse(fs.readFileSync(`${__dirname}/dev-data/data/tours-simple.json`, 'utf-8'));

const app = express();
app.use(express.json());

app.get('/api/v1/tours/:id', (req, res) => {
    const id = Number(req.params.id);
    const tour = tours.find(el => el.id === id);

    if (!tour ) {
        res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        })
    }
    res.status(200).json({
        status: "success", results: tours.length, data: {
            tour
        }
    });
});

app.post("/api/v1/tours", (req, res) => {
    const newId = tours[tours.length - 1].id + 1;
    const newTour = Object.assign({id: newId}, req.body);
    tours.push(newTour);
    fs.writeFile(`${__dirname}/dev-data/data/tours-simple.json`, JSON.stringify(tours), err =>{
        res.status(201).json({
            status: "success",
            data: {
                tour: newTour
            }
        })
    })
});
app.patch("/api/v1/tours/:id", (req, res) => {
    if (Number(req.params.id) > tours.length || id < 1) {
        res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        })
    }
    res.status(200).json({
        status: "success",
        data: {
            tour: "<Updated tour here>"
        }
    });
});

app.delete("/api/v1/tours/:id", (req, res) => {
    if (Number(req.params.id) > tours.length || id < 1) {
        res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        })
    }
    res.status(204).json({
        status: "success",
        data: null
    });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
});