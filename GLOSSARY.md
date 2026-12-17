# pokedex

A searchable encyclopedia of the 151 Generation 1 Pokemon.

## Pokemon

**Pokemon**:
One of the 151 Generation 1 species, identified by its Pokedex number. Written without the accent, singular and plural alike.
_Avoid_: Pokémon, Pokemons, monster

**Pokedex number**:
A Pokemon's number from 1 to 151, shown padded to three digits with a leading `#` (`#025`). It is the `id` in code and in the URL.
_Avoid_: index, dex ID

**Type**:
One of the elemental categories a Pokemon belongs to, such as Grass or Poison. A Pokemon has one or two.
_Avoid_: element, kind

**Category**:
The species label a Pokemon carries, such as "Seed Pokemon".
_Avoid_: species, class

**Base stats**:
The six numbers that describe a Pokemon's strength: HP, Attack, Defense, Special Attack, Special Defense and Speed.
_Avoid_: stats block, attributes

**Sprite**:
The small image of a Pokemon shown on its card and in the detail panel.
_Avoid_: image, artwork, thumbnail

**Summary**:
The few fields the list needs about a Pokemon: Pokedex number, name, types and sprite.
_Avoid_: preview, list item

**Detail**:
Everything the detail panel shows about a Pokemon: its summary plus height, weight, category, description, gender rate and base stats.
_Avoid_: full record, profile

## Browsing

**List**:
All 151 Pokemon in Pokedex-number order, loaded in a single request.
_Avoid_: grid, index

**Card**:
One Pokemon's entry in the list.
_Avoid_: row, tile, item

**Search**:
Narrowing the list to the Pokemon whose name contains what the visitor typed, case ignored. It matches names only.
_Avoid_: query

**Selected Pokemon**:
The Pokemon whose detail is showing. It lives in the URL as `?id=<Pokedex number>`, so a link opens straight to it.
_Avoid_: active Pokemon, current Pokemon

**Detail panel**:
Where the selected Pokemon's detail is shown: beside the list on desktop, and as a full-screen overlay on mobile.
_Avoid_: modal, drawer, sidebar

**Overlay**:
The detail panel on mobile: it covers the list, traps focus, and closes with Back or Escape, returning focus to the card that opened it.
_Avoid_: modal, popup
