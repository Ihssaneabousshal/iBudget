const bcrypt = require('bcryptjs');
const pool = require('../pool');
var jwt = require('jsonwebtoken');



const login = async(req,res)=>{
    try{
        const {email , password} = req.body
        const query = `SELECT * FROM users WHERE email=$1`
        const result= (await pool.query(query , [email])).rows
        if (result.length ==1) {
            console.log('the query result is',result)
            const hashedpass = result[0].password
            console.log('the hashed pass is' , hashedpass)
            const isMatch = bcrypt.compare(password , hashedpass)
            if(isMatch){
                console.log('the matched matchin pass is' , hashedpass)
                const userid = result[0].id
                const accessToken = jwt.sign({ userid:  userid}, process.env.JWT_SECRET , {expiresIn: '1h',});
                const refreshToken = jwt.sign({ userid:  userid}, process.env.JWT_SECRET , {expiresIn: '1d',});
                return res.status(200).cookie('accessToken' , accessToken , {expire: 400000 + Date.now() ,secure: true,sameSite: 'None'} ).cookie('refreshToken' , refreshToken , {maxAge: 360000,secure: true,sameSite: 'None'}).end()                    
            }else{
               return res
                    .status(400)
                    .json({
                        "valid": false 
                    })
                    
            }

        }
    }catch(err){
        return res
                    .status(400)
                    .json({
                        "valid": false 
                    })
    }

}

const signIn = async(req,res,next)=>{
    try{
        const {username,email,password} = req.body 
        const userExit = await pool.query('SELECT email FROM users WHERE email=$1' , [email])
        if(userExit.rows.length ==1 ){
            return res.status(400).json({
            "valid" : false,
            "message": "email exist"
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // console.log("passhash inside sign in" , hashedPassword)
        const query  = `INSERT INTO users(username,email,password) VALUES ($1,$2,$3);`
        await pool.query(query , [username,email,hashedPassword])
        return res.status(200)
        .json({
            "valid" : true
            })
    }catch(err){
        console.log('error occured in register user ' , err)
            return res.status(400)
            .json({
                "valid" : false
            })
    }
}

const logout = async(req,res) => {
    try{
        const accessToken = req.cookies['accessToken']
        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);

        if(decoded){
            res
            .clearCookie("accessToken")
            .clearCookie("refreshToken")
            .end()
            next()
        }
    }catch(err){
        console.log('Error couldnt log out' , err)
    }
}

const refreshaccessToken  = async(req,res)=>{
  try {
    const refreshToken = req.cookies['refreshToken']
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
    const accessToken = jwt.sign({ user: decoded.user }, process.env.JWT_SECRET, { expiresIn: '1h' });

    return {
        accessToken
    }
  } catch (error) {
    return res.status(400).send('Invalid refresh token.');
  }
};


module.exports = {login ,  signIn , logout , refreshaccessToken}