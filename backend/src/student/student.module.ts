import { StudentRepository } from "./student.repository.ts";
import { StudentService } from "./student.service.ts";
import { StudentController } from "./student.controller.ts";
import { createStudentRouter } from "./student.router.ts";
import { userServiceInstance } from "../user/user.module.ts";
import { databaseInstance } from "../database/dataBase.ts";
import { userRepositoryInstance } from "../user/user.module.ts";

const studentRepository = new StudentRepository(
  databaseInstance,
  userRepositoryInstance,
);
const studentService = new StudentService(
  userServiceInstance,
  studentRepository,
);
const studentController = new StudentController(studentService);
const studentRouter = createStudentRouter(studentController);

export { studentService, studentRepository, studentController, studentRouter };
