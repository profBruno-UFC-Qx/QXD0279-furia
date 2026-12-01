import { UserRepository } from "./user.repository.ts";
import { UserDTO } from "./dto/user.dto.ts";
import { Conflict, NotFoundError } from "../errors/errors.ts";
import { pagWrapper } from "../utils/pagWrapper.ts";
import bcrypt from "bcrypt";
import { UserTypeRoles } from "../enums/roles.ts";
import { payloadProfile } from "./dto/payloadProfile.dto.ts";

export class UserService {
  constructor(private userRepository: UserRepository) {}

  async _validateUserInsertion(user: UserDTO) {
    const { password, email } = user;

    const alreadyExists = await this.userRepository.findUserByEmail(email);

    if (alreadyExists) {
      throw new Conflict("E-mail já cadastrado");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    user.password = passwordHash;
  }

  async createUserInTransaction(user: UserDTO, tx?: any) {
    const { password, email } = user;

    const alreadyExists = await this.userRepository.findUserByEmail(email, tx);

    if (alreadyExists) {
      throw new Conflict("E-mail ja cadastrado");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    user.password = passwordHash;

    return await this.userRepository.createUser(user, tx);
  }

  async findUserByEmail(email: string) {
    return await this.userRepository.findUserByEmail(email);
  }

  async findAll(take = 100, skip = 0) {
    const total = await this.userRepository.count();
    const data = await this.userRepository.findAll(take, skip);

    return { data: data, meta: pagWrapper(take, skip, total) };
  }

  async findById(id: number) {
    return await this.userRepository.findUserById(id);
  }

  async getStats() {
    return await this.userRepository.getStats();
  }

  async getMe(id: number, role: UserTypeRoles) {
    return await this.userRepository.findMe(id, role);
  }

  async getsStatsHome(id: number) {
    return await this.userRepository.getsStatsHome(id);
  }

  async updateMe(id: number, role: UserTypeRoles, payload: payloadProfile) {
    const user = await this.userRepository.findUserById(id);

    if (!user) {
      throw new NotFoundError("Usuário não existe");
    }

    if (role === "student") {
      await this.userRepository.updateProfileStudent(id, payload);
    } else if (role === "teacher") {
      await this.userRepository.updateProfileTeacher(id, {
        name: payload.name,
      });
    }

    return await this.userRepository.findMe(id, role);
  }

  async deleteUser(userId: number) {
    const user = await this.userRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundError("Usuario nao encontrado");
    }

    return await this.userRepository.deleteUser(userId);
  }
}
