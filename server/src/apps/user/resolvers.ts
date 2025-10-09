import axios from "axios";
import JWTService from "../../services/jwt";
import { prismaClient } from "../../clients/db/index";

type GoogleTokenResponse = {
  iss?: String,
  azp?: String,
  aud?: String,
  sub?: String,
  email?: String,
  email_verified?: String,
  nbf?: String,
  name?: String,
  picture?: String,
  given_name?: String,
  family_name?: String,
  iat?: String,
  exp?: String,
  jti?: String,
  alg?: String,
  kid?: String,
  typ?: String
}

const queries = {
    verifyGoogleToken: async (parent: any, {token}:{token: String}) => {
        const googleToken = token
        const googleAuthUrl = `https://oauth2.googleapis.com/tokeninfo?id_token=${googleToken}`
        const { data } = await axios.get<GoogleTokenResponse>(googleAuthUrl.toString(), {
            responseType: 'json'
        })
        
        const user = await prismaClient.user.findUnique({ where : { email: data.email?.toString()! } })
        if(!user){
            await prismaClient.user.create({
                data: {
                    email: data.email?.toString()!,
                    firstName: data.given_name?.toString()!,
                    lastName: data.family_name?.toString()!,
                    profileImageURL: data.picture?.toString() || null
                }
            })
        }
        const userInDB = await prismaClient.user.findUnique({ where : { email: data.email?.toString()! } })
        if(!userInDB) throw new Error("User not found")
        const userToken = JWTService.generateTokenForUser(user!)
        return userToken
    },
};

export const resolvers = {queries};