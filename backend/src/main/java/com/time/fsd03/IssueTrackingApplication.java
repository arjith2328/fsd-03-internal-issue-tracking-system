package com.time.fsd03;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class IssueTrackingApplication {

    public static void main(String[] args) {
        SpringApplication.run(IssueTrackingApplication.class, args);
    }
}
