import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { type jwt_payload } from "./auth.dto";
import { UserService } from "src/user/user.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly userService: UserService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET || 'secret'
        });
    }

    async validate(payload: jwt_payload) {
        const user_role = await this.userService.get_user_role(payload.email);
        return {
            user_id: payload.sub,
            email: payload.email,
            role: user_role
        }
    }
}
