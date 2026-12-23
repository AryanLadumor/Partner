const validator = require("validator");

const validateSignUpData = (req) => {
    const { firstName, lastName, emailId, password, age, gender } = req.body || {};
    if (typeof firstName !== "string" || !firstName.trim()) throw new Error("First name is required.");
    if (firstName.trim().length < 2 || firstName.trim().length > 15) throw new Error("First name must be 2 to 15 characters.");
    if (!/^[a-zA-Z._]+$/.test(firstName.trim())) throw new Error("First name can contain only letters, dots, and underscores.");
    if (lastName !== undefined && lastName !== "") {
        if (typeof lastName !== "string" || lastName.trim().length > 15 || !/^[a-zA-Z._]+$/.test(lastName.trim())) throw new Error("Last name must be at most 15 characters and contain only letters, dots, and underscores.");
    }
    if (typeof emailId !== "string" || !emailId.trim()) throw new Error("Email is required.");
    if (!validator.isEmail(emailId.trim())) throw new Error("Enter a valid email address.");
    if (typeof password !== "string" || !password) throw new Error("Password is required.");
    if (!validator.isStrongPassword(password)) throw new Error("Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a symbol.");
    if (age !== undefined && age !== "" && (!Number.isInteger(Number(age)) || Number(age) < 18 || Number(age) > 100)) throw new Error("Age must be a whole number between 18 and 100.");
    if (gender !== undefined && gender !== "" && !["male", "female", "others"].includes(gender)) throw new Error("Select a valid gender.");
}

const validateLoginData = (req)=>{
    const {emailId , password} = req.body
    if(!emailId){
        throw new Error("Email is required")
    }
    if (!validator.isEmail(emailId)) {
        throw new Error("Invalid email address");
    }
    if(!password){
        throw new Error("Password is required")
    }
}


const validateEditProfileData = (req) =>{
    const allowedEditFields = ["firstName" , "lastName" , "age" , "about" , "gender" , "skills" , "photoURL"];
    const isUpdateValid = Object.keys(req.body).every(k => allowedEditFields.includes(k))
    return isUpdateValid;
    
}


module.exports = { 
    validateSignUpData ,
    validateLoginData,
    validateEditProfileData
}
