# ── Stage 1: Build the JAR ─────────────────────────────────────────────────────
FROM maven:3.9.6-eclipse-temurin-17 AS builder
WORKDIR /app

# Copy pom.xml first (layer-cache Maven deps)
COPY backend/pom.xml ./pom.xml
RUN mvn dependency:go-offline -B

# Copy source and build
COPY backend/src ./src
RUN mvn package -DskipTests -B

COPY backend/pom.xml ./pom.xml
COPY backend/src ./src

# ── Stage 2: Run the JAR ───────────────────────────────────────────────────────
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

COPY --from=builder /app/target/examseat-backend-1.0.0.jar app.jar

# Render.com sets PORT automatically; default to 8080
ENV PORT=8080
EXPOSE $PORT

ENTRYPOINT ["java", "-jar", "app.jar", "--server.port=${PORT}"]
