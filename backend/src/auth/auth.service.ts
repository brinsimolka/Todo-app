import { ForbiddenException, Injectable } from '@nestjs/common';
import { AuthDto } from 'src/auth/dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as argon from 'argon2';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class AuthService {
    constructor(private prisma : PrismaService, private jwt:JwtService, private config: ConfigService){}
    async signin(dto : AuthDto){
        // find user by email
        const user = await this.prisma.user.findFirst({
            where: { email: dto.email },
        });
        
        //if user doesnt exist -> throw exception
        if(!user) throw new ForbiddenException('email incorrect');
        //compare password
        const compare = await argon.verify(user.hash, dto.password);
        //if password is incorrect -> throw exception
        if(!compare) throw new ForbiddenException('password incorrect');
        //if password is correct -> return user
        return this.signtoken(user.id,user.email);


        

    }
    async signup(dto: AuthDto){
        // we re going to generate the password
        const hash = await argon.hash(dto.password);
        // and here we re going to save the new user in our database
        try{
        const user = await this.prisma.user.create({
            data:{
                email: dto.email,
                hash,
                name:dto.name,
            },
        });
    
        // and here we re going to return the saved user
        return this.signtoken(user.id,user.email);
    }catch(error){
        if(error instanceof PrismaClientKnownRequestError){
            if(error.code === 'P2002'){
                // if the email is already taken
                throw new ForbiddenException('already taken !!');

            }

        } throw error;
}

    }

    async signtoken(userId:number, email:string): Promise<{access_token:string}>{
        // we re going to generate a token
        const payload={Sub: userId,email};
        const secret =  this.config.get('JWT_SECRET');

        const token=  await this.jwt.signAsync(payload,{
            expiresIn: '15m',
            secret:secret,
        });
        return{
            access_token:token,
        }
    }



    
}