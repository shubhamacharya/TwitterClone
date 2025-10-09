import { prismaClient } from "../clients/db";
import { User } from "../generated/prisma/client";
import JWT from "jsonwebtoken";
const JWT_SECRET='twitterclone_secret';
export default class JWTService {
    public static generateTokenForUser(user: User) {
        const payload = { id: user?.id, email: user?.email }
        const token = JWT.sign(payload, JWT_SECRET!, { expiresIn: '7d' });
        return token;
    }
}