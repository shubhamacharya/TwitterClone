"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
const axios_1 = __importDefault(require("axios"));
const jwt_1 = __importDefault(require("../../services/jwt"));
const index_1 = require("../../clients/db/index");
const queries = {
    verifyGoogleToken: (parent_1, _a) => __awaiter(void 0, [parent_1, _a], void 0, function* (parent, { token }) {
        var _b, _c, _d, _e, _f, _g;
        const googleToken = token;
        const googleAuthUrl = `https://oauth2.googleapis.com/tokeninfo?id_token=${googleToken}`;
        const { data } = yield axios_1.default.get(googleAuthUrl.toString(), {
            responseType: 'json'
        });
        const user = yield index_1.prismaClient.user.findUnique({ where: { email: (_b = data.email) === null || _b === void 0 ? void 0 : _b.toString() } });
        if (!user) {
            yield index_1.prismaClient.user.create({
                data: {
                    email: (_c = data.email) === null || _c === void 0 ? void 0 : _c.toString(),
                    firstName: (_d = data.given_name) === null || _d === void 0 ? void 0 : _d.toString(),
                    lastName: (_e = data.family_name) === null || _e === void 0 ? void 0 : _e.toString(),
                    profileImageURL: ((_f = data.picture) === null || _f === void 0 ? void 0 : _f.toString()) || null
                }
            });
        }
        const userInDB = yield index_1.prismaClient.user.findUnique({ where: { email: (_g = data.email) === null || _g === void 0 ? void 0 : _g.toString() } });
        if (!userInDB)
            throw new Error("User not found");
        const userToken = jwt_1.default.generateTokenForUser(user);
        return userToken;
    }),
};
exports.resolvers = { queries };
