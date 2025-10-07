import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtGuard } from 'src/auth/guard';
import { TaskService } from './task.service';
import { GetUser } from 'src/auth/decorator';
import { user } from '@prisma/client'; 
import { createtaskdto, edittaskdto } from './dto';

@UseGuards(JwtGuard)
@Controller('tasks')
export class TaskController {
    constructor(private taskservice: TaskService) {}

    @Get('tasks')
    gettasks(@GetUser() user: user) {  
        return this.taskservice.gettasks(user);
    }

    @Post('create')
    createtask(@GetUser() user: user, @Body() dto: createtaskdto) {
        return this.taskservice.createtask(user, dto);
    }

    @Patch('edittask/:id')
    edittask(
        @GetUser() user: user, 
        @Param('id', ParseIntPipe) taskId: number, 
        @Body() dto: edittaskdto
    ) {
        return this.taskservice.edittask(user, taskId, dto);
    }

    @Delete(':id')
    deletetask(@GetUser() user: user, @Param('id', ParseIntPipe) taskId: number) {
        return this.taskservice.deletetask(user, taskId);
    }
}
