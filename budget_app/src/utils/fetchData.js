export async function fetchData(startDate , endDate){
        return await fetch('http://localhost:3000/totaltransactions?' + new URLSearchParams({
                startDate: startDate,
                endDate: endDate,
            }).toString(), {
    method: 'GET',
    credentials: 'include' 
  })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(result => {
                console.log('result fromfetchdqta is', result)
                // // pie chart nd little badges under
                // let total_deposit = result.find((transaction)=> transaction.subcategory == null && transaction.category == "Deposit")?.total_amt || 0

                // let total_essential = result.find((transaction)=> transaction.subcategory == null && transaction.category == "Essential")?.total_amt  || 0

                // let total_discretionary = result.find((transaction)=> transaction.subcategory == null && transaction.category == "Discretionary")?.total_amt  || 0

                // ///  deposit types

                // let deposit =  {
                //     "salary": 0,
                //     "Passive Income": 0,
                //     "Reimbursements": 0,
                //     "Other":0
                // }
                //  // essential types
                // let essential = {
                //     "Rent/Mortgage": 0,
                //     "Utilities":0,
                //     'Groceries':0,
                //     'Transportation':0, 
                //     'Insurance':0,
                //     'Debt':0,
                //     'Other':0
                // }

                // // discretionary types
                // let discretionary =  {
                //     'Restaurants':0, 
                //     'Entertainment':0, 
                //     'Shopping':0,
                //     'Travel':0, 
                //     'Hobbies':0,
                //     'Subscription':0,
                //     'Other':0
                // }
                // if(result.length> 0) {
                //     result.forEach((transaction)=> {
                //     if(transaction.subcategory != null){
                //         let format =(total) =>{
                //                 return {name : transaction.subcategory
                //                 ,amount:transaction.total_amt,
                //                 percentage: +((100 * transaction.total_amt / total).toFixed(2))}
                //         }  

                //             if(transaction.category == "Deposit" ){
                //             deposit.push(format(total_deposit))
                //     }
                // if(transaction.category == "Essential" ){
                //             essential.push(format(total_essential))
                // }
                // if(transaction.category == "Discretionary"){
                //     discretionary.push(format(total_discretionary))
                // }    
            
                //     }})
                // }

// -- CREATE TYPE dep_type AS ENUM ('Salary', 'Passive Income', 'Reimbursements','Other');
// -- CREATE TYPE ess_type AS ENUM ('Rent/Mortgage', 'Utilities', 'Groceries','Transportation', 'Insurance','Debt','Other');
// -- CREATE TYPE disc_type AS ENUM ('Restaurants', 'Entertainment', 'Shopping','Travel', 'Hobbies','Subscription','Other');

                return result
                    

            })
            .catch(error => {
                console.log('Error:', error);
            });
        // const transactionsdata = result.data.find((transaction)=> transaction.subcategory !== null)
}

export async function fetchTransactions(startDate , endDate){
        return await fetch('http://localhost:3000/transactions?' + new URLSearchParams({
                startDate: startDate,
                endDate: endDate,
            }).toString(), {
    method: 'GET',
    credentials: 'include' 
  })
            .then(response => {
                // console.log('the response was' , response)
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(result => {
                // console.log('all transactions are', result)
                return result
                })
            .catch(error => {
                console.log('Error:', error);
            });        

}




export async function createTransaction(data){
    return await fetch('http://localhost:3000/transaction/'  , {
        method: 'POST' , 
        credentials: 'include',
        headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).then(response =>{
        if(!response.ok){
            throw new Error('Network response was not ok');
        }
        console.log('create succes is' , response)
        return response
    })
    .catch(error => console.log('error is' , error))
}

async function updateTransaction(transactionid , data){
    return await fetch(`http://localhost:3000/transaction/${transactionid}`, {
        method: 'PUT' , 
        headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).then(response =>{
        if(!response.ok){
            throw new Error('Network response was not ok');
        }
        console.log('update succes is' , response)
        return 
    })
    .catch(error => console.log('error is' , error))
}

async function deleteTransaction(transactionid){
    return await fetch(`http://localhost:3000/transaction/${transactionid}` , {
        method: 'DELETE' , 
    }).then(response =>{
        if(!response.ok){
            throw new Error('Network response was not ok');
        }
        console.log(' succes is' , response)
        return 
    })
    .catch(error => console.log('error is' , error))
}



// await fetchData('2025-10-08','2025-10-08')
await fetchTransactions('2025-10-08','2025-10-08')

// await createTransaction({
//     userid: 'bfec8d61-f959-45d4-bcdf-d1839e6f15b2' , 
//     description:'firsttestcreateinrestuopopoppl',
//     category:'Discretionary' , 
//     subcategory:'Restau' , 
//     amount:1900
// })

// await updateTransaction('bae62bef-fbea-41b4-991d-77d8fab1a2db',{
//     description:'firstwlatsecondtest',
//     category:'Discretionary' , 
//     subcategory:'Other' , 
//     amount:1900
// })

