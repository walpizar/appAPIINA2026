import {
  IsEmail,
  IsNotEmpty,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "tbUsuarios" })
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false, unique: true })
  @MinLength(6, {
    message: "El nombre de usuario debe tener al menos 6 caracteres",
  })
  @MaxLength(100, {
    message: "El nombre de usuario no debe exceder los 100 caracteres",
  })
  @IsEmail(
    {},
    { message: "El nombre de usuario debe ser un correo electrónico válido" },
  )
  @IsNotEmpty({ message: "El nombre de usuario es obligatorio" })
  username: string;

  @Column({ length: 100, nullable: false })
  @MinLength(6, { message: "La contraseña debe tener al menos 6 caracteres" })
  @MaxLength(100, {
    message: "La contraseña no debe exceder los 100 caracteres",
  })
  @IsNotEmpty({ message: "La contraseña es obligatoria" })
  password: string;

  @Column({ length: 50, nullable: false })
  @IsNotEmpty({ message: "El rol es obligatorio" })
  role: string;
}
