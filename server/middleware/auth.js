const jwt = require('jsonwebtoken');
const Users = require('../models/userSchema');

const authenticate = async (req, res, next) => {
    
    try {
        const token = req.header("Authorization");
        const jwtToken = token.replace("Bearer", "").trim();
        const verifyToken = jwt.verify(jwtToken,"THIS_IS_THE_SECRET_KEY_OF_JWT");
        console.log(verifyToken.id,verifyToken.token);
        const user = await Users.findOne({ _id: verifyToken.id }).select({token:0});
        console.log(verifyToken, user, 'verifyToken');

                if (!user) {
            return res.status(401).send('User not found');
        }

        req.user = user;
        next();
         
    } catch (error) {
        res.status(500).send({ error: 'Failed to authenticate', details: error.message });
    }
};




module.exports = authenticate;
