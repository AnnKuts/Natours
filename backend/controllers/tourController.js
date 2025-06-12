//gonna rewrite this with a db and ESM
const fs = require("fs");
const tours = JSON.parse(fs.readFileSync(`${__dirname}/../dev-data/data/tours-simple.json`, 'utf-8'));

exports.getAllTours = (req, res) => {
    res.status(200).json({
        status: "success", requestedAt: req.requestTime, results: tours.length, data: {
            tours
        }
    });
};

exports.getTour = (req, res) => {
    const id = Number(req.params.id);
    const tour = tours.find(el => el.id === id);
    if (!tour) {
        res.status(404).json({
            status: "fail", message: "Invalid ID"
        });
        return;
    }
    res.status(200).json({
        status: "success", data: {
            tour
        }
    });
};

exports.createTour = (req, res) => {
    const newId = tours[tours.length - 1].id + 1;
    const newTour = Object.assign({id: newId}, req.body);
    tours.push(newTour);
    fs.writeFile(`${__dirname}/dev-data/data/tours-simple.json`, JSON.stringify(tours), err => {
        if (err) {
            res.status(500).json({
                status: "error", message: "Failed to save the tour data"
            });
            return;
        }
        res.status(201).json({
            status: "success", data: {
                tour: newTour
            }
        });
    });
};

exports.updateTour = (req, res) => {
    const id = Number(req.params.id);
    if (id > tours.length || id < 1) {
        res.status(404).json({
            status: "fail", message: "Invalid ID"
        });
        return;
    }
    res.status(200).json({
        status: "success", data: {
            tour: "<Updated tour here>"
        }
    });
}
exports.deleteTour = (req, res) => {
    const id = Number(req.params.id);
    if (id > tours.length || id < 1) {
        res.status(404).json({
            status: "fail", message: "Invalid ID"
        });
        return;
    }
    res.status(204).json({
        status: "success", data: null
    });
};