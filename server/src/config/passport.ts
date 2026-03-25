import { env } from "@/config/env.js";
import { AppError } from "@/errors/appError.js";
import { oauthLoginService } from "@/modules/auth/auth.service.js";
import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

// Serialize user (not needed for JWT, but passport requires it for sessions usually)
passport.serializeUser((user: any, done) => {
    done(null, user);
});

passport.deserializeUser((user: any, done) => {
    done(null, user);
});

// 1. Google Strategy
passport.use(
    new GoogleStrategy(
        {
            clientID: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
            callbackURL: env.GOOGLE_CALLBACK_URL,
            passReqToCallback: true,
        },
        async (req, accessToken, refreshToken, profile, done) => {
            try {
                if (!profile.emails || !profile.emails[0]) {
                    return done(
                        new AppError({
                            message: "Email not found in Google profile",
                            statusCode: 400,
                            code: "OAUTH_ERROR",
                        })
                    );
                }

                const { user, token } = await oauthLoginService(
                    "google",
                    profile.id,
                    profile.emails[0].value,
                    profile.displayName,
                    profile.photos?.[0]?.value
                );

                // Attach token to user object to use in callback controller
                return done(null, { ...user.toObject(), token });
            } catch (error) {
                return done(error as Error);
            }
        }
    )
);

// 2. GitHub Strategy
passport.use(
    new GitHubStrategy(
        {
            clientID: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET,
            callbackURL: env.GITHUB_CALLBACK_URL,
            passReqToCallback: true,
            scope: ["user:email"], // Request email scope
        },
        async (req: any, accessToken: string, refreshToken: string, profile: any, done: any) => {
            try {
                // Determine email (Github sometimes hides it)
                let email = profile.emails?.[0]?.value;

                if (!email) {
                    return done(
                        new AppError({
                            message: "Private email or no email found in GitHub profile",
                            statusCode: 400,
                            code: "OAUTH_ERROR",
                        })
                    );
                }

                const { user, token } = await oauthLoginService(
                    "github",
                    profile.id,
                    email,
                    profile.displayName || profile.username,
                    profile.photos?.[0]?.value
                );

                return done(null, { ...user.toObject(), token });
            } catch (error) {
                return done(error);
            }
        }
    )
);

export default passport;
