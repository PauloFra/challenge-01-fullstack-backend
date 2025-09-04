import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { User, UserStatus } from "../domain/user.entity";
import { IUserRepository } from "../domain/user.repository.interface";

@Injectable()
export class UserService {
  constructor(
    @Inject("IUserRepository") private readonly userRepository: IUserRepository
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async findById(id: number): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async create(user: User): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(user.email);
    if (existingUser) {
      throw new Error(`User with email ${user.email} already exists`);
    }

    const newUser = {
      ...user,
      status: user.status || UserStatus.ACTIVE,
      is_deleted: false,
      created: new Date(),
    };

    return this.userRepository.create(newUser);
  }

  async update(id: number, user: Partial<User>): Promise<User> {
    const updatedUser = await this.userRepository.update(id, {
      ...user,
      updated: new Date(),
    });

    if (!updatedUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return updatedUser;
  }

  async delete(id: number): Promise<boolean> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return this.userRepository.softDelete(id);
  }
}
