import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskEntity } from './task.entity';


@Controller('tasks')
export class TasksController {
  /**
   * O construtor injeta a instância do TasksService,
   * permitindo que o controller utilize seus métodos.
   * @param tasksService - A instância do serviço de tarefas.
   */
  constructor(private readonly tasksService: TasksService) {}

  /**
   * Rota para criar uma nova tarefa.
   * Mapeado para o método HTTP POST em '/tasks'.
   * O @Body() decorator extrai os dados do corpo da requisição e os valida
   * usando o CreateTaskDto.
   * @param createTaskDto - Dados para a criação da tarefa.
   * @returns A tarefa recém-criada.
   */
  @Post()
  async create(
    @Body() createTaskDto: CreateTaskDto,
  ): Promise<TaskEntity> {
    return await this.tasksService.create(createTaskDto);
  }

  /**
   * Rota para listar todas as tarefas.
   * Mapeado para o método HTTP GET em '/tasks'.
   * @returns Uma lista de todas as tarefas.
   */
  @Get()
  async findAll(): Promise<TaskEntity[]> {
    return await this.tasksService.findAll();
  }

  /**
   * Rota para buscar uma tarefa específica pelo seu ID.
   * Mapeado para o método HTTP GET em '/tasks/:id'.
   * O @Param('id', ParseIntPipe) extrai o ID da URL,
   * e o ParseIntPipe o transforma de string para número, além de validar se é um número inteiro.
   * @param id - O ID da tarefa a ser buscada.
   * @returns A tarefa encontrada.
   */
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<TaskEntity> {
    return await this.tasksService.findOne(id);
  }

  /**
   * Rota para atualizar uma tarefa existente.
   * Mapeado para o método HTTP PUT em '/tasks/:id'.
   * @param id - O ID da tarefa a ser atualizada.
   * @param updateTaskDto - Os dados para atualização.
   * @returns A tarefa com os dados atualizados.
   */
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<TaskEntity> {
    return await this.tasksService.update(id, updateTaskDto);
  }

  /**
   * Rota para remover uma tarefa.
   * Mapeado para o método HTTP DELETE em '/tasks/:id'.
   * O decorator @HttpCode(HttpStatus.NO_CONTENT) faz com que a resposta
   * retorne o status 204 (No Content) em caso de sucesso, que é a convenção
   * para operações de exclusão bem-sucedidas.
   * @param id - O ID da tarefa a ser removida.
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.tasksService.remove(id);
  }
}