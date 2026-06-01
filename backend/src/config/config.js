require('dotenv').config();

if(!process.env.DB_USER){
    throw new Error("DB_USER is not present in the env")
}

if(!process.env.DB_PASSWORD){
    throw new Error("DB_PASSWORD is not present in the env")
}

if(!process.env.DB_CONNECTION_STRING){
    throw new Error("DB_CONNECTION_STRING is not present in the env")
}

config = {
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_CONNECTION_STRING: process.env.DB_CONNECTION_STRING
}

module.exports = config