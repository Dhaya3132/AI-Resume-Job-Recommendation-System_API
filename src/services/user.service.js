const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const UserRespositories = require('../repositories/user.respositories.js');

class UserService{

    // registerUserService
    async registerUser(data){
        
        const existingUser = await UserRespositories.findUserByMail(data.email);

        if(existingUser){
            throw new Error('User already exists');
        };

        const password_hash = await bcrypt.hash(data.password, 10);

        const creatUserID = await UserRespositories.createNewUser({
            name: data.name,
            email: data.email,
            password_hash
        });

        return await UserRespositories.findUserByID(creatUserID);

    };

    // loginUserService
    async loginUser(email, password){

        const user = await UserRespositories.findUserByMail(email);

        if(!user){
            throw new Error("Invalid Credential");
        }

        const isValidPassword = await bcrypt.compare(password, user?.password_hash);

        if(!isValidPassword) throw new Error('Invalid Password');

        const token = 
            jwt.sign({ 
                userId: user.id,
                email: user.email
            }, process.env.JWT_SECRET, {expiresIn: "7d"});
        
        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        };
        
    }

};

module.exports = new UserService();
