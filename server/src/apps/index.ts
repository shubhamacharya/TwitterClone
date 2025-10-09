import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from '@as-integrations/express5';
import { User } from "../apps/user/index";

export async function initServer() {
    const app = express();
    app.use(cors());
    app.use(bodyParser.json());
    const graphqlServer = new ApolloServer({
        typeDefs: `
            ${User.types},
            type Query {
                ${User.queries}
            }
        `,
        resolvers: {
            Query: {
                ...User.resolvers.queries,
            }
        },
    })
    await graphqlServer.start();
    app.use('/graphql', expressMiddleware(graphqlServer));

    return app;
}

