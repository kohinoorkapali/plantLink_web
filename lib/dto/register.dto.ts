import { IsEmail, IsNotEmpty, Matches, ValidateIf } from "class-validator";
import { SameAs } from "./SameAs";


export class RegisterDto {
    accountType!:string;

    @IsNotEmpty({message: "Please enter first name"})
    firstName!: string;
    
    @IsNotEmpty({message: "Please enter last name"})
    lastName!: string;

        // checked only for nursery owners
    @ValidateIf((user) => user.accountType === "owner")
    @IsNotEmpty({ message: "What is your nursery called?" })
    nurseryName!: string;

    @ValidateIf((user) => user.accountType === "owner")
    @IsNotEmpty({ message: "Where is your nursery?" })
    nurseryLocation!: string;

    @ValidateIf((user) => user.accountType === "owner")
    @Matches(/^9[78]\d{8}$/, { message: "Use a 10-digit number starting with 98 or 97" })
    phone!: string;

    @IsEmail({}, { message: "That email does not look right" })
    email!: string;

    @Matches(/^(?=.*[A-Z])(?=.*\d).{8,}$/, { message: "Use 8+ characters with a capital letter and a number" })
    password!: string;

    @IsNotEmpty({ message: "Type your password again" })
    @SameAs("password", { message: "The two passwords are different" })
    confirmPassword!: string;
}