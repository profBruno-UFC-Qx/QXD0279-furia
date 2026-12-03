import { NotFoundError } from "../errors/errors.ts";
import { UserService } from "../user/user.service.ts";
import { StudentRepository } from "./student.repository.ts";
import { CreateStudentDTO } from "./dto/student.dto.ts";
import { pagWrapper } from "../utils/pagWrapper.ts";

export class StudentService {
  constructor(
    private userService: UserService,
    private studentRepository: StudentRepository,
  ) {}

  async _createStudent(studentData: CreateStudentDTO) {
    await this.userService._validateUserInsertion(studentData);

    return await this.studentRepository._createStudent(studentData);
  }

  async findAll(take: number, skip: number) {
    const total = await this.studentRepository.count();
    const data = await this.studentRepository.findAll(take, skip);
    return { data: data, meta: pagWrapper(take, skip, total) };
  }

  async findById(id: number) {
    const student = await this.studentRepository.findById(id);

    if (!student) {
      throw new NotFoundError("Aluno nao encontrado");
    }

    return student;
  }

  async deleteStudent(id: number) {
    const student = await this.studentRepository.findById(id);

    if (!student || !student.user) {
      throw new NotFoundError("Aluno nao encontrado");
    }

    await this.userService.deleteUser(student.user.user_id);
  }
}
