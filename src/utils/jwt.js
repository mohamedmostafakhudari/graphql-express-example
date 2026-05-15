import jwt from "jsonwebtoken";

export const signJwt = (payload, key, options) => {
	return jwt.sign(payload, process.env[key]);
};

export const verifyJwt = (token, key) => {
	try {
		const decoded = jwt.verify(token, process.env[key]);
		return decoded;
	} catch (error) {
		console.log(error);
		throw error;
	}
};
