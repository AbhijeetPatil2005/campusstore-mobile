-- Catalogue queries (Assignment 7). Run after seed.sql.

-- 1. All categories and all products
select id, name, image from public.category order by id;
select id, category_id, name, quantity, price from public.products order by id;

-- 2. Products in one category, looked up by name
select id, name, quantity, price
from public.products
where category_id = (select id from public.category where name = 'Stationery')
order by name;

-- 3. Case-insensitive search on part of a name
select id, name, price
from public.products
where name ilike '%bottle%';

-- 4a. Products under Rs 100
select name, price from public.products where price < 100 order by price, name;

-- 4b. All products, cheapest first
select name, price from public.products order by price asc, name;

-- 5. Products with their category names
select p.name as product, c.name as category, p.price
from public.products as p
join public.category as c on c.id = p.category_id
order by c.name, p.name;

-- 6. Product count per category. The left join keeps categories with no products.
select c.name as category, count(p.id) as product_count
from public.category as c
left join public.products as p on p.category_id = c.id
group by c.id, c.name
order by c.id;

-- 7. Change one product's image, then check the row
update public.products
set image = 'https://placehold.co/500x500/FFF3B0/14213D/png?text=Yellow+Highlighter'
where name = 'Yellow Highlighter'
  and category_id = (select id from public.category where name = 'Stationery')
returning id, name, image;

select id, name, image from public.products where name = 'Yellow Highlighter';
