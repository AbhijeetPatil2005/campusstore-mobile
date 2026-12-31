-- Checks that the schema rejects bad data. Everything is rolled back at the end.
begin;

insert into public.category (name, image)
values ('Constraint test', 'https://example.com/test.png');

do $$
declare
  test_category bigint;
  new_product bigint;
begin
  select id into test_category from public.category where name = 'Constraint test';

  insert into public.products (category_id, name, quantity, price, image)
  values (test_category, 'Valid item', '1 pc', 10, 'https://example.com/test.png')
  returning id into new_product;
  if new_product is null then raise exception 'FAIL: no generated product id'; end if;
  raise notice 'PASS: product received a generated id';

  begin
    insert into public.products (category_id, name, quantity, price, image)
    values (test_category, 'Negative price', '1 pc', -1, 'https://example.com/test.png');
    raise exception 'FAIL: negative price accepted';
  exception when check_violation then
    raise notice 'PASS: negative price rejected';
  end;

  begin
    insert into public.products (category_id, name, quantity, price, image)
    values (-999, 'Orphan', '1 pc', 10, 'https://example.com/test.png');
    raise exception 'FAIL: unknown category accepted';
  exception when foreign_key_violation then
    raise notice 'PASS: unknown category rejected';
  end;

  begin
    insert into public.products (category_id, name, quantity, price, image)
    values (test_category, null, '1 pc', 10, 'https://example.com/test.png');
    raise exception 'FAIL: null name accepted';
  exception when not_null_violation then
    raise notice 'PASS: null product name rejected';
  end;

  begin
    insert into public.category (name, image)
    values ('Constraint test', 'https://example.com/test.png');
    raise exception 'FAIL: duplicate category accepted';
  exception when unique_violation then
    raise notice 'PASS: duplicate category name rejected';
  end;

  begin
    delete from public.category where id = test_category;
    raise exception 'FAIL: category with products was deleted';
  exception when foreign_key_violation then
    raise notice 'PASS: deleting a category with products rejected';
  end;
end $$;

rollback;

select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass)
order by relname;
