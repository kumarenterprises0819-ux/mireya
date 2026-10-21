-- Run once in Supabase SQL Editor if the database was already created before "swim" was added
alter table products drop constraint if exists products_category_check;
alter table products add constraint products_category_check
  check (category in ('bras','bralettes','sets','bottoms','sleepwear','swim'));
