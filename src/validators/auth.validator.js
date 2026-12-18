import * as z from "zod";



const signupSchema = z.object({
    name: z.string().trim().min(2, "Name is required"),
    email: z.string().trim().toLowerCase().email("Please enter a valid email address"),
    phone: z.string().trim().min(10, "Phone number is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    profileUrl: z.string().trim().optional(),
    propertyPrefrences: z.array(z.string()).optional(),
    userType: z.enum(["buyer", "seller"]).optional(),
    location: z
        .object({
            type: z.literal("Point").optional(),
            coordinates: z.tuple([z.number(), z.number()]),
        })
        .optional(),
    firebaseUid: z.string().min(1, "Firebase UID is required"),
    isPhoneNumVerified: z.boolean().optional(),
});




const loginSchema = z.object({
    email: z.string().trim().email("Please enter a valid email address"),
    password: z.string().min(1, "Password is required"),
});



// Validator Middleware
const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        const errors = result.error.issues.map((err) => ({
            field: err.path[0],
            message: err.message,
        }));

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors,
        });
    }

    req.body = result.data;
    next();
};



export default {
    signupSchema,
    loginSchema,
    validate,
};
