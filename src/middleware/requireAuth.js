import { GraphQLError } from "graphql";

export const requireAuth = (resolver) => (parent, args, context, info) => {
	if (!context.user) {
		throw new GraphQLError("Not authenticated", {
			extensions: { code: "UNAUTHENTICATED" },
		});
	}
	return resolver(parent, args, context, info);
};
