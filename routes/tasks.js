var express = require ('express');
var router = express.Router();
var TaskSchema = require('../models/task');
const DATABASE = process.env.DATABASE;

/*let tasks = [
    {id_:1, name: 'Task 1' ,description: 'Description for task 1', duedate: '2024-07-01'},
    {id_:2, name: 'Task 2' ,description: 'Description for task 2', duedate: '2024-07-02'},
    {id_:3, name: 'Task 3' ,description: 'Description for task 3', duedate: '2024-07-03'}
];*/




router.get('/getTasks', async function(req, res, next) {
const db = req.db;
    try {
        if (DATABASE === 'MONGODB') {
            let response = await TaskSchema.find({});
            return res.status(200).json(response);
        }
        return res.status(500).json({
            error: 'Invalid DATABASE env variable'
        });

    } catch (err) {
        res.status(500).json({
            error: err.message || "Error fetching goals"
        });
    }
});

router.post('/addGoal', async function(req, res, next) {
        const db = req.db;
    if(req.body && req.body.name && req.body.description && req.body.duedate){

        try {

            req.body.duedate = new Date(req.body.duedate);

            if (DATABASE === 'MONGODB') {

                let task = new TaskSchema(req.body);

                let response = await task.save();

                return res.status(200).json(response);

            }

            return res.status(500).json({
                error: 'Invalid DATABASE env variable'
            });

        } catch (err) {

            res.status(500).json({
                error: err.message || "Error saving goal"
            });

        }

    } else {

        res.status(400).json({
            error: "Missing required fields: name, description, duedate"
        });

    }

});

router.delete('/removeGoal/:id', async function(req, res, next) {
        const db = req.db;
    if(req.params && req.params.id){

        let id = req.params.id;

        try {

            if (DATABASE === 'MONGODB') {

                await TaskSchema.findByIdAndDelete(id);

                return res.status(200).json({
                    message: "Task removed successfully"
                });

            }
            return res.status(500).json({
                error: 'Invalid DATABASE env variable'
            });

        } catch (err) {

            res.status(500).json({
                error: err.message || "Error removing goal"
            });

        }

    } else {

        res.status(400).json({
            error: "Missing required fields: id"
        });

    }

});

module.exports = router;