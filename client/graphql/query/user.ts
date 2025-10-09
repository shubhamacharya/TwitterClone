import { graphql } from "../../gql";
export const verifyGoogleTokenQuery = /* GraphQL */ graphql(`
    query VerifyGoogleToken($token: String!) {
        verifyGoogleToken(token: $token)
    }
`);