package com.caregiver.config;

import liquibase.Liquibase;
import liquibase.database.Database;
import liquibase.database.DatabaseFactory;
import liquibase.database.jvm.JdbcConnection;
import liquibase.resource.ClassLoaderResourceAccessor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.sql.DataSource;
import java.sql.Connection;

@Configuration
public class LiquibaseConfig {

    @Bean
    public CommandLineRunner liquibaseDataRunner(DataSource dataSource) {
        return args -> {
            try (Connection connection = dataSource.getConnection()) {
                Database database = DatabaseFactory.getInstance()
                        .findCorrectDatabaseImplementation(new JdbcConnection(connection));
                
                Liquibase liquibase = new Liquibase(
                        "db/changelog/db.changelog-master.yaml",
                        new ClassLoaderResourceAccessor(),
                        database
                );
                
                liquibase.update("");
                System.out.println("✅ Liquibase data migration completed successfully");
            } catch (Exception e) {
                System.err.println("❌ Liquibase data migration failed: " + e.getMessage());
                throw new RuntimeException("Failed to run Liquibase migrations", e);
            }
        };
    }
}

