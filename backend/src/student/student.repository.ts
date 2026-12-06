import { DataBase } from "../database/dataBase.ts";
import { CreateStudentDTO } from "./dto/student.dto.ts";
import type { User } from "../generated/prisma/client.ts";
import { UserRepository } from "../user/user.repository.ts";

export class StudentRepository {
  constructor(
    private database: DataBase,
    private userRepository: UserRepository,
  ) {}

  async _createStudent(studentData: CreateStudentDTO) {
    const { email, password, name, role } = studentData;
    return this.database.$transaction(async (tx) => {
      const user = await this.userRepository.createUser(
        {
          email,
          password,
          name,
          role,
        },
        tx,
      );

      return tx.student.create({
        data: {
          course: studentData.course,
          user: {
            connect: { user_id: user.user_id },
          },
        },
        include: {
          user: true,
        },
      });
    });
  }

  async findAll(take: number, skip: number) {
    return await this.database.student.findMany({
      take,
      skip,
      include: {
        user: true,
      },
    });
  }

  async findById(id: number) {
    return await this.database.student.findUnique({
      where: { student_id: id },
      include: {
        user: true,
      },
    });
  }

  async deleteStudent(id: number) {
    try {
      await this.database.user.delete({
        where: { user_id: id },
      });
      return true;
    } catch {
      return false;
    }
  }

  async count() {
    return this.database.student.count();
  }

  async getStatistics() {
    // FAZER AKI JULIO
  }
}
