import express from "express";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import cookieSession from "cookie-session";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

passport.use(new GoogleStrategy({
  clientID: "7530784308-g8d0bv6pgnqctkh278n5b6eu9ju3l9sa.apps.googleusercontent.com",
  clientSecret: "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",
  callbackURL: "/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
}));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

app.use(cookieSession({
  name: 'sessao',
  keys: ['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'],
  maxAge: 24 * 60 * 60 * 1000 // 1 dia
}));

app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    res.send(`<h2>Bem-vindo, ${req.user.displayName}!</h2>
              <p>Email: ${req.user.emails[0].value}</p>
              <img src="${req.user.photos[0].value}" width="100">
              <br><a href="/logout">Sair</a>`);
  } else {
    const fullPath = path.join(__dirname, "login.html");
    res.sendFile(fullPath);
  }
});

// Iniciar login com Google
app.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback do Google
app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/");
  }
);

// Logout
app.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
