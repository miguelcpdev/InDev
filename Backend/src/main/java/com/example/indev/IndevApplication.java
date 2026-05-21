package com.example.indev;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
@EnableCaching
public class IndevApplication {

	public static void main(String[] args) {
		Dotenv dotenv = Dotenv.configure().ignoreIfMissing().load();
		System.setProperty("SUPABASE_DB_URL", dotenv.get("SUPABASE_DB_URL"));
		System.setProperty("SUPABASE_DB_USERNAME", dotenv.get("SUPABASE_DB_USERNAME"));
		System.setProperty("SUPABASE_DB_PASSWORD", dotenv.get("SUPABASE_DB_PASSWORD"));
		System.setProperty("EXTERNAL_GAMES_URL", dotenv.get("EXTERNAL_GAMES_URL"));
		System.setProperty("EXTERNAL_GAMES_API_KEY", dotenv.get("EXTERNAL_GAMES_API_KEY"));
		System.setProperty("SUPABASE_API_KEY", dotenv.get("SUPABASE_API_KEY"));
		System.setProperty("SUPABASE_URL", dotenv.get("SUPABASE_URL"));
		System.setProperty("SUPABASE_DEFAULT_AVATAR_URL", dotenv.get("SUPABASE_DEFAULT_AVATAR_URL"));
		System.setProperty("JWT_SECRET", dotenv.get("JWT_SECRET"));
		SpringApplication.run(IndevApplication.class, args);
	}

}
