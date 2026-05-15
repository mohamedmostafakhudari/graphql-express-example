import { ApolloServer } from "@apollo/server";
import { buildSubgraphSchema } from "@apollo/subgraph";
import { expressMiddleware } from "@as-integrations/express5";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { readFileSync } from "fs";
import gql from "graphql-tag";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { connectToDatabase } from "../db/dbConnector.js";
import { checkAuth } from "./middleware/authUser.js";
import resolvers from "./resolvers.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());

const typeDefs = gql(
	readFileSync(resolve(__dirname, "..", "schema.graphql"), {
		encoding: "utf-8",
	}),
);

const server = new ApolloServer({
	schema: buildSubgraphSchema({
		typeDefs: typeDefs,
		resolvers: resolvers,
	}),
	introspection: true,
});

await server.start();

// app.use("/posts", posts)
const corsOptions = {
	origin: "https://sandbox.embed.apollographql.com",
	methods: ["GET", "POST"],
	credentials: true,
	optionsSuccessStatus: 204,
};

app.use(
	"/graphql",
	cors(corsOptions),
	express.json(),
	expressMiddleware(server, {
		context: async ({ req, res }) => {
			let user = await checkAuth(req);
			return { user, req, res };
		},
	}),
);

await connectToDatabase();
app.listen(PORT, () => {
	console.log(`Server is running on port: ${PORT}`);
});
