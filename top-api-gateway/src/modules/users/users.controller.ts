import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('users')
export class UsersController {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
  ) {}

  @Get()
  findAll(): Observable<any> {
    return this.usersClient.send({ cmd: 'findAllUsers' }, {});
  }

  @Get(':id')
  findOne(@Param('id') id: string): Observable<any> {
    return this.usersClient.send({ cmd: 'findOneUser' }, { id });
  }

  @Post()
  create(@Body() createUserDto: any): Observable<any> {
    return this.usersClient.send({ cmd: 'createUser' }, createUserDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: any): Observable<any> {
    return this.usersClient.send(
      { cmd: 'updateUser' },
      { id, ...updateUserDto },
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string): Observable<any> {
    return this.usersClient.send({ cmd: 'deleteUser' }, { id });
  }
}
