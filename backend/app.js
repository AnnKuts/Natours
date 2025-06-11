const fs = require("fs");
const express = require('express');

const tours = JSON.parse(fs.readFileSync(`${__dirname}/dev-data/data/tours-simple.json`, 'utf-8'));

const app = express();
app.use(express.json());

const getAllTours = (req, res) => {
    res.status(200).json({
        status: "success",
        results: tours.length,
        data: {
            tours
        }
    });
};

const getTour = (req, res) => {
    const id = Number(req.params.id);
    const tour = tours.find(el => el.id === id);

    if (!tour) {
        res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        });
        return;
    }
    res.status(200).json({
        status: "success",
        data: {
            tour
        }
    });
};
const createTour = (req, res) => {
    const newId = tours[tours.length - 1].id + 1;
    const newTour = Object.assign({id: newId}, req.body);
    tours.push(newTour);
    fs.writeFile(`${__dirname}/dev-data/data/tours-simple.json`, JSON.stringify(tours), err => {
        if (err) {
            res.status(500).json({
                status: "error",
                message: "Failed to save the tour data"
            });
            return;
        }
        res.status(201).json({
            status: "success",
            data: {
                tour: newTour
            }
        });
    });
};
const updateTour = (req, res) => {
    const id = Number(req.params.id);
    if (id > tours.length || id < 1) {
        res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        });
        return;
    }
    res.status(200).json({
        status: "success",
        data: {
            tour: "<Updated tour here>"
        }
    });
}
const deleteTour = (req, res) => {
    const id = Number(req.params.id);
    if (id > tours.length || id < 1) {
        res.status(404).json({
            status: "fail",
            message: "Invalid ID"
        });
        return;
    }
    res.status(204).json({
        status: "success",
        data: null
    });
};

app.route('/api/v1/tours')
    .get(getAllTours)
    .post(createTour);

app.route('/api/v1/tours/:id')
    .get(getTour)
    .post(updateTour)
    .delete(deleteTour);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
});