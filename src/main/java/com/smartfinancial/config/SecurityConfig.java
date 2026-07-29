package com.smartfinancial.config;

/*
=========================================================
CLASS: SecurityConfig

PURPOSE:
Configures Spring Security to use JWT Authentication.

FLOW:

Request
   │
   ▼
JwtAuthenticationFilter
   │
   ▼
Spring Security
   │
   ▼
Controller
=========================================================
*/

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.smartfinancial.security.JwtAuthenticationFilter;


import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
    .cors(Customizer.withDefaults())
    .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            .authorizeHttpRequests(auth -> auth
                
      /*           =========================================================
SECURITY CONFIGURATION

PURPOSE:
Defines which API endpoints are publicly accessible.

PUBLIC ENDPOINTS:
- /api/users/register
- /api/users/login
- /error

PROTECTED ENDPOINTS:
All other APIs require authentication.

NOTE:
CSRF is disabled because we are currently testing
REST APIs using Postman.

INTERVIEW KEYWORDS:
SecurityFilterChain
requestMatchers()
permitAll()
CSRF
=========================================================
*/
                
                .requestMatchers(
                            "/api/users/register",
                            "/api/users/login"
                    ).permitAll()
                    .anyRequest().authenticated())

            .httpBasic(Customizer.withDefaults());

        http.addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }

@Bean
CorsConfigurationSource corsConfigurationSource() {

    CorsConfiguration configuration = new CorsConfiguration();

    configuration.addAllowedOrigin("http://localhost:5173");

    configuration.addAllowedMethod("*");

    configuration.addAllowedHeader("*");

    configuration.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

    source.registerCorsConfiguration("/**", configuration);

    return source;
}



}