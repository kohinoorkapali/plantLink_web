import { ValidateBy, ValidationOptions,   } from "class-validator";

export function SameAs(otherField: string, options?: ValidationOptions){
    return ValidateBy({
        name:"sameAs",
        validator:{ 
            // Checks whether the current field matches the other field.
            validate: (value, args) => 

                // Get the other field's value from the same object and compare them.
                value ===(args?.object as Record<string, unknown>)[otherField],
        }
    },options);
}