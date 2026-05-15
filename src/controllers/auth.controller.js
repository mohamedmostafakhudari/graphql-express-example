import bcrypt from "bcrypt";
import { GraphQLError } from "graphql";
import { Users } from "../models/Users.js";
import { signJwt } from "../utils/jwt.js";

const cookieOptions = {
	httpOnly: true,
	sameSite: "none",
	secure: true,
	maxAge: 15 * 60 * 1000,
	expires: new Date(Date.now() + 15 * 60 * 1000),
};

const signup = async (_, args) => {
	console.log("args", args);
	return await Users.create(args.user);
};

const login = async (_, { user: { email, password } }, { res }) => {
	if (!email || !password) {
		throw new GraphQLError("Invalid email or password", {
			extensions: {
				http: { status: 400 },
			},
		});
	}
	let user = await Users.findOne({ email });
	if (!user) {
		throw new GraphQLError("Invalid Email or password", {
			extensions: {
				http: { status: 401 },
			},
		});
	}

	let isMatch = await bcrypt.compare(password, user.password);
	if (!isMatch) {
		throw new GraphQLError("Invalid Email or password", {
			extensions: {
				http: { status: 401 },
			},
		});
	}

	const accessToken = signJwt({ id: user._id, name: user.name }, "JWT_SECRET");

	res.cookie("access_token", accessToken, cookieOptions);

	return accessToken;
};

export default {
	login,
	signup,
};
