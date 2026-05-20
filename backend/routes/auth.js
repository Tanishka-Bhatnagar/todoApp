const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');

// this will create a user using post
router.post("/", [
    body('name', "enter a valid name").isLength({ min: 5 }),
    body('email', "enter valid email").isEmail(),
    body('password', "password must be atleast 4 characters").isLength({ min: 4 }),
], async (req, res) => {
    // if there are errors return bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    // check whetyher the user with the same email exists already
    try {
        let user = await User.findOne({ email: req.body.email });
        if (user) {
            return res.status(400).json({ error: "User with this email already exists" })
        }
        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
        })
        res.json({ user })
    } catch(error){
        console.error(error.message);
        res.status(500).send("some error occured");
    }
    // .then(user => res.json(user))
    // .catch(err=>{console.log(err)
    //     res.json({error: 'Please enter a unique email value'})});
    // res.send(req.body);
})
module.exports = router;