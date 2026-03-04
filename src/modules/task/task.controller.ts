import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TaskService } from './task.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TaskService) {}

  @Get('/:id')
  getTask(@Param('id') id: string) {
    return this.taskService.findOne(parseInt(id));
  }

  @Post('/')
  createTask(@Body() body: any) {
    return this.taskService.create(body);
  }

  @Get()
  getAllTasks() {
    return this.taskService.findAll();
  }

  @Patch('/:id/done')
  markTaskAsDone(@Body() body: any, @Param('id') id: string) {
    return this.taskService.update(parseInt(id), { ...body, completedAt: new Date() });
  }

  @Patch('/:id/pending')
  markTaskAsPending(@Body() body: any, @Param('id') id: string) {
    return this.taskService.update(parseInt(id), { ...body, completedAt: null });
  }

  @Delete('/:id')
  deleteTask(@Param('id') id: string) {
    return this.taskService.remove(parseInt(id));
  }
}
