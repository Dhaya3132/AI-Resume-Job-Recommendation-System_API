const authSerivce = require("../services/user.service.js");

class UserController{

    // registerUserController
    async registerUser(req, res){

        console.log(req.body);

        try{
            const user = await authSerivce?.registerUser(req.body);

            console.log(`User registered successfully: ${user.email}`);

            return res.status(201).json({
                isSuccess: true,
                message: "User Created Successfully",
                data: user
            });

        }catch(error){
            console.error("Error registering user:", error);
            return res.status(400).json({
                isSuccess: false,
                message: "Invalid Data",
                data: null
            });
        }
    }

    // loginUserController
    async loginUser(req, res){

        console.log(req.headers);

        try{
            const result = await authSerivce?.loginUser(req.body.email, req.body.password);

            return res.status(200).json({
                isSuccess: true,
                message: "Validated Successfully",
                data: result
            });

        }catch(error){
            return res.status(401).json({
                isSuccess: false,
                message: "Invalid Data or wrong password",
                data: null
            });
        }
    }
};

module.exports = new UserController();