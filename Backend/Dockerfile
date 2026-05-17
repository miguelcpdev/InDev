FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy full project into the image (respects Backend/.dockerignore)
COPY . .

# Build the application (skip tests to speed up image build)
RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build /app/target/indev-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]