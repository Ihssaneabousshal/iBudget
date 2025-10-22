const jwt = require("jsonwebtoken");

const authMiddle = (req, res, next) => {
    // console.log('auth midle run' )
  const accessToken = req.cookies['accessToken'];
  const refreshToken = req.cookies['refreshToken'];
    // console.log('auth midle run the access refresh are' , accessToken , refreshToken )
  

    if (!accessToken && !refreshToken) {
        return res.status(401).send('Access Denied. No token provided.');
    }

    try {
        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
        // console.log('auth midle run the first try loop' , decoded )
        if(decoded) {
            req.userid = decoded.userid
            next();
        }
        } catch (error) {
            if (!refreshToken) {
            return res.status(401).send('Access Denied. No refresh token provided.');
            }
            try {
            const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
            // console.log('auth midle run the second try loop' , decoded )
            const accessToken = jwt.sign({ userid: decoded.userid }, process.env.JWT_SECRET, { expiresIn: '1h' });
            // console.log('auth midle run the second try loop accessTo' , accessToken )
            req.userid = decoded.userid
            res
                .cookie('refreshToken', refreshToken)
                .cookie('accessToken', accessToken)
            next();

            } catch (error) {
            return res.status(400).send('Invalid Token.');
            }
  }
};

module.exports = authMiddle