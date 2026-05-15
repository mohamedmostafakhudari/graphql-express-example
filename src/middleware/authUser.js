import { verifyJwt } from "../utils/jwt.js";

export const checkAuth = async (req) => {
	try {
		let accessToken;
		if (
			req.headers.authorization &&
			req.headers.authorization.startsWith("Bearer")
		) {
			accessToken = req.headers.authorization.split(" ")[1];
		} else if (req.cookies.access_token) {
			const { access_token: token } = req.cookies;
			accessToken = token;
		}

		if (!accessToken) return null;

		const decoded = verifyJwt(accessToken, "JWT_SECRET");

		if (!decoded) return null;

		return decoded;
	} catch (error) {
		return null;
	}
};
