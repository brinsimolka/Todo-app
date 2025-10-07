import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { createtaskdto, edittaskdto } from './dto';
import { user } from '@prisma/client'; 

@Injectable()
export class TaskService {
    constructor(private prisma: PrismaService) {}

    async gettasks(user: user) {  
        return await this.prisma.task.findMany({
            where: { userId: user.id },  
        });
    }

    async createtask(user: user, dto: createtaskdto) {
        return await this.prisma.task.create({
            data: {
                userId: user.id, 
                title: dto.title,
                description: dto.description,
            },
        });
    }

    async edittask(user: user, taskId: number, dto: edittaskdto) {
        return await this.prisma.task.updateMany({
            where: {
                id: taskId,
                userId: user.id,  
            },
            data: dto,
        });
    }

    async deletetask(user: user, taskId: number) {
        return await this.prisma.task.deleteMany({
            where: {
                id: taskId,
                userId: user.id, 
            },
        });
    }
}
