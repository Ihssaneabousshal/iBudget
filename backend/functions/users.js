const pool = require("../pool")
const bcrypt = require('bcryptjs');

async function createUser(data){
    try{
        const {username,email,password} = data 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const query  = `INSERT INTO users(username,email,password) VALUES ('$1','$2, '$3');`
        const res = await pool.query(query , [username,email,hashedPassword])
        return res
    }catch(err){
        console.log('error occured in create user ' , err)
    }
}
