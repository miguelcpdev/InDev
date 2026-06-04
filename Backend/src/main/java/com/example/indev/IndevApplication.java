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
		setIfPresent(dotenv, "SUPABASE_DB_URL");
		setIfPresent(dotenv, "SUPABASE_DB_USERNAME");
		setIfPresent(dotenv, "SUPABASE_DB_PASSWORD");
		setIfPresent(dotenv, "EXTERNAL_GAMES_URL");
		setIfPresent(dotenv, "EXTERNAL_GAMES_API_KEY");
		setIfPresent(dotenv, "SUPABASE_API_KEY");
		setIfPresent(dotenv, "SUPABASE_URL");
		setIfPresent(dotenv, "SUPABASE_DEFAULT_AVATAR_URL");
		setIfPresent(dotenv, "JWT_SECRET");
		SpringApplication.run(IndevApplication.class, args);
	}

	private static void setIfPresent(Dotenv dotenv, String key) {
		String value = dotenv.get(key);
		if (value != null) {
			System.setProperty(key, value);
		}
	}



}
