// seed.ts
import { auth } from "./src/lib/auth"; // Verify this path!

async function createUser() {
    try {
        await auth.api.signUpEmail({
            body: {
                email: "test@example.com",
                password: "password123",
                name: "Yung Bunnarith",
            },
        });
        console.log("🚀 User created successfully!");
    } catch (e) {
        console.error("❌ Error creating user:", e);
    }
}

createUser();