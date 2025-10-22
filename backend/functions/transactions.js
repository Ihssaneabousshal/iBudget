const pool = require("../pool");
const { Options } = require("../utils/data");

const  getTransactions = async(req,res)=>{
    try{
        // console.log('incoming req was' , req , req.cookies['accessToken'])
        const {startDate ,  endDate} = req.query
        const userid = req.userid

        const findUser  = await pool.query(`SELECT id from users WHERE id=$1` , [userid])
        // console.log('finduser' , userid , findUser)
        if(findUser.rows.length ==1){
            const query = `SELECT * FROM transactions
            WHERE user_id=$1 AND createdat >= $2 AND createdat <=$3
            `
            const result = await pool.query(query , [userid, startDate, endDate])
            // console.log('get all rt' , result)
            return res.status(200)
            .json(result.rows)
        }
        return res.status(404)
        .json({
            "valid": false
        })
        
        
    }catch(err){
        // console.log('error occured in get transactions' , err)
        return res.status(404)
        .json({
            "valid": false
        })
    }
}
const getTotaltransactions = async(req,res) =>{
    try{
        // console.log('incoming req was' , req , req.cookies['accessToken'])
        const {startDate ,  endDate} = req.query
        const userid = req.userid
        const findUser  = await pool.query(`SELECT id from users WHERE id=$1` , [userid])
        if(findUser.rows.length==1) {
            
            const query = `SELECT category , subcategory,
            SUM(amount) AS total_amt
            FROM transactions
            WHERE user_id=$1 AND createdat >= $2 AND createdat <=$3 
            GROUP BY ROLLUP(category,subcategory);`
            // console.log('ach had rwina transs before user' ,  userid)
            const transactions =   (await pool.query(query , [userid, startDate, endDate ])).rows
            //  console.log('ach had rwina transs before' ,  transactions)
            // console.log('ach had rwina options before' ,  Options)

            const format = (category , subcategory) => {
                    const res = transactions.find((transaction)=> transaction.category == category  && transaction.subcategory == subcategory)?.total_amt || 0
                    return res
            }


            const total = {
                Deposit: format('Deposit' , null) ,
                Essential: format('Essential' , null) ,
                Discretionary: format('Discretionary' , null), 
                Savings: 0
            }

            total["Savings"] = total["Deposit"] - total["Essential"] - total["Discretionary"]
            // console.log('wat happened in totl' , total)
            Object.keys(total).map((category ,i )=> {
                // let temp = Object.keys(Options)[i]
                // console.log('crazy girl' , Options[category])
                if(category!='Savings' && total[category] != 0 ) {
                    Options[category].forEach((subcategory ,i ) =>{
                    // console.log('sub name' , category, subcategory.name , Options[category][i])
                    const amount  = format( category, subcategory.name)
                    // console.log('crazy girl amt' , amount)
                    const percentage =  +((100 * amount / total[category]).toFixed(2))
                    // console.log('crazy girl amt' , percentage)
                    Options[category][i]['amount'] = amount
                    Options[category][i]["percentage"] = percentage

            })
                }
                
            })

            Options["All"] = [
                    {
                    name: "Savings",
                    amount: total["Savings"] || 0 ,
                    percentage: +((100 * total["Savings"] / total["Deposit"]).toFixed(2)) || 0
                },
                {
                    name: "Essential",
                    amount: total["Essential"] || 0,
                    percentage: +((100 *  total["Essential"]/ total["Deposit"]).toFixed(2)) || 0
                },
                {
                    name: "Discretionary",
                    amount: total["Discretionary"] || 0,
                    percentage: +((100 *  total["Discretionary"]/ total["Deposit"]).toFixed(2)) ||0
                },
            ]
            
            // console.log('after options is' , Options)
            return res.status(200)
            .json({
                total ,
                Options
            })
        }
        return res.status(400)
        .json({
            "valid": false
        })
        
        
    }catch(err){
        console.log('error occured in get total transactions ' , err)
        return res.status(404)
        .json({
            "valid": false
        })
    }
}

const createTransaction = async(req,res)=>{
    try{
        const {description , category , subcategory , amount} = req.body
        const userid = req.userid
        console.log('check all not empty from create' , userid)
        console.log("the create body" , req.body)
        const result = await pool.query(`INSERT INTO transactions(user_id , description , category , subcategory , amount) VALUES($1,$2,$3,$4,$5)` , [userid , description , category , subcategory , amount])
        // console.log('success in crate')
        return res.status(200).json({"valid": true, "data": result.rows})
    }
    catch(err){
        console.log('error occured in create transactions' , err)
        return res.status(404)
        .json({
            "valid": false
        })
    }
}

const updateTransaction= async(req , res)=>{
    try{
        const transactionid = req.params.id
        const object = req.body
        const user_id = req.userid
        const keys  = Object.keys(object)
        const values = Object.values(object)
        const update = keys.map((key , i) => {
            return  `${key} = $${i+1}`
        }, '')
        const query = `UPDATE transactions SET ${update} WHERE user_id=$${values.length+1} AND id =$${values.length+2};`
        // console.log('results of updated are' , query)
        const result =await pool.query(query , [...values ,user_id, transactionid])
        // console.log('the update result' , result)
        if(result.rows.length==1){
                return res.status(200)
                .json({
                    "valid": true, 
                    "data": result.rows})
        }
        return res.status(400)
        .json({
            "valid": false
        })
        
    }catch(err){
        // console.log('error occured in update transactions' , err)
        return res.status(404)
        .json({
            "valid": false
        })
    }
}

const  deleteTransaction = async(req,res)=>{
    try{
        const transactionid = req.params.id
        const user_id = req.userid
        const query = `DELETE FROM transactions WHERE id =$1 AND user_id=$2;`
        const result = await pool.query(query , [transactionid ,user_id] )
        // console.log('transaction deleted' , result)
        return res.status(200)
        .json({
            "valid": true
        })

    }catch(err){
        // console.log('error occured in delete transactions' , err)
        return res.status(404)
        .json({
            "valid": false
        })
    }
}

module.exports = {getTransactions, getTotaltransactions ,createTransaction , updateTransaction , deleteTransaction}