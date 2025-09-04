import { Controller } from "@nestjs/common";
import { MessagePattern } from "@nestjs/microservices";
import { UserService } from "../application/user.service";
import { CreateUserDto } from "../application/dto/create-user.dto";
import { UserStatus } from "../domain/user.entity";
import { UpdateUserDto } from "../application/dto/update-user.dto";

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern({ cmd: "findAllUsers" })
  async findAll() {
    return this.userService.findAll();
  }

  @MessagePattern({ cmd: "findOneUser" })
  async findOne(data: { id: number }) {
    return this.userService.findById(data.id);
  }

  @MessagePattern({ cmd: "createUser" })
  async create(createUserDto: CreateUserDto) {
    return this.userService.create({
      ...createUserDto,
      status: createUserDto.status || UserStatus.ACTIVE,
      is_deleted: false,
    });
  }

  @MessagePattern({ cmd: "updateUser" })
  async update(data: { id: number } & UpdateUserDto) {
    const { id, ...updateUserDto } = data;
    return this.userService.update(id, updateUserDto);
  }

  @MessagePattern({ cmd: "deleteUser" })
  async remove(data: { id: number }) {
    return this.userService.delete(data.id);
  }
}
