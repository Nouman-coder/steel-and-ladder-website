-- Steel & Ladder Real Estate & Construction
-- phpMyAdmin / MySQL / MariaDB Database Schema
-- Matches config/database.php, setup-admin.php, api/*, and admin/*

CREATE DATABASE IF NOT EXISTS `steel_ladder_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `steel_ladder_db`;

-- 1. Admin Users
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL,
  `full_name` VARCHAR(150) NOT NULL DEFAULT '',
  `email` VARCHAR(150) NOT NULL DEFAULT '',
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_users_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Customer Inquiries (from contact form -> api/save-inquiry.php)
CREATE TABLE IF NOT EXISTS `inquiries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `interest` VARCHAR(150) NOT NULL,
  `message` TEXT DEFAULT NULL,
  `status` ENUM('New', 'Contacted', 'Completed') NOT NULL DEFAULT 'New',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_inquiries_status` (`status`),
  KEY `idx_inquiries_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Construction Feedback (from feedback form -> api/save-feedback.php)
CREATE TABLE IF NOT EXISTS `construction_feedback` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT '',
  `message` TEXT NOT NULL,
  `status` ENUM('New', 'Contacted', 'Completed') NOT NULL DEFAULT 'New',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_construction_feedback_status` (`status`),
  KEY `idx_construction_feedback_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Properties (managed via admin/properties.php)
CREATE TABLE IF NOT EXISTS `properties` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `intent` VARCHAR(50) NOT NULL DEFAULT '',
  `category` VARCHAR(100) NOT NULL DEFAULT '',
  `property_type` VARCHAR(100) NOT NULL DEFAULT '',
  `price` VARCHAR(100) NOT NULL DEFAULT '',
  `location` VARCHAR(255) NOT NULL DEFAULT '',
  `area` VARCHAR(100) NOT NULL DEFAULT '',
  `bedrooms` VARCHAR(50) NOT NULL DEFAULT '',
  `bathrooms` VARCHAR(50) NOT NULL DEFAULT '',
  `description` TEXT DEFAULT NULL,
  `status` ENUM('Available', 'Sold', 'Rented') NOT NULL DEFAULT 'Available',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_properties_status` (`status`),
  KEY `idx_properties_intent` (`intent`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Construction Projects (managed via admin/projects.php)
CREATE TABLE IF NOT EXISTS `construction_projects` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT '',
  `location` VARCHAR(255) NOT NULL DEFAULT '',
  `description` TEXT DEFAULT NULL,
  `image_url` TEXT DEFAULT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'In Progress',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_construction_projects_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Property Images (ready for image upload management)
CREATE TABLE IF NOT EXISTS `property_images` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `property_id` INT UNSIGNED NOT NULL,
  `image_path` VARCHAR(500) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_property_images_property_id` (`property_id`),
  CONSTRAINT `fk_property_images_property`
    FOREIGN KEY (`property_id`) REFERENCES `properties` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Website Components & Settings (managed via admin/website.php)
CREATE TABLE IF NOT EXISTS `site_settings` (
  `setting_key` VARCHAR(100) NOT NULL,
  `setting_value` MEDIUMTEXT DEFAULT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Contact Us Queries (from #contactForm -> api/save-contact.php)
CREATE TABLE IF NOT EXISTS `contact_queries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `interest` VARCHAR(150) NOT NULL,
  `message` TEXT DEFAULT NULL,
  `status` ENUM('New', 'Contacted', 'Completed') NOT NULL DEFAULT 'New',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contact_queries_status` (`status`),
  KEY `idx_contact_queries_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Construction Rates (managed via admin/construction-rates.php)
CREATE TABLE IF NOT EXISTS `construction_rates` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `plot_size` VARCHAR(100) NOT NULL,
  `construction_type` VARCHAR(80) NOT NULL,
  `ground_label` VARCHAR(100) NOT NULL,
  `grounds_count` INT UNSIGNED NOT NULL DEFAULT 1,
  `per_ground_price` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `total_price` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `covered_area` VARCHAR(100) NOT NULL DEFAULT '',
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_cr_plot_type` (`plot_size`, `construction_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Construction Quote Requests (from #estimatorForm -> api/save-quote.php)
CREATE TABLE IF NOT EXISTS `construction_quotes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `plot_size` VARCHAR(100) NOT NULL,
  `construction_type` VARCHAR(100) NOT NULL,
  `ground_label` VARCHAR(100) NOT NULL,
  `grounds_count` INT UNSIGNED NOT NULL DEFAULT 1,
  `per_ground_price` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `total_price` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `covered_area` VARCHAR(100) NOT NULL DEFAULT '',
  `status` ENUM('New', 'Contacted', 'Completed') NOT NULL DEFAULT 'New',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_cquote_status` (`status`),
  KEY `idx_cquote_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
