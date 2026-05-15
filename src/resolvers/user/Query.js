import { requireAuth } from "../../middleware/requireAuth.js";
import { Users } from "../../models/Users.js";

const userQuery = {
	users: requireAuth(async (_, args, { user }) => {
		return await Users.find().exec();
	}),
	user: requireAuth(async (_, { id }, { user }) => {
		return await Users.findOne({ _id: id });
	}),
	me: requireAuth(async (_, args, { user }) => {
		return user;
	}),
};

export default userQuery;
