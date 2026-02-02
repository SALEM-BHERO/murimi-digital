-- Enable PostGIS for location features
CREATE EXTENSION IF NOT EXISTS postgis;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Disease detection history
CREATE TABLE IF NOT EXISTS detections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    disease_name VARCHAR(100),
    confidence DECIMAL(5, 2),
    crop_type VARCHAR(50),
    location GEOGRAPHY(POINT, 4326),
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Agrochemical shops
CREATE TABLE IF NOT EXISTS shops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    location GEOGRAPHY(POINT, 4326) NOT NULL,
    address TEXT,
    phone_number VARCHAR(15),
    rating DECIMAL(2, 1) DEFAULT 0,
    available_products TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create spatial index for fast location queries
CREATE INDEX IF NOT EXISTS idx_shops_location ON shops USING GIST(location);

-- Farming knowledge articles
CREATE TABLE IF NOT EXISTS articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(50), -- planting, pest-control, harvesting, etc.
    crop_types TEXT[], -- maize, sorghum, wheat
    image_url TEXT,
    views INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Disease information database
CREATE TABLE IF NOT EXISTS diseases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    scientific_name VARCHAR(150),
    crops_affected TEXT[],
    symptoms TEXT,
    treatment TEXT,
    prevention TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- RPC Function for finding nearby shops
CREATE OR REPLACE FUNCTION get_nearby_shops(
  user_lat FLOAT,
  user_lng FLOAT,
  radius_km FLOAT
)
RETURNS TABLE (
  id UUID,
  name TEXT,
  address TEXT,
  phone_number TEXT,
  rating DECIMAL,
  available_products TEXT[],
  latitude FLOAT,
  longitude FLOAT,
  distance_km FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    s.id,
    s.name,
    s.address,
    s.phone_number,
    s.rating,
    s.available_products,
    ST_Y(s.location::geometry) as latitude,
    ST_X(s.location::geometry) as longitude,
    ST_Distance(s.location, ST_SetSRID(ST_MakePoint(user_lng, user_lat), 4326)::geography) / 1000 as distance_km
  FROM shops s
  WHERE ST_DWithin(
    s.location,
    ST_SetSRID(ST_MakePoint(user_lng, user_lat), 4326)::geography,
    radius_km * 1000
  )
  ORDER BY distance_km;
END;
$$;
