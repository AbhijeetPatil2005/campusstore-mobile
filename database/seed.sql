-- CampusStore seed data (Assignment 7). Run after schema.sql.
-- Safe to run again: rows that already exist are skipped.
-- Images from placehold.co are temporary placeholders.

insert into public.category (name, image)
values
  ('Stationery', 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=500&h=500&fit=crop'),
  ('Snacks', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&h=500&fit=crop'),
  ('Study Gear', 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&h=500&fit=crop'),
  ('Bottles & Mugs', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&h=500&fit=crop'),
  ('Campus Merch', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop')
on conflict (name) do nothing;

-- Category ids are looked up by name because generated ids can differ between projects.
insert into public.products (category_id, name, quantity, price, image)
select c.id, v.name, v.quantity, v.price, v.image
from (
  values
    ('Stationery', 'Ruled Notebook', '200 pages', 50, 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=500&h=500&fit=crop'),
    ('Stationery', 'Black Gel Pen', '1 pc', 30, 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&h=500&fit=crop'),
    ('Stationery', 'Colour Pencils', '12 pcs', 80, 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500&h=500&fit=crop'),
    ('Stationery', 'Yellow Highlighter', '1 pc', 25, 'https://placehold.co/500x500/png?text=Yellow+Highlighter'),
    ('Stationery', 'Spiral Sketchbook', '60 sheets', 120, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&h=500&fit=crop'),
    ('Snacks', 'Baked Chips', '40 g', 20, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&h=500&fit=crop'),
    ('Snacks', 'Choco Chip Cookies', '150 g', 55, 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&h=500&fit=crop'),
    ('Snacks', 'Dark Chocolate', '80 g', 90, 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=500&h=500&fit=crop'),
    ('Snacks', 'Bananas', '6 pcs', 45, 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=500&h=500&fit=crop'),
    ('Study Gear', 'Desk Lamp', '1 pc', 649, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop'),
    ('Study Gear', 'Basic Calculator', '1 pc', 295, 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=500&h=500&fit=crop'),
    ('Study Gear', 'Wireless Headphones', '1 pc', 999, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'),
    ('Bottles & Mugs', 'Insulated Bottle', '500 ml', 349, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop'),
    ('Bottles & Mugs', 'Coffee Mug', '330 ml', 199, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop'),
    ('Room Essentials', 'Wall Clock', '1 pc', 249, 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500&h=500&fit=crop'),
    ('Room Essentials', 'Laundry Basket', '45 L', 299, 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=500&h=500&fit=crop'),
    ('Room Essentials', 'Wooden Stool', '1 pc', 549, 'https://images.unsplash.com/photo-1503602642458-232111445657?w=500&h=500&fit=crop'),
    ('Room Essentials', 'Extension Board', '4 sockets', 279, 'https://placehold.co/500x500/png?text=Extension+Board')
) as v (category_name, name, quantity, price, image)
join public.category as c on c.name = v.category_name
on conflict (category_id, name) do nothing;

select
  (select count(*) from public.category) as categories, -- expected 6
  (select count(*) from public.products) as products; -- expected 18
