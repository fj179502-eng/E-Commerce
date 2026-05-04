import jwt, { decode } from "jsonwebtoken";

export const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    const token = authHeader?.split(" ")[1];
    if (!token) {
        return res.status(401).json("No Token Provide");
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decode) => {
        if (err) {
            return res.status(401).json("Invalid Token");
        }
        req.user = decode;
        next();
    })
}