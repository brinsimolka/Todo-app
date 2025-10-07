import { Body, Controller , Get, Patch, Req, UseGuards} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { user } from '@prisma/client';
import { Request } from 'express';
import { GetUser } from 'src/auth/decorator';
import { JwtGuard } from 'src/auth/guard';
import { EditUserDto } from './dto';
import { UserService } from './user.service';

@UseGuards(JwtGuard)
@Controller('users')
export class UserController {
    constructor(private userservice : UserService){}
    @Get('me')
    getme(@GetUser() user:user){
        return user;
    }
    @Patch('edit')
    async editUser(@GetUser() user: user, @Body() dto: EditUserDto) {
        const userId = user.id; 
        return this.userservice.edituser(userId, dto);
}



}
