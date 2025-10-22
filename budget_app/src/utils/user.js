async function login(data){
    return await fetch('http://localhost:3000/user/login'  , {
        method: 'POST' , 
        headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(data),
        credentials: 'include'
    }).then(response =>{
        console.log('login response', response)
        if(!response.ok){
            throw new Error('Network response was not ok');
        }
        console.log('login succes is' , response)
        return {
            valid :true
        }
    })
    .catch(error => {console.log('error is' , error)
        return {
            valid :false
        }
    }
                    )
}

async function signin(data){
    return await fetch('http://localhost:3000/user/signin'  , {
        method: 'POST' , 
        headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).then(response =>{
        if(!response.ok){
            throw new Error('Network response was not ok');
        }
        console.log('register succes is' , response)
        return {
            valid :true
        }
    })
    .catch(error => {console.log('error is' , error)
        return {
            valid :false
        }
    }
                    )
}

async function refresh(){
    return await fetch('http://localhost:3000/user/refresh'  , {
        method: 'POST' , 
        credentials: 'include',
    }).then(response =>{
        if(!response.ok){
            throw new Error('Network response was not ok');
        }
        console.log('refresh succes is' , response)
        return {
            valid :true
        }
    })
    .catch(error => {console.log('error is' , error)
        return {
            valid :false
        }
    }
                    )
}



module.exports = {login, signin  , refresh}