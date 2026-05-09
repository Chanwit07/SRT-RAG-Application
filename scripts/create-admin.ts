import { auth } from "../lib/auth";

async function main() {
    try {
        const result = await auth.api.signUpEmail({
            body: {
                name: "Admin",
                email: "admin@ainative.com",
                password: "12345678"
            }
        });
        console.log("Admin user created successfully!");
        console.log("ID:", result.user.id);
        console.log("Email:", result.user.email);
    } catch (e) {
        console.error("Failed to create admin:", e);
    }
    process.exit(0);
}

main();
