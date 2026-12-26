alter table public.businesses
  add constraint businesses_address_length check (address is null or char_length(address) <= 200),
  add constraint businesses_city_length check (city is null or char_length(city) <= 80),
  add constraint businesses_phone_format check (phone is null or phone ~ '^\+?[0-9 ()-]{7,20}$');