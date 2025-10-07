import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, ExtractJwt } from "passport-jwt";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(private configService: ConfigService , private prisma:PrismaService) {
        const jwtSecret = configService.get<string>('JWT_SECRET') || 'default-secret'; 

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: jwtSecret,
        });
    }

    // validate user by email
    async validate(payload: {sub: number, email:string}) {
        const user = await this.prisma.user.findFirst({where:{email:payload.email}});
        return user;
    }
}
