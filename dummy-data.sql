-- Steel & Ladder Real Estate & Construction
-- Sample / Dummy Data for phpMyAdmin (MySQL / MariaDB)
-- Run database.sql first, then run this file in phpMyAdmin.
-- Dummy Admin Login: username = admin | password = Admin@12345 (change before going live)

USE `steel_ladder_db`;

-- 0. Dummy Admin User (email: qnouman193@gmail.com | username: admin | password: Admin@12345)
INSERT IGNORE INTO `admin_users` (`username`, `full_name`, `email`, `password`) VALUES
('admin', 'Steel & Ladder Admin', 'qnouman193@gmail.com', '$2y$10$AEIcuIn.rmE.Uzp/8Qeo0u2Qdl8oCQEDfAL/eOUt.HNdWcZlaLcZK');

-- 1. Sample Customer Inquiries
INSERT INTO `inquiries` (`name`, `phone`, `email`, `interest`, `message`, `status`) VALUES
('Ahmed Khan', '0300-3012456', 'ahmed.khan@gmail.com', 'Buying a property', 'Looking for a 240 sq. yds house in Qasimabad near Wadhu Wah Road.', 'New'),
('Sara Memon', '0333-2849102', 'sara.memon@yahoo.com', 'Construction / renovation', 'Planning turnkey construction for a 200 sq. yds plot in Latifabad Unit 7.', 'Contacted'),
('Bilal Talpur', '0312-3908844', 'bilal.talpur@gmail.com', 'Investment consultation', 'Interested in commercial shops or residential plots along Auto Bhan Road.', 'New'),
('Fatima Shaikh', '0321-3119077', NULL, 'Renting a property', 'Need a 3-bedroom portion or upper floor in Naseem Nagar for family.', 'Completed'),
('Kamran Qureshi', '0345-8221904', 'kamran.q@gmail.com', 'Buying a property', 'Want to schedule a site visit for The Courtyard Residence this weekend.', 'Contacted');

-- 2. Sample Construction Feedback
INSERT INTO `construction_feedback` (`name`, `phone`, `category`, `message`, `status`) VALUES
('Tariq Jamali', '0301-8392011', 'House Construction', 'Need a BOQ and per sq. ft. rate for a 240 sq. yds Ground + 1 grey structure in Qasimabad.', 'New'),
('Nadia Soomro', '0334-2201945', 'Villa Construction', 'Very impressed with your Wadhu Wah Road villa finishing. Would like to discuss interior options.', 'Contacted'),
('Usman Bhutto', '0315-9940213', 'Commercial Shops', 'Looking for contractor rates for 2 double-height retail shops on Main Boulevard.', 'New'),
('Hina Panhwar', '0300-9314420', 'Client Feedback / Review', 'Smooth milestone updates and transparent material billing throughout our home build.', 'Completed');

-- 3. Sample Properties
INSERT INTO `properties` (`title`, `intent`, `category`, `property_type`, `price`, `location`, `area`, `bedrooms`, `bathrooms`, `description`, `status`) VALUES
('The Courtyard Residence', 'buy', 'ready', 'residential', 'PKR 2.85 Crore', 'Qasimabad, Hyderabad', '240 sq. yds', '4 beds', '5 baths', 'Brand new modern double-story residence with designer kitchen, spacious lounge, and covered car porch.', 'Available'),
('120 Sq. Yds Residential Plot', 'buy', 'plot', 'plot', 'PKR 48 Lac', 'Naseem Nagar, Qasimabad, Hyderabad', '120 sq. yds', 'Residential Plot', '40ft Road', 'Clear-title residential plot on a 40ft wide street, ideal for immediate family home construction.', 'Available'),
('Vista Business Suites', 'buy', 'commercial', 'commercial', 'PKR 3.40 Crore', 'Auto Bhan Road, Hyderabad', '1,400 sq. ft.', 'Office suite', '2 washrooms', 'Prime commercial office suite with elevator access, dedicated parking, and main road frontage.', 'Available'),
('Olive Grove Family Home', 'buy', 'ready', 'residential', 'PKR 1.35 Crore', 'Latifabad, Hyderabad', '160 sq. yds', '3 beds', '4 baths', 'Well-planned family residence in a quiet block close to schools, parks, and markets.', 'Sold'),
('Wadhu Wah Corner Portion', 'rent', 'ready', 'residential', 'PKR 85,000 / month', 'Wadhu Wah Road, Qasimabad, Hyderabad', '200 sq. yds', '3 beds', '3 baths', 'Bright, airy ground-floor corner portion with separate utility meters and dedicated parking.', 'Rented');

-- 4. Sample Construction Projects (with multi-angle photos)
INSERT INTO `construction_projects` (`title`, `category`, `location`, `description`, `image_url`, `status`) VALUES
('240 Sq. Yds Turnkey Modern Villa', 'Villa', 'Qasimabad, Hyderabad', 'Constructed from foundation to turnkey luxury finishing by the Steel & Ladder engineering team near Wadhu Wah Road.', CONCAT_WS('\n',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=82'
), 'Completed'),
('Al-Mizan Residential Apartments', 'Flat', 'Wadhu Wah Road, Hyderabad', 'Earthquake-resistant RCC residential flats featuring modern elevation, spacious lounges, and dedicated parking.', CONCAT_WS('\n',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1000&q=82'
), 'In Progress'),
('120 & 200 Sq. Yds Family Houses', 'House', 'Latifabad, Hyderabad', 'Thoughtfully planned family residences built with A-grade steel, durable masonry, and clean contemporary interiors.', CONCAT_WS('\n',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=82'
), 'In Progress'),
('Main Boulevard Commercial Shops', 'Shops', 'Auto Bhan Road, Hyderabad', 'Double-height retail shops designed for high commercial visibility, durable flooring, and effortless customer access.', CONCAT_WS('\n',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=82'
), 'Completed');

-- 5. Sample Property Images (linked safely by property title)
INSERT INTO `property_images` (`property_id`, `image_path`)
SELECT `id`, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82'
FROM `properties` WHERE `title` = 'The Courtyard Residence' LIMIT 1;

INSERT INTO `property_images` (`property_id`, `image_path`)
SELECT `id`, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=82'
FROM `properties` WHERE `title` = 'The Courtyard Residence' LIMIT 1;

INSERT INTO `property_images` (`property_id`, `image_path`)
SELECT `id`, 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82'
FROM `properties` WHERE `title` = '120 Sq. Yds Residential Plot' LIMIT 1;

INSERT INTO `property_images` (`property_id`, `image_path`)
SELECT `id`, 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82'
FROM `properties` WHERE `title` = 'Vista Business Suites' LIMIT 1;

INSERT INTO `property_images` (`property_id`, `image_path`)
SELECT `id`, 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=82'
FROM `properties` WHERE `title` = 'Olive Grove Family Home' LIMIT 1;

INSERT INTO `property_images` (`property_id`, `image_path`)
SELECT `id`, 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=82'
FROM `properties` WHERE `title` = 'Wadhu Wah Corner Portion' LIMIT 1;

-- 6. Sample Contact Queries (from main Contact Form)
INSERT INTO `contact_queries` (`name`, `phone`, `email`, `interest`, `message`, `status`) VALUES
('Zainab Abbasi', '0302-4118920', 'zainab.abbasi@gmail.com', 'Buying a property', 'Looking for a 240 sq. yds house in Qasimabad near Wadhu Wah Road.', 'New'),
('Salman Lashari', '0331-3890124', 'salman.lashari@gmail.com', 'Construction / renovation', 'Want a turnkey construction quote for a 200 sq. yds plot in Latifabad.', 'Contacted'),
('Imran Junejo', '0314-9201188', 'imran.junejo@gmail.com', 'Investment consultation', 'Interested in commercial plots or retail shops along Auto Bhan Road.', 'New');

-- 7. Sample Construction Rates (Plot Size, Ground, Per Ground Price, Construction Type)
INSERT INTO `construction_rates` (`plot_size`, `construction_type`, `ground_label`, `grounds_count`, `per_ground_price`, `total_price`, `covered_area`, `notes`) VALUES
('120 sq. yds', 'Grey Structure', 'Ground Only', 1, 2300000, 2300000, '1,020 sq. ft.', 'A-grade steel and solid block masonry.'),
('120 sq. yds', 'Grey Structure', 'Ground + 1', 2, 2200000, 4400000, '2,040 sq. ft.', 'Double-story grey structure package.'),
('120 sq. yds', 'Fully Furnished', 'Ground Only', 1, 4850000, 4850000, '1,020 sq. ft.', 'Turnkey finishing with tiles, woodwork, and fixtures.'),
('120 sq. yds', 'Fully Furnished', 'Ground + 1', 2, 4650000, 9300000, '2,040 sq. ft.', 'Complete turnkey double-story residence.'),
('240 sq. yds', 'Grey Structure', 'Ground Only', 1, 4600000, 4600000, '2,040 sq. ft.', 'RCC frame with branded steel.'),
('240 sq. yds', 'Grey Structure', 'Ground + 1', 2, 4400000, 8800000, '4,080 sq. ft.', 'Ground + 1 grey structure.'),
('240 sq. yds', 'Grey Structure', 'Ground + 2', 3, 4250000, 12750000, '6,120 sq. ft.', 'Three-level residential grey structure.'),
('240 sq. yds', 'Fully Furnished', 'Ground Only', 1, 9650000, 9650000, '2,040 sq. ft.', 'Complete luxury single-story turnkey villa.'),
('240 sq. yds', 'Fully Furnished', 'Ground + 1', 2, 9200000, 18400000, '4,080 sq. ft.', 'Complete luxury Ground + 1 turnkey villa.');
