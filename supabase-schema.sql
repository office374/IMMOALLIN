create extension if not exists pgcrypto;

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text,
  email text unique not null,
  phone text,
  preferred_language text check (preferred_language in ('ru', 'en', 'de')),
  preferred_contact_channel text check (preferred_contact_channel in ('email', 'phone', 'whatsapp')),
  client_type text check (client_type in ('buyer', 'renter', 'investor', 'owner')),
  status text not null default 'new' check (status in ('new', 'confirmed', 'contacted', 'active', 'inactive', 'closed')),
  lead_source text check (lead_source in ('instagram', 'google', 'referral', 'website', 'linkedin', 'other')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.client_preferences (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  purpose text check (purpose in ('buy', 'rent', 'invest', 'sell')),
  budget_min numeric,
  budget_max numeric,
  districts text[],
  property_type text check (property_type in ('apartment', 'house', 'commercial', 'land', 'investment')),
  rooms_min numeric,
  area_min numeric,
  move_in_or_buying_timeline text,
  mortgage_needed boolean,
  citizenship_status text check (citizenship_status in ('eu_eea', 'third_country', 'austrian', 'unknown')),
  investment_goal text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.consents (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  consent_type text not null check (consent_type in ('inquiry_processing', 'newsletter', 'whatsapp', 'sms')),
  status text not null default 'active' check (status in ('active', 'withdrawn')),
  consent_text_version text not null,
  consent_language text check (consent_language in ('ru', 'en', 'de')),
  ip_address text,
  user_agent text,
  confirmed_at timestamptz,
  withdrawn_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title_ru text,
  title_en text,
  title_de text,
  description_ru text,
  description_en text,
  description_de text,
  deal_type text check (deal_type in ('buy', 'rent')),
  property_type text check (property_type in ('apartment', 'house', 'commercial', 'investment', 'land')),
  status text not null default 'draft' check (status in ('draft', 'private_access', 'public', 'reserved', 'sold', 'rented')),
  district text,
  city text default 'Vienna',
  country text default 'Austria',
  address_public text,
  address_private text,
  price numeric,
  monthly_costs numeric,
  rooms numeric,
  area numeric,
  floor text,
  available_from date,
  is_private_offer boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.property_media (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  media_type text not null check (media_type in ('image', 'video', 'floorplan', 'document')),
  url text not null,
  alt_text_ru text,
  alt_text_en text,
  alt_text_de text,
  sort_order integer not null default 0,
  is_private boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.property_financials (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  estimated_rent numeric,
  estimated_gross_yield numeric,
  operating_costs numeric,
  renovation_estimate numeric,
  liquidity_score integer check (liquidity_score between 1 and 10),
  risk_level text check (risk_level in ('low', 'medium', 'high')),
  investment_note_ru text,
  investment_note_en text,
  investment_note_de text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  role text not null default 'viewer' check (role in ('owner', 'admin', 'agent', 'viewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  property_id uuid references public.properties(id) on delete set null,
  inquiry_type text not null check (inquiry_type in ('details', 'viewing', 'callback', 'consultation', 'owner_valuation')),
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'viewing_scheduled', 'closed')),
  assigned_to uuid references public.admins(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.property_matches (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  property_id uuid not null references public.properties(id) on delete cascade,
  match_score numeric not null default 0,
  match_reason text,
  sent_to_client boolean not null default false,
  sent_at timestamptz,
  clicked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (client_id, property_id)
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  language text check (language in ('ru', 'en', 'de')),
  segment_name text,
  email_subject text,
  email_body text,
  campaign_type text check (campaign_type in ('welcome', 'property_alert', 'reactivation', 'newsletter', 'investor_alert', 'owner_followup')),
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'sent')),
  scheduled_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.campaign_recipients (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  email_status text not null default 'pending' check (email_status in ('pending', 'sent', 'opened', 'clicked', 'bounced', 'unsubscribed')),
  sent_at timestamptz,
  opened_at timestamptz,
  clicked_at timestamptz,
  unique (campaign_id, client_id)
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.admins(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  old_value jsonb,
  new_value jsonb,
  created_at timestamptz not null default now()
);

create index if not exists clients_language_status_idx on public.clients (preferred_language, status);
create index if not exists client_preferences_budget_idx on public.client_preferences (budget_min, budget_max);
create index if not exists properties_status_deal_idx on public.properties (status, deal_type);
create index if not exists properties_city_district_idx on public.properties (city, district);
create index if not exists property_matches_client_idx on public.property_matches (client_id, sent_to_client);
create index if not exists inquiries_status_idx on public.inquiries (status, created_at);
create index if not exists campaign_recipients_status_idx on public.campaign_recipients (email_status);

alter table public.clients enable row level security;
alter table public.client_preferences enable row level security;
alter table public.consents enable row level security;
alter table public.properties enable row level security;
alter table public.property_media enable row level security;
alter table public.property_financials enable row level security;
alter table public.inquiries enable row level security;
alter table public.property_matches enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_recipients enable row level security;
alter table public.admins enable row level security;
alter table public.audit_logs enable row level security;
