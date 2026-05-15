import { requireAuth } from "./middleware/requireAuth.js";
import { Comments } from "./models/Comments.js";
import { Posts } from "./models/Posts.js";
import { Users } from "./models/Users.js";
import commentMutation from "./resolvers/comment/Mutation.js";
import commentQuery from "./resolvers/comment/Query.js";
import postMutation from "./resolvers/post/Mutation.js";
import postQuery from "./resolvers/post/Query.js";
import userMutation from "./resolvers/user/Mutation.js";
import userQuery from "./resolvers/user/Query.js";

const resolvers = {
	Query: {
		...userQuery,
		...postQuery,
		...commentQuery,
	},
	Mutation: {
		...userMutation,
		...postMutation,

		post: requireAuth(async (_, { id }) => {
			return await Posts.findById(id);
		}),
	},

	PostMutation: {
		...commentMutation,
	},

	Post: {
		id: (parent) => parent.id ?? parent._id,
		user: async (parent) => {
			return await Users.findOne({ _id: parent.user });
		},
		comments: async (parent) => {
			return await Comments.find({ post: parent._id });
		},
	},
	User: {
		id: (parent) => parent.id ?? parent._id,
		posts: async (parent) => {
			return await Posts.find({ user: parent._id });
		},
	},
	Comment: {
		id: (parent) => parent.id ?? parent._id,
		user: async (parent) => await Users.findOne({ _id: parent.user }),
		post: async (parent) => await Posts.findOne({ _id: parent.post }),
	},
};
export default resolvers;
