package com.careercopilot.service;

import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class RecommendationService {

    public static class CompanyTier {
        private String tierName;
        private List<String> companies;

        public CompanyTier(String tierName, List<String> companies) {
            this.tierName = tierName;
            this.companies = companies;
        }

        public String getTierName() { return tierName; }
        public List<String> getCompanies() { return companies; }
    }

    public List<CompanyTier> getCompaniesByRole(String role) {
        String cleanRole = role == null ? "" : role.trim().toLowerCase();
        List<CompanyTier> tiers = new ArrayList<>();

        if (cleanRole.contains("software")) {
            tiers.add(new CompanyTier("Tier 1: Big Tech & Core Tech", Arrays.asList("Google", "Microsoft", "Amazon", "Meta", "Netflix", "Apple")));
            tiers.add(new CompanyTier("Tier 2: High Growth & Product-first", Arrays.asList("Uber", "Airbnb", "Stripe", "Atlassian", "Salesforce", "Slack")));
            tiers.add(new CompanyTier("Tier 3: Enterprise & Service Integrators", Arrays.asList("Accenture", "TCS", "Infosys", "Wipro", "Cognizant")));
        } else if (cleanRole.contains("full stack") || cleanRole.contains("fullstack") || cleanRole.contains("developer")) {
            tiers.add(new CompanyTier("Tier 1: Web Tech Pioneers", Arrays.asList("Netflix", "Airbnb", "Vercel", "Stripe", "Spotify", "GitHub")));
            tiers.add(new CompanyTier("Tier 2: SaaS & Mid-market Giants", Arrays.asList("HubSpot", "Twilio", "Shopify", "Okta", "Canva", "Freshworks")));
            tiers.add(new CompanyTier("Tier 3: IT Consulting & Digital Solutions", Arrays.asList("Deloitte", "Capgemini", "EPAM Systems", "TCS", "Wipro")));
        } else if (cleanRole.contains("ai") || cleanRole.contains("machine learning") || cleanRole.contains("artificial")) {
            tiers.add(new CompanyTier("Tier 1: AI Research & Frontier Tech", Arrays.asList("OpenAI", "Google DeepMind", "Anthropic", "Meta AI", "Tesla", "NVIDIA")));
            tiers.add(new CompanyTier("Tier 2: AI Tooling & Applied ML", Arrays.asList("Scale AI", "Hugging Face", "Cohere", "Jasper AI", "Midjourney")));
            tiers.add(new CompanyTier("Tier 3: Enterprise AI & Analytics", Arrays.asList("IBM Research", "Fractal Analytics", "Accenture AI", "Deloitte AI")));
        } else if (cleanRole.contains("data analyst") || cleanRole.contains("analytics") || cleanRole.contains("data")) {
            tiers.add(new CompanyTier("Tier 1: Data-driven Tech Leaders", Arrays.asList("Google", "Meta", "Netflix", "Amazon", "Snowflake", "Palantir")));
            tiers.add(new CompanyTier("Tier 2: Consumer Web & Analytics-first", Arrays.asList("Spotify", "Airbnb", "Uber", "Lyft", "Pinterest")));
            tiers.add(new CompanyTier("Tier 3: Specialized Analytics & Consulting", Arrays.asList("Mu Sigma", "Fractal Analytics", "LatentView", "Genpact", "EXL")));
        } else {
            // Default generic company suggestion
            tiers.add(new CompanyTier("Tier 1: Top Technology Firms", Arrays.asList("Google", "Microsoft", "Amazon", "Meta")));
            tiers.add(new CompanyTier("Tier 2: Leading Product Companies", Arrays.asList("Uber", "Stripe", "Salesforce")));
            tiers.add(new CompanyTier("Tier 3: Global Technology Services", Arrays.asList("Accenture", "TCS", "Deloitte")));
        }

        return tiers;
    }

    public List<String> getInterviewPrepChecklist(String role) {
        String cleanRole = role == null ? "" : role.trim().toLowerCase();

        if (cleanRole.contains("software")) {
            return Arrays.asList(
                    "Data Structures & Algorithms (Arrays, HashMaps, Trees, Graphs, Heaps)",
                    "Big O notation: Time and Space Complexity Analysis",
                    "Object-Oriented Design (OOD/OOP) & SOLID Principles",
                    "System Design Foundations (Load Balancing, Caching, Databases, Sharding)",
                    "Concurrency, Threads, and Synchronization in Java/C++",
                    "Behavioral Interview Prep (STAR method for Leadership Principles)"
            );
        } else if (cleanRole.contains("full stack") || cleanRole.contains("fullstack") || cleanRole.contains("developer")) {
            return Arrays.asList(
                    "JavaScript Essentials: Event Loop, Scope, Closures, Promises, Async/Await",
                    "DOM Manipulation, Browser Render Pipeline, and Critical Path CSS",
                    "API design: RESTful best practices, GraphQL schemas",
                    "React.js Core: Hooks (useState, useEffect, useMemo), Context, State Management",
                    "Web Security: CORS, JWT authentication, XSS, CSRF protection",
                    "Database Query Optimization, Indexing, and Transactions (SQL vs NoSQL)",
                    "System Design: CDN, Load Balancers, Server-Side Rendering (SSR) vs CSR"
            );
        } else if (cleanRole.contains("ai") || cleanRole.contains("machine learning") || cleanRole.contains("artificial")) {
            return Arrays.asList(
                    "Mathematics for ML: Probability, Linear Algebra, Calculus, Statistics",
                    "Core Machine Learning Models: Linear/Logistic Regression, SVMs, Trees, Ensembles",
                    "Deep Learning Basics: Backpropagation, CNNs, RNNs, Transformers",
                    "Model Evaluation: Overfitting, Regularization, Precision-Recall, ROC-AUC",
                    "MLOps & Deployment: Model Containerization, Feature Stores, Data Drift, Latency",
                    "Coding Practice: Writing standard training loops in PyTorch or TensorFlow",
                    "Generative AI & LLM Fine-Tuning: RAG pipelines, Prompt Engineering techniques"
            );
        } else if (cleanRole.contains("data analyst") || cleanRole.contains("analytics") || cleanRole.contains("data")) {
            return Arrays.asList(
                    "Advanced SQL: Window Functions, CTEs, Subqueries, Complex Joins",
                    "Data Cleaning and Manipulation in Python (Pandas & NumPy)",
                    "Visual Storytelling: Creating charts, dashboards in Tableau / Power BI",
                    "A/B Testing & Statistics (Hypothesis testing, P-values, Confidence intervals)",
                    "Business Case Study: Translating data metrics into actionable product suggestions",
                    "Excel Expertise: Pivot tables, VLOOKUP/XLOOKUP, and basic Macros",
                    "Data ETL Pipeline Concepts: Extract, Transform, and Load workflows"
            );
        } else {
            return Arrays.asList(
                    "Data Structures & Core Algorithms",
                    "Problem Solving & Analytical Thinking",
                    "System Design & Scalability Principles",
                    "Behavioral Prep & Communication Skills"
            );
        }
    }
}
