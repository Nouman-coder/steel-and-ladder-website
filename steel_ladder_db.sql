-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 01, 2026 at 06:13 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `steel_ladder_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(10) UNSIGNED NOT NULL,
  `username` varchar(100) NOT NULL,
  `full_name` varchar(150) NOT NULL DEFAULT '',
  `email` varchar(150) NOT NULL DEFAULT '',
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `username`, `full_name`, `email`, `password`, `created_at`) VALUES
(1, 'admin', 'Steel & Ladder Admin', 'qnouman193@gmail.com', '$2y$10$AEIcuIn.rmE.Uzp/8Qeo0u2Qdl8oCQEDfAL/eOUt.HNdWcZlaLcZK', '2026-12-01 15:07:49');

-- --------------------------------------------------------

--
-- Table structure for table `construction_feedback`
--

CREATE TABLE `construction_feedback` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `category` varchar(100) NOT NULL DEFAULT '',
  `message` text NOT NULL,
  `status` enum('New','Contacted','Completed') NOT NULL DEFAULT 'New',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `construction_feedback`
--

INSERT INTO `construction_feedback` (`id`, `name`, `phone`, `category`, `message`, `status`, `created_at`) VALUES
(1, 'Tariq Jamali', '0301-8392011', 'House Construction', 'Need a BOQ and per sq. ft. rate for a 240 sq. yds Ground + 1 grey structure in Qasimabad.', 'New', '2026-12-01 15:06:15'),
(2, 'Nadia Soomro', '0334-2201945', 'Villa Construction', 'Very impressed with your Wadhu Wah Road villa finishing. Would like to discuss interior options.', 'Contacted', '2026-12-01 15:06:15'),
(3, 'Usman Bhutto', '0315-9940213', 'Commercial Shops', 'Looking for contractor rates for 2 double-height retail shops on Main Boulevard.', 'New', '2026-12-01 15:06:15'),
(4, 'Hina Panhwar', '0300-9314420', 'Client Feedback / Review', 'Smooth milestone updates and transparent material billing throughout our home build.', 'Completed', '2026-12-01 15:06:15');

-- --------------------------------------------------------

--
-- Table structure for table `construction_projects`
--

CREATE TABLE `construction_projects` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL DEFAULT '',
  `location` varchar(255) NOT NULL DEFAULT '',
  `description` text DEFAULT NULL,
  `image_url` text DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'In Progress',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `construction_projects`
--

INSERT INTO `construction_projects` (`id`, `title`, `category`, `location`, `description`, `image_url`, `status`, `created_at`) VALUES
(1, '240 Sq. Yds Turnkey Modern Villa', 'Villa', 'Qasimabad, Hyderabad', 'Constructed from foundation to turnkey luxury finishing by the Steel & Ladder engineering team near Wadhu Wah  \r\n    Road.', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=82', 'Completed', '2026-12-01 15:06:15'),
(2, 'Al-Mizan Residential Apartments', 'Flat', 'Wadhu Wah Road, Hyderabad', 'Earthquake-resistant RCC residential flats featuring modern elevation, spacious lounges, and dedicated      \r\n    parking.', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1000&q=82', 'In Progress', '2026-12-01 15:06:15'),
(3, '120 & 200 Sq. Yds Family Houses', 'House', 'Latifabad, Hyderabad', 'Thoughtfully planned family residences built with A-grade steel, durable masonry, and clean contemporary        \r\n    interiors.', 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=82', 'In Progress', '2026-12-01 15:06:15'),
(4, 'Tahmeer Boulevard Commercial Shops', 'Shops', 'Auto Bhan Road, Hyderabad', 'Double-height retail shops designed for high commercial visibility, durable flooring, and effortless       \r\n    customer access.', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82\nhttps://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=82', 'Completed', '2026-12-01 15:06:15');

-- --------------------------------------------------------

--
-- Table structure for table `construction_quotes`
--

CREATE TABLE `construction_quotes` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) NOT NULL,
  `plot_size` varchar(100) NOT NULL,
  `construction_type` varchar(100) NOT NULL,
  `ground_label` varchar(100) NOT NULL,
  `grounds_count` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `per_ground_price` bigint(20) UNSIGNED NOT NULL DEFAULT 0,
  `total_price` bigint(20) UNSIGNED NOT NULL DEFAULT 0,
  `covered_area` varchar(100) NOT NULL DEFAULT '',
  `status` enum('New','Contacted','Completed') NOT NULL DEFAULT 'New',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `construction_quotes`
--

INSERT INTO `construction_quotes` (`id`, `name`, `email`, `phone`, `plot_size`, `construction_type`, `ground_label`, `grounds_count`, `per_ground_price`, `total_price`, `covered_area`, `status`, `created_at`) VALUES
(1, 'Sajjad Khan', 'sk5640536@gmail.com', '031111111111', '120 sq. yds', 'Fully Furnished', 'Ground + 1', 2, 4650000, 9300000, '2,040 sq. ft.', 'New', '2026-12-01 16:54:06');

-- --------------------------------------------------------

--
-- Table structure for table `construction_rates`
--

CREATE TABLE `construction_rates` (
  `id` int(10) UNSIGNED NOT NULL,
  `plot_size` varchar(100) NOT NULL,
  `construction_type` varchar(80) NOT NULL,
  `ground_label` varchar(100) NOT NULL,
  `grounds_count` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `per_ground_price` bigint(20) UNSIGNED NOT NULL DEFAULT 0,
  `total_price` bigint(20) UNSIGNED NOT NULL DEFAULT 0,
  `covered_area` varchar(100) NOT NULL DEFAULT '',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `construction_rates`
--

INSERT INTO `construction_rates` (`id`, `plot_size`, `construction_type`, `ground_label`, `grounds_count`, `per_ground_price`, `total_price`, `covered_area`, `notes`, `created_at`) VALUES
(1, '120 sq. yds', 'Grey Structure', 'Ground Only', 1, 2300000, 2300000, '1,020 sq. ft.', 'A-grade steel and solid block masonry.', '2026-12-01 16:42:47'),
(2, '120 sq. yds', 'Grey Structure', 'Ground + 1', 2, 2200000, 4400000, '2,040 sq. ft.', 'Double-story grey structure package.', '2026-12-01 16:42:47'),
(3, '120 sq. yds', 'Fully Furnished', 'Ground Only', 1, 4850000, 4850000, '1,020 sq. ft.', 'Turnkey finishing with tiles, woodwork, and fixtures.', '2026-12-01 16:42:47'),
(4, '120 sq. yds', 'Fully Furnished', 'Ground + 1', 2, 4650000, 9300000, '2,040 sq. ft.', 'Complete turnkey double-story residence.', '2026-12-01 16:42:47'),
(5, '240 sq. yds', 'Grey Structure', 'Ground Only', 1, 4600000, 4600000, '2,040 sq. ft.', 'RCC frame with branded steel.', '2026-12-01 16:42:47'),
(6, '240 sq. yds', 'Grey Structure', 'Ground + 1', 2, 4400000, 8800000, '4,080 sq. ft.', 'Ground + 1 grey structure.', '2026-12-01 16:42:47'),
(7, '240 sq. yds', 'Grey Structure', 'Ground + 2', 3, 4250000, 12750000, '6,120 sq. ft.', 'Three-level residential grey structure.', '2026-12-01 16:42:47'),
(8, '240 sq. yds', 'Fully Furnished', 'Ground Only', 1, 9650000, 9650000, '2,040 sq. ft.', 'Complete luxury single-story turnkey villa.', '2026-12-01 16:42:47'),
(9, '240 sq. yds', 'Fully Furnished', 'Ground + 1', 2, 9200000, 18400000, '4,080 sq. ft.', 'Complete luxury Ground + 1 turnkey villa.', '2026-12-01 16:42:47');

-- --------------------------------------------------------

--
-- Table structure for table `contact_queries`
--

CREATE TABLE `contact_queries` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `interest` varchar(150) NOT NULL,
  `message` text DEFAULT NULL,
  `status` enum('New','Contacted','Completed') NOT NULL DEFAULT 'New',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contact_queries`
--

INSERT INTO `contact_queries` (`id`, `name`, `phone`, `email`, `interest`, `message`, `status`, `created_at`) VALUES
(1, 'Zainab Abbasi', '0302-4118920', 'zainab.abbasi@gmail.com', 'Buying a property', 'Looking for a 240 sq. yds house in Qasimabad near Wadhu Wah Road.', 'New', '2026-12-01 16:35:44'),
(2, 'Salman Lashari', '0331-3890124', 'salman.lashari@gmail.com', 'Construction / renovation', 'Want a turnkey construction quote for a 200 sq. yds plot in Latifabad.', 'Contacted', '2026-12-01 16:35:44'),
(3, 'Imran Junejo', '0314-9201188', 'imran.junejo@gmail.com', 'Investment consultation', 'Interested in commercial plots or retail shops along Auto Bhan Road.', 'New', '2026-12-01 16:35:44'),
(4, 'Sajjad Khan', '031111111111', 'sk5640536@gmail.com', 'Buying a property', 'nothing', 'New', '2026-12-01 16:41:25');

-- --------------------------------------------------------

--
-- Table structure for table `inquiries`
--

CREATE TABLE `inquiries` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(150) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `interest` varchar(150) NOT NULL,
  `message` text DEFAULT NULL,
  `status` enum('New','Contacted','Completed') NOT NULL DEFAULT 'New',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `inquiries`
--

INSERT INTO `inquiries` (`id`, `name`, `phone`, `email`, `interest`, `message`, `status`, `created_at`) VALUES
(1, 'Ahmed Khan', '0300-3012456', 'ahmed.khan@gmail.com', 'Buying a property', 'Looking for a 240 sq. yds house in Qasimabad near Wadhu Wah Road.', 'New', '2026-12-01 15:06:15'),
(2, 'Sara Memon', '0333-2849102', 'sara.memon@yahoo.com', 'Construction / renovation', 'Planning turnkey construction for a 200 sq. yds plot in Latifabad Unit 7.', 'Contacted', '2026-12-01 15:06:15'),
(3, 'Bilal Talpur', '0312-3908844', 'bilal.talpur@gmail.com', 'Investment consultation', 'Interested in commercial shops or residential plots along Auto Bhan Road.', 'New', '2026-12-01 15:06:15'),
(4, 'Fatima Shaikh', '0321-3119077', NULL, 'Renting a property', 'Need a 3-bedroom portion or upper floor in Naseem Nagar for family.', 'Completed', '2026-12-01 15:06:15'),
(5, 'Kamran Qureshi', '0345-8221904', 'kamran.q@gmail.com', 'Buying a property', 'Want to schedule a site visit for The Courtyard Residence this weekend.', 'Contacted', '2026-12-01 15:06:15'),
(6, 'Tahmeer Ahmed', '031111111111', 'tahmeer@gmail.com', 'Construction: Al-Mizan Residential Apartments (Flat · Wadhu Wah Road, Hyderabad)', 'Selected Construction: Al-Mizan Residential Apartments (Flat · Wadhu Wah Road, Hyderabad)\r\nWhatsApp No: 03173290960\r\nBudget: 12000000', 'New', '2026-12-01 16:11:45'),
(7, 'Sajjad Khan', '301010101', 'sajjad@gmail.com', 'Property: Olive Grove Family Home (Latifabad, Hyderabad · PKR 1.35 Crore)', 'Selected Property: Olive Grove Family Home (Latifabad, Hyderabad · PKR 1.35 Crore)\r\nWhatsApp No: 030303030\r\nBudget: 12000000', 'New', '2026-12-01 16:16:19'),
(8, 'Nouman Ahmed', '03199304887', 'sk5640536@gmail.com', 'Property: Wadhu Wah Corner Portion (Wadhu Wah Road, Qasimabad, Hyderabad · PKR 85,000 / month)', 'Selected Property: Wadhu Wah Corner Portion (Wadhu Wah Road, Qasimabad, Hyderabad · PKR 85,000 / month)\r\nWhatsApp No: 03199304887\r\nBudget: PKR 50 Lac – 1 Crore', 'Completed', '2026-12-01 16:26:40');

-- --------------------------------------------------------

--
-- Table structure for table `properties`
--

CREATE TABLE `properties` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `intent` varchar(50) NOT NULL DEFAULT '',
  `category` varchar(100) NOT NULL DEFAULT '',
  `property_type` varchar(100) NOT NULL DEFAULT '',
  `price` varchar(100) NOT NULL DEFAULT '',
  `location` varchar(255) NOT NULL DEFAULT '',
  `area` varchar(100) NOT NULL DEFAULT '',
  `bedrooms` varchar(50) NOT NULL DEFAULT '',
  `bathrooms` varchar(50) NOT NULL DEFAULT '',
  `description` text DEFAULT NULL,
  `status` enum('Available','Sold','Rented') NOT NULL DEFAULT 'Available',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `properties`
--

INSERT INTO `properties` (`id`, `title`, `intent`, `category`, `property_type`, `price`, `location`, `area`, `bedrooms`, `bathrooms`, `description`, `status`, `created_at`) VALUES
(1, 'The Courtyard Residence', 'buy', 'ready', 'residential', 'PKR 2.85 Crore', 'Qasimabad, Hyderabad', '240 sq. yds', '4 beds', '5 baths', 'Brand new modern double-story residence with\r\n    designer kitchen, spacious lounge, and covered car porch.', 'Available', '2026-12-01 15:06:15'),
(2, '120 Sq. Yds Residential Plot', 'buy', 'plot', 'plot', 'PKR 48 Lac', 'Naseem Nagar, Qasimabad, Hyderabad', '120 sq. yds', 'Residential Plot', '40ft Road', 'Clear-title residential  \r\n    plot on a 40ft wide street, ideal for immediate family home construction.', 'Available', '2026-12-01 15:06:15'),
(3, 'Vista Business Suites', 'buy', 'commercial', 'commercial', 'PKR 3.40 Crore', 'Auto Bhan Road, Hyderabad', '1,400 sq. ft.', 'Office suite', '2 washrooms', 'Prime commercial office  \r\n    suite with elevator access, dedicated parking, and main road frontage.', 'Available', '2026-12-01 15:06:15'),
(4, 'Olive Grove Family Home', 'buy', 'ready', 'residential', 'PKR 1.35 Crore', 'Latifabad, Hyderabad', '160 sq. yds', '3 beds', '4 baths', 'Well-planned family residence in a quiet    \r\n    block close to schools, parks, and markets.', 'Sold', '2026-12-01 15:06:15'),
(5, 'Wadhu Wah Corner Portion', 'rent', 'ready', 'residential', 'PKR 85,000 / month', 'Wadhu Wah Road, Qasimabad, Hyderabad', '200 sq. yds', '3 beds', '3 baths', 'Bright, airy          \r\n    ground-floor corner portion with separate utility meters and dedicated parking.', 'Rented', '2026-12-01 15:06:15');

-- --------------------------------------------------------

--
-- Table structure for table `property_images`
--

CREATE TABLE `property_images` (
  `id` int(10) UNSIGNED NOT NULL,
  `property_id` int(10) UNSIGNED NOT NULL,
  `image_path` varchar(500) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `property_images`
--

INSERT INTO `property_images` (`id`, `property_id`, `image_path`, `created_at`) VALUES
(1, 1, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82', '2026-12-01 15:06:15'),
(2, 1, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=82', '2026-12-01 15:06:15'),
(3, 3, 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82', '2026-12-01 15:06:15'),
(4, 2, 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82', '2026-12-01 15:52:18'),
(5, 4, 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=82', '2026-12-01 15:52:18'),
(6, 5, 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=82', '2026-12-01 15:52:18');

-- --------------------------------------------------------

--
-- Table structure for table `site_settings`
--

CREATE TABLE `site_settings` (
  `setting_key` varchar(100) NOT NULL,
  `setting_value` mediumtext DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `site_settings`
--

INSERT INTO `site_settings` (`setting_key`, `setting_value`, `updated_at`) VALUES
('brand_name', 'STEEL & LADDER', '2026-12-01 15:42:26'),
('brand_subtitle', 'REAL ESTATE · CONSTRUCTION', '2026-12-01 15:42:26'),
('data_source_mode', 'auto', '2026-12-01 17:11:21'),
('email_address', 'qnouman193@gmail.com', '2026-12-01 15:42:26'),
('footer_copyright', 'Steel & Ladder. All rights reserved.', '2026-12-01 15:42:26'),
('footer_mid_text', 'Real Estate · Construction · Qasimabad, Hyderabad', '2026-12-01 15:42:26'),
('footer_right_text', 'Crafted with precision.', '2026-12-01 15:42:26'),
('footer_tagline', 'Thoughtful spaces. Lasting value across Hyderabad.', '2026-12-01 15:42:26'),
('logo_path', 'logo.png', '2026-12-01 15:42:26'),
('map_coords', '25.411668,68.338555', '2026-12-01 15:42:26'),
('map_label', 'OUR LOCATION · WADHU WAH ROAD', '2026-12-01 15:42:26'),
('map_link', 'https://maps.app.goo.gl/GzLShfWHCFccgnVZ7', '2026-12-01 15:42:26'),
('nav_cta_link', '#contact', '2026-12-01 15:42:26'),
('nav_cta_text', 'Book Consultation', '2026-12-01 15:42:26'),
('nav_items', 'Home | #home\r\nProperties | #properties\r\nView all properties | properties.html\r\nConstruction | #construction\r\nEstimator | #estimator\r\nAbout | #about\r\nContact | #contact', '2026-12-01 15:42:46'),
('office_address', 'Steel and Ladder, near Sunny CNG, Wadhu Wah Road, Qasimabad, Hyderabad', '2026-12-01 15:42:26'),
('office_timings', 'Monday – Saturday: 10:00 AM – 9:00 PM (Sunday Closed)', '2026-12-01 15:42:26'),
('phone_display', '0319-9304887', '2026-12-01 15:42:26'),
('phone_href', '+923199304887', '2026-12-01 15:42:26'),
('show_about', '1', '2026-12-01 17:11:21'),
('show_catalog_filters', '1', '2026-12-01 17:11:21'),
('show_construction', '1', '2026-12-01 17:11:21'),
('show_contact', '1', '2026-12-01 17:11:21'),
('show_contact_form', '1', '2026-12-01 17:11:21'),
('show_contact_steps', '1', '2026-12-01 17:11:21'),
('show_estimator', '1', '2026-12-01 17:11:21'),
('show_feedback_form', '1', '2026-12-01 17:11:21'),
('show_footer', '1', '2026-12-01 17:11:21'),
('show_footer_bottom', '1', '2026-12-01 17:11:21'),
('show_footer_map', '1', '2026-12-01 17:11:21'),
('show_footer_whatsapp', '1', '2026-12-01 17:11:21'),
('show_header', '1', '2026-12-01 17:11:39'),
('show_hero', '1', '2026-12-01 17:11:21'),
('show_metrics', '1', '2026-12-01 17:11:21'),
('show_nav_cta', '1', '2026-12-01 17:11:20'),
('show_navbar_links', '1', '2026-12-01 17:11:52'),
('show_properties', '1', '2026-12-01 17:11:21'),
('show_property_filters', '1', '2026-12-01 17:11:21'),
('show_quick_search', '1', '2026-12-01 17:11:21'),
('show_testimonials', '1', '2026-12-01 17:11:21'),
('show_whatsapp', '1', '2026-12-01 17:11:21'),
('show_why', '1', '2026-12-01 17:11:21'),
('whatsapp_number', '923199304887', '2026-12-01 15:42:26');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_admin_users_username` (`username`);

--
-- Indexes for table `construction_feedback`
--
ALTER TABLE `construction_feedback`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_construction_feedback_status` (`status`),
  ADD KEY `idx_construction_feedback_created_at` (`created_at`);

--
-- Indexes for table `construction_projects`
--
ALTER TABLE `construction_projects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_construction_projects_status` (`status`);

--
-- Indexes for table `construction_quotes`
--
ALTER TABLE `construction_quotes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_cquote_status` (`status`),
  ADD KEY `idx_cquote_created_at` (`created_at`);

--
-- Indexes for table `construction_rates`
--
ALTER TABLE `construction_rates`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_cr_plot_type` (`plot_size`,`construction_type`);

--
-- Indexes for table `contact_queries`
--
ALTER TABLE `contact_queries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_contact_queries_status` (`status`),
  ADD KEY `idx_contact_queries_created_at` (`created_at`);

--
-- Indexes for table `inquiries`
--
ALTER TABLE `inquiries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_inquiries_status` (`status`),
  ADD KEY `idx_inquiries_created_at` (`created_at`);

--
-- Indexes for table `properties`
--
ALTER TABLE `properties`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_properties_status` (`status`),
  ADD KEY `idx_properties_intent` (`intent`);

--
-- Indexes for table `property_images`
--
ALTER TABLE `property_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_property_images_property_id` (`property_id`);

--
-- Indexes for table `site_settings`
--
ALTER TABLE `site_settings`
  ADD PRIMARY KEY (`setting_key`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin_users`
--
ALTER TABLE `admin_users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `construction_feedback`
--
ALTER TABLE `construction_feedback`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `construction_projects`
--
ALTER TABLE `construction_projects`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `construction_quotes`
--
ALTER TABLE `construction_quotes`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `construction_rates`
--
ALTER TABLE `construction_rates`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `contact_queries`
--
ALTER TABLE `contact_queries`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `inquiries`
--
ALTER TABLE `inquiries`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `properties`
--
ALTER TABLE `properties`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `property_images`
--
ALTER TABLE `property_images`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `property_images`
--
ALTER TABLE `property_images`
  ADD CONSTRAINT `fk_property_images_property` FOREIGN KEY (`property_id`) REFERENCES `properties` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
