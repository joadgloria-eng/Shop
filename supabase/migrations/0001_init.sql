-- ============================================================
-- Schéma initial : boutique de baskets
-- ============================================================

create extension if not exists "uuid-ossp";

-- ---------- Catalogue ----------
create table categories (
  id uuid primary key default uuid_generate_v4(),
  nom text not null,
  slug text unique not null,
  image_url text,
  cree_le timestamptz not null default now()
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  nom text not null,
  slug text unique not null,
  description text,
  categorie_id uuid references categories(id) on delete set null,
  prix integer not null check (prix >= 0),
  ancien_prix integer check (ancien_prix >= 0),
  note_moyenne numeric(2,1) default 0,
  nombre_avis integer default 0,
  badge text check (badge in ('nouveau', 'best_seller', null)),
  actif boolean not null default true,
  cree_le timestamptz not null default now()
);

create table product_images (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  url text not null,
  ordre integer not null default 0
);

create table product_variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  couleur text not null,
  pointure numeric(3,1) not null,
  stock integer not null default 0 check (stock >= 0),
  sku text unique not null
);

-- ---------- Comptes ----------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  prenom text,
  nom text,
  telephone text,
  cree_le timestamptz not null default now()
);

create table addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  ville text not null,
  adresse text not null,
  informations_complementaires text,
  est_par_defaut boolean not null default false
);

-- ---------- Panier / favoris ----------
create table cart_items (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  session_id text,
  product_variant_id uuid not null references product_variants(id) on delete cascade,
  quantite integer not null default 1 check (quantite > 0),
  cree_le timestamptz not null default now(),
  constraint owner_present check (user_id is not null or session_id is not null)
);

create table wishlists (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  unique (user_id, product_id)
);

-- ---------- Commandes ----------
create table orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id),
  statut text not null default 'confirmee'
    check (statut in ('confirmee', 'paiement_recu', 'preparee', 'en_livraison', 'livree')),
  sous_total integer not null,
  livraison integer not null default 0,
  reduction integer not null default 0,
  total integer not null,
  adresse_id uuid references addresses(id),
  mode_livraison text not null check (mode_livraison in ('standard', 'express', 'relay_point')),
  cree_le timestamptz not null default now()
);

create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders(id) on delete cascade,
  product_variant_id uuid not null references product_variants(id),
  quantite integer not null check (quantite > 0),
  prix_unitaire integer not null
);

create table order_status_history (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders(id) on delete cascade,
  statut text not null,
  horodatage timestamptz not null default now()
);

create table payments (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders(id) on delete cascade,
  methode text not null check (methode in ('carte_bancaire', 'mobile_money', 'autre')),
  statut text not null default 'en_attente' check (statut in ('en_attente', 'reussi', 'echoue')),
  reference_externe text,
  cree_le timestamptz not null default now()
);

create table reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  note integer not null check (note between 1 and 5),
  commentaire text,
  cree_le timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table profiles enable row level security;
alter table addresses enable row level security;
alter table cart_items enable row level security;
alter table wishlists enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_status_history enable row level security;
alter table payments enable row level security;
alter table reviews enable row level security;

-- Catalogue : lecture publique, écriture réservée au rôle service
alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table product_variants enable row level security;

create policy "Catalogue lisible par tous" on categories for select using (true);
create policy "Catalogue lisible par tous" on products for select using (true);
create policy "Catalogue lisible par tous" on product_images for select using (true);
create policy "Catalogue lisible par tous" on product_variants for select using (true);

-- Profils
create policy "Un utilisateur gère son profil" on profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- Adresses
create policy "Un utilisateur gère ses adresses" on addresses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Panier (utilisateur connecté ou session anonyme via colonne session_id gérée côté client)
create policy "Un utilisateur gère son panier" on cart_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Favoris
create policy "Un utilisateur gère ses favoris" on wishlists
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Commandes
create policy "Un utilisateur voit ses commandes" on orders
  for select using (auth.uid() = user_id);
create policy "Un utilisateur crée ses commandes" on orders
  for insert with check (auth.uid() = user_id);

create policy "Un utilisateur voit ses articles de commande" on order_items
  for select using (
    exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid())
  );

create policy "Un utilisateur voit l'historique de ses commandes" on order_status_history
  for select using (
    exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid())
  );

create policy "Un utilisateur voit ses paiements" on payments
  for select using (
    exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid())
  );

-- Avis : lecture publique, écriture réservée à l'auteur
create policy "Avis lisibles par tous" on reviews for select using (true);
create policy "Un utilisateur écrit ses avis" on reviews
  for insert with check (auth.uid() = user_id);
create policy "Un utilisateur modifie ses avis" on reviews
  for update using (auth.uid() = user_id);
