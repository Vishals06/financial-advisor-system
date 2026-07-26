package com.smartfinancial.util;


/*
=========================================================
CLASS: JwtUtil

PURPOSE:
Generates and validates JWT tokens.

WORKFLOW:

Login
   ↓
Generate Token
   ↓
Client Stores Token
   ↓
Every Request Sends Token
   ↓
Validate Token
   ↓
Allow Access

WHY THIS CLASS EXISTS:
Instead of storing sessions on the server,
JWT stores user information securely inside a token.

INTERVIEW KEYWORDS:
JWT
Token
Claims
Secret Key
Expiration
Stateless Authentication
=========================================================
*/

import javax.crypto.SecretKey;
import java.util.Date;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.security.Keys;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.Claims;
@Component
public class JwtUtil {

    // Secret Key (Later we will move it to application.properties)
    private static final String SECRET =
            "ThisIsMyVerySecretKeyForJwtAuthentication123456";

    // 24 Hours
    private static final long EXPIRATION = 1000 * 60 * 60 * 24;

    // Generate Secret Key object
   private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes());

    /*
=========================================================
METHOD: generateToken()

PURPOSE:
Creates a JWT token for the authenticated user.

INPUT:
User's email

OUTPUT:
Signed JWT token

INTERVIEW KEYWORDS:
Claims
Issued At
Expiration
HS256
Digital Signature
=========================================================
*/
public String generateToken(String email) {

    return Jwts.builder()
            .subject(email)
            .issuedAt(new Date())
            .expiration(new Date(System.currentTimeMillis() + EXPIRATION))
            .signWith(key, SignatureAlgorithm.HS256)
            .compact();
}



/*
=========================================================
METHOD: extractEmail()

PURPOSE:
Extracts the user's email (subject) from the JWT token.

INPUT:
JWT Token

OUTPUT:
User Email

INTERVIEW KEYWORDS:
Claims
Subject
JWT Payload
=========================================================
*/
public String extractEmail(String token) {

    Claims claims = Jwts.parser()
            .verifyWith(key)
            .build()
            .parseSignedClaims(token)
            .getPayload();

    return claims.getSubject();
}


/*
=========================================================
METHOD: validateToken()

PURPOSE:
Checks whether the JWT token is valid.

RETURNS:
true  -> Valid token
false -> Invalid or expired token

INTERVIEW KEYWORDS:
Token Validation
Expiration
Signature Verification
Exception Handling
=========================================================
*/
public boolean validateToken(String token) {

    try {
        Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token);

        return true;

    } catch (Exception e) {
        return false;
    }
}

}