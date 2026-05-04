import {betterAuth} from "better-auth";
import Database from "better-sqlite3";
import { tr } from "zod/locales";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
    database: new Database("./sqlite.db"),
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
    emailAndPassword: {
        enabled: true,
        // requireEmailVerification:true,
    },
    // emailVerification:{
    //     sendOnSignUp: true,
    //     autoSignInAfterVerification: true,
    //     sendVerificationEmail: async ({ user, url, token }) => {
    //         try {
    //     const { data, error } = await resend.emails.send({
    //         from: 'onboarding@resend.dev',
    //         to: "bunreth552@gmail.com",
    //         subject: 'Verify your email',
    //         html: `<h1>${token}</h1>`,
    //     });

    //     if (error) {
    //         console.error("Resend Error:", error);
    //     } else {
    //         console.log("Email sent successfully:", data);
    //        }
    // } catch (err) {
    //     console.error("Connection Error:", err);
    // }    
    //         await resend.emails.send({
    //             from: 'onboarding@resend.dev',
    //             to: user.email,
    //             subject: 'Hello World',
    //             html: `
    //                 <div style="font-family: sans-serif; padding: 20px;">
    //                     <h2>Welcome to Nexus!</h2>
    //                     <p>Your verification code is:</p>
    //                     <h1 style="letter-spacing: 5px; color: #10b981;">${token}</h1>
    //                     <p>This code will expire in 10 minutes.</p>
    //                 </div>
    //             `,
    //             });
    //         console.log(`Verification code for ${user.email}: ${token}`);
    //     },
        
    // }
   
})