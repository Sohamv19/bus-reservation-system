-- Clear existing data to prevent duplicates on restart
-- The order is important to avoid foreign key errors
DELETE FROM bookings;
DELETE FROM payments;
DELETE FROM bus_schedules;
DELETE FROM buses;
DELETE FROM bus_routes;
DELETE FROM users;
DELETE FROM roles;

-- Reset auto-increment counters for clean IDs
ALTER TABLE bus_routes AUTO_INCREMENT = 1;
ALTER TABLE buses AUTO_INCREMENT = 1;
ALTER TABLE bus_schedules AUTO_INCREMENT = 1;

-- =================================================================
--  MAHARASHTRA BUS ROUTES
-- =================================================================
INSERT INTO bus_routes (from_city, to_city, distance, estimated_duration) VALUES
('Mumbai', 'Pune', '150 km', '3 hours'),
('Pune', 'Mumbai', '150 km', '3 hours'),
('Mumbai', 'Nashik', '165 km', '3.5 hours'),
('Nashik', 'Mumbai', '165 km', '3.5 hours'),
('Pune', 'Nashik', '210 km', '4 hours'),
('Nashik', 'Pune', '210 km', '4 hours'),
('Pune', 'Nagpur', '710 km', '12 hours');

-- =================================================================
--  BUS FLEET (This only contains bus information)
-- =================================================================
INSERT INTO buses (bus_number, bus_name, total_seats, price_per_seat, bus_type, is_active) VALUES
('MH-01-AB-1111', 'Shivneri Volvo', 45, 550.00, 'AC Seater', true),
('MH-12-CD-2222', 'Royal Cruiser', 30, 1200.00, 'AC Sleeper', true),
('MH-14-EF-3333', 'MSRTC Express', 50, 350.00, 'Non-AC Seater', true);

-- =================================================================
--  BUS SCHEDULES (This links buses to routes at specific times)
-- =================================================================
INSERT INTO bus_schedules (bus_id, route_id, departure_time, arrival_time, is_active) VALUES
(1, 1, '07:00:00', '10:00:00', true), -- Bus 1 on Route 1 (Mumbai -> Pune)
(3, 1, '08:30:00', '12:00:00', true), -- Bus 3 on Route 1 (Mumbai -> Pune)
(1, 2, '09:00:00', '12:00:00', true), -- Bus 1 on Route 2 (Pune -> Mumbai)
(2, 7, '20:00:00', '08:00:00', true); -- Bus 2 on Route 7 (Pune -> Nagpur)