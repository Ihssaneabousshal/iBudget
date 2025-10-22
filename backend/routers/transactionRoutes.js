const express = require('express')
const { updateTransaction , createTransaction, getTransactions, getTotaltransactions , deleteTransaction} = require('../functions/transactions')
const authMiddle = require('../functions/authmiddle')
const router = express.Router()

router.get('/transactions' ,authMiddle , getTransactions)

router.get('/totaltransactions',authMiddle , getTotaltransactions)

router.post('/transaction',authMiddle , createTransaction)

router.put('/transaction/:id' , authMiddle, updateTransaction)

router.delete('/transaction/:id' , authMiddle, deleteTransaction)


module.exports = router
