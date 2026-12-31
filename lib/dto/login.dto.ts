import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto{
    @IsEmail({}, {message:"Enter Valid email"})
    email! :string;

    @IsNotEmpty({message: "Please type password"})
    password!: string;
}