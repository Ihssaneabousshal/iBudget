const { login, signIn, logout, refreshaccessToken } = require("../functions/auth");
const express = require('express');
const authMiddle = require("../functions/authmiddle");

const router = express.Router();

router.post('/login' , login)

router.post('/signin' , signIn)

router.post('/logout' , logout)

router.post('/auth', authMiddle , (req,res)=>{
    console.log('i got hit')
    res.status(200).end()
})

// router.post('/refresh' ,refreshaccessToken)

module.exports = router