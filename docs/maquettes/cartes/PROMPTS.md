# Les prompts Nano Banana des illustrations des cartes : grand large, abysses, et le crabe du lagon

Rédigé le 3 décembre 2026, à la demande du parent (fiches 27 et suivantes de `docs/LOTS.md`). Fabriqué par `docs/maquettes/cartes/prompts.py`. **Un prompt = une image. Chaque prompt est complet : le copier tel quel.** Le modèle est celui des cartes du lagon et du récif de corail (`docs/JOURNAL-CONCEPTION.md`, « Prompts de référence Nano Banana »), adapté à chaque zone (le large : l'eau bleue sans fond visible ; les abysses : le noir, éclairé par la créature).

## Méthode

1. **Joindre deux images** à chaque prompt, dans cet ordre :
   - **la première, pour le style** : une carte déjà validée, toujours la même pour une zone. Grand large : `app/assets/cards/tortue-verte.webp`. Abysses : `app/assets/cards/poulpe.webp`. Le crabe : `app/assets/cards/tortue-verte.webp` ;
   - **la seconde, pour les couleurs** : la créature telle qu'elle nage dans le récif, `app/assets/recif/creature-<id>.webp` (le nom est donné sous chaque prompt). C'est ce qui évite un second « crabe vert » : la carte et le récif montrent le même animal. Deux exceptions, sans seconde image (voir « Deux images du récif à revoir »).
2. Copier le prompt tel quel.
3. **Vérifier** : format portrait 3:4 ; aucune lettre, aucun chiffre, aucune signature ; l'anatomie (nombre de pattes, de nageoires, place des yeux : à regarder en grand) ; le quart du bas calme ; la créature entière ou presque, bien lisible ; pour les abysses, pas trop sombre (la carte sera vue en petit dans l'album).
4. **Déposer** l'image dans `app/assets/cards/`, sous le nom indiqué (`<id>.webp`, ou `.png`), en 900 × 1200 environ. La session qui l'intègre écrit `"illustration": "assets/cards/<id>.webp"` dans `app/content/cartes.json` et lance `node tools/precache.mjs` (mode d'emploi : `app/assets/cards/LISEZMOI.txt`).

**Rappel** : une zone ne s'ouvre que si **toutes** ses cartes ont leur illustration **et** leur anecdote (`docs/SPEC.md`, section 10). Les 30 anecdotes sont à écrire aussi (grand large avant début février 2027, abysses avant fin avril 2027).

## Deux images du récif à revoir (question au parent)

- **Le poisson-lanterne** : dans le récif (`creature-poisson-lanterne.webp`), il est dessiné comme une **baudroie** (un leurre lumineux au bout d'une tige, une grande bouche à crocs) : c'est presque le même animal que la baudroie abyssale, à côté. Un vrai poisson-lanterne est un petit poisson fin, aux grands yeux, aux rangées de points lumineux bleus sous le ventre, sans leurre. Le prompt ci-dessous dessine **le vrai** ; la carte et le récif ne montreront donc pas le même animal, sauf à refaire aussi l'image du récif (une image de la maquette `art/recif-vivant/`, reprise par `art/tools/export-recif.mjs`).
- **Le poisson volant** : dans le récif, il est doré, avec une bande rouge. Un vrai poisson volant a le dos bleu foncé et le ventre argenté. Le prompt dessine le vrai, sans seconde image ; même choix à faire.

Valeur par défaut, si le parent ne dit rien : les cartes montrent les vrais animaux, et les deux images du récif restent telles quelles.

## Le crabe du lagon (à refaire : il est vert sur sa carte, rouge orangé dans le récif et la boutique)

### Crabe (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-crabe.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/crabe.webp`

```text
Same illustration style, medium, lighting and level of detail as the first attached image. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a stout crab of the lagoon, walking sideways across the sand with both claws raised. Wide oval carapace with a finely scalloped front edge, coloured warm red-orange with darker rust-brown marbling; orange-red legs; big strong claws, red-orange with black tips. Ten legs in total (two claws and eight walking legs), small stalked eyes. Seagrass and a few pebbles around, light rays from above, a little sand lifted by its steps.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting particles, swirling sand, shafts of sunlight
through the water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (water, sand or shadow, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: its natural habitat, a shallow sunlit tropical lagoon, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

La carte actuelle (`app/assets/cards/crabe.webp`) est remplacée sous le même nom ; rien d'autre à changer.

## Le grand large (15 cartes : 9 communes, 4 rares, 2 légendaires)

### Dauphin (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-dauphin.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/dauphin.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a common bottlenose dolphin (Tursiops truncatus) leaping forward through the blue water just below the surface, body arched. Grey back, paler grey flanks, light belly, short rounded beak, curved dorsal fin in the middle of the back, horizontal tail flukes, a curved mouth line (not a smile), small eye. A trail of bubbles behind it.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Poisson volant (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style) ; pas de seconde image.
- **Fichier à rendre** : `app/assets/cards/poisson-volant.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a flying fish (Exocoetidae) bursting out of the sea surface, its huge wing-like pectoral fins fully spread and translucent, glinting in the light. Streamlined body, dark blue back, silvery belly, deeply forked tail with the lower lobe longer than the upper. Splashes and droplets at the surface line in the upper part of the picture, blue water below.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Thon rouge (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-thon-rouge.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/thon-rouge.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: an Atlantic bluefin tuna (Thunnus thynnus) racing through the water, torpedo-shaped and powerful. Dark metallic blue back, silver belly with faint pale bars, a row of small yellow finlets between the second dorsal fin and the tail, crescent-shaped (lunate) tail fin, short pectoral fins. A small school of silver fish scattering in the distance.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Espadon (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-espadon.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/espadon.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a swordfish (Xiphias gladius) charging through the water. Long flat sword-like bill (about a third of its length), tall rigid sickle-shaped first dorsal fin, large eye, no pelvic fins, crescent tail. Dark bronze-grey to blue-grey back fading to a silvery belly, smooth scaleless skin. Small fish fleeing ahead of it.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Méduse à crinière de lion (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-meduse.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/meduse-criniere.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a lion's mane jellyfish (Cyanea capillata) drifting, its bell pulsing. Wide saucer-shaped bell coloured deep red-orange to amber, with frilly folded oral arms underneath and a huge mane of very long, thin hair-like tentacles flowing downward and sideways. Light shining through the bell.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Tortue luth (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-tortue-luth.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/tortue-luth.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a leatherback sea turtle (Dermochelys coriacea) gliding with its huge front flippers spread like wings. Leathery dark blue-black shell without plates, with seven long ridges running from front to back, sprinkled with small white and pale-grey spots; very long front flippers; pale pinkish-white patches on the throat and belly. Calm and majestic.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Poisson-lune (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-poisson-lune.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/poisson-lune.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: an ocean sunfish (Mola mola) swimming slowly, seen from the side. Huge flattened disc-shaped body, very tall dorsal fin on top and anal fin below, no true tail but a short scalloped rounded fringe (clavus) at the back, small mouth, small round pectoral fin. Silvery grey skin with brownish mottling. A few small cleaner fish around it.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Otarie (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-otarie.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/otarie.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a sea lion (Zalophus californianus) twisting underwater in a playful turn, a stream of bubbles from its nose. Sleek brown body, slightly darker back, small external ear flaps, whiskers, long front flippers used like wings, rear flippers. Light rays from the surface.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Requin bleu (commune)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-requin-bleu.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/requin-bleu.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a blue shark (Prionace glauca) cruising, slender and elegant. Long pointed snout, large dark eye, very long narrow pectoral fins, slim body. Vivid indigo-blue back, bright blue flanks, sharply white belly. Calm, not threatening.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Requin-marteau (rare)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-requin-marteau.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/requin-marteau.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a scalloped hammerhead shark (Sphyrna lewini) swimming toward the viewer at a slight angle. Wide flattened hammer-shaped head with one eye at each end of the hammer, tall pointed first dorsal fin, grey-bronze back, white belly. Calm, not threatening; a distant silhouette of a school of hammerheads above.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Requin-baleine (rare)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-requin-baleine.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/requin-baleine.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a whale shark (Rhincodon typus) gliding with its huge flat mouth open at the front of the head, filtering plankton. Dark blue-grey back covered with a checkerboard pattern of pale white spots and thin pale stripes, long ridges along the back, white belly, small eyes. Small fish (remoras) swimming under its belly. Gentle giant.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Raie manta (rare)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-raie-manta.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/raie-manta.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a giant oceanic manta ray (Mobula birostris) gliding, its huge triangular wings spread. Two horn-like cephalic fins on each side of the wide mouth at the front, black back with white shoulder patches shaped like a T, white belly with a few dark spots, short tail without a sting. Graceful and calm.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Baleine à bosse (rare)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-baleine-a-bosse.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/baleine-a-bosse.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a humpback whale (Megaptera novaeangliae) swimming with its very long white pectoral fins stretched out (about a third of its body length). Dark grey to black back, knobby bumps (tubercles) on the head and on the leading edge of the fins, long grooves under the throat, small hump with a little dorsal fin, black and white patterned tail. Majestic, a calf can be seen far behind.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Grand requin blanc (legendaire)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-grand-requin-blanc.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/grand-requin-blanc.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a great white shark (Carcharodon carcharias) gliding upward with power. Conical snout, black eye, slate-grey back sharply separated from a pure white belly, large triangular dorsal fin, black tips under the pectoral fins, crescent tail. Mouth closed or barely open: impressive but not frightening for a child.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Orque (legendaire)

- **Images à joindre** : `app/assets/cards/tortue-verte.webp` (style), puis `app/assets/recif/creature-orque.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/orque.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: an orca (Orcinus orca), a large male, swimming fast. Glossy black body, white oval patch behind each eye, white belly and chin, grey saddle patch behind the very tall straight dorsal fin, rounded paddle-shaped pectoral fins. A family of orcas in the distance.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight
slanting down through deep clear blue water.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (deep blue water fading darker, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the open ocean far from the coast: deep clear blue water, light from the surface above,
no coral reef, the sea floor not visible, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

## Les abysses (15 cartes : 9 communes, 3 rares, 3 légendaires)

### Poisson-lanterne (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style) ; pas de seconde image.
- **Fichier à rendre** : `app/assets/cards/poisson-lanterne.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a lanternfish (Myctophidae), a small slender fish swimming in a loose group with others. Large round eyes, blunt head, dark bluish-silver body with rows of small glowing blue light organs (photophores) along its belly and flanks, forked tail. It has no lure and no big teeth (it is not an anglerfish). Dozens of tiny blue lights of the school in the dark.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Baudroie abyssale (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-baudroie-abyssale.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/baudroie-abyssale.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a humpback anglerfish (Melanocetus johnsonii), a deep-sea female, floating with its huge mouth half open. Round globular dark brown-black body, enormous mouth with long needle-like translucent teeth, tiny eyes, and a fishing rod growing from its head ending in a glowing yellow-green lure that lights the scene.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Poisson-vipère (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-poisson-vipere.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/poisson-vipere.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a Sloane's viperfish (Chauliodus sloani) gliding with its mouth slightly open. Long slender dark blue-grey body with a faint sheen, huge fang-like teeth so long they stay outside the closed mouth, a very long first ray of the dorsal fin, rows of small glowing light organs along the belly, large eyes.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Isopode géant (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-isopode-geant.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/isopode-geant.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a giant isopod (Bathynomus giganteus) walking on the pale silty deep-sea floor. Like a giant woodlouse: flattened armoured body made of overlapping segments, lilac-grey to pale violet, seven pairs of jointed legs, two pairs of antennae, large dark compound eyes, fan-shaped tail plates.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Pieuvre Dumbo (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-pieuvre-dumbo.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/pieuvre-dumbo.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a dumbo octopus (Grimpoteuthis) hovering gently above the sea floor. Soft gelatinous pale pink-orange body, two ear-like fins on top of the head flapping like little wings, eight short arms joined by a web like an open umbrella, large eyes. Cute but natural, no cartoon face.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Calmar vampire (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-calmar-vampire.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/calmar-vampire.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a vampire squid (Vampyroteuthis infernalis) drifting with its cloak spread. Dark red to wine-coloured body, large eyes glowing red, two ear-like fins on the mantle, eight arms joined by a dark web lined with soft fleshy spines (cirri) on the inside, small glowing tips at the end of the arms.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Requin-lutin (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-requin-lutin.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/requin-lutin.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a goblin shark (Mitsukurina owstoni) swimming slowly. Pale pinkish-grey soft body, very long flat blade-like snout above the mouth, narrow jaws slightly pushed forward with small nail-like teeth, small eyes, rounded fins, long upper tail lobe. Strange but calm, not frightening.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Ver tubicole géant (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-ver-tubicole.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/ver-tubicole-geant.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a cluster of giant tube worms (Riftia pachyptila) at a hydrothermal vent on the deep sea floor. Tall pale beige-white tubes standing up, each topped by a bright blood-red feathery plume; a black-smoker chimney releasing dark shimmering water in the background, small white crabs and shrimps around the tubes.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Cténophore (commune)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-ctenophore.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/ctenophore.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a comb jelly (Pleurobrachia, sea gooseberry) floating in the dark. Small transparent oval body like glass, with eight rows of tiny beating comb plates that scatter the light into shimmering rainbow colours, and two long fine branching tentacles trailing behind.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Béluga (rare)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-beluga.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/beluga.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a beluga whale (Delphinapterus leucas) swimming in cold dark arctic water under a ceiling of sea ice. Entirely white body, rounded bulging forehead (melon), short beak, no dorsal fin but a low ridge on the back, flexible neck turned slightly toward the viewer, small eye.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Requin du Groenland (rare)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-requin-du-groenland.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/requin-groenland.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a Greenland shark (Somniosus microcephalus) swimming very slowly in cold dark water. Thick heavy body, short rounded snout, small eyes, two small dorsal fins, small fins overall, grey-brown skin with darker mottled patches. Calm and ancient-looking.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Calmar géant (rare)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-calmar-geant.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/calmar-geant.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a giant squid (Architeuthis dux) in the dark, its arms spread. Reddish-orange to brick-red body, an enormous round eye, a long tube-shaped mantle with two small fins at its tip, eight arms lined with suckers and two very long feeding tentacles ending in wider club-shaped tips.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Baleine bleue (legendaire)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-baleine-bleue.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/baleine-bleue.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a blue whale (Balaenoptera musculus), the largest animal on Earth, gliding through deep blue water. Very long slender body, blue-grey skin with pale mottling, broad flat U-shaped head, long grooves under the throat, a tiny dorsal fin far back near the tail, wide flukes. Small fish nearby give the scale.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Cachalot (legendaire)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-cachalot.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/cachalot.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a sperm whale (Physeter macrocephalus) diving into the depths, head first. Huge square block-shaped head (a third of its body), narrow lower jaw with cone-shaped teeth, wrinkled dark grey skin, a low hump instead of a dorsal fin, followed by small knuckles along the back, wide triangular flukes.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```

### Narval (legendaire)

- **Images à joindre** : `app/assets/cards/poulpe.webp` (style), puis `app/assets/recif/creature-narval.webp` (couleurs).
- **Fichier à rendre** : `app/assets/cards/narval.webp`

```text
Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below. The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style.

Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: a narwhal (Monodon monoceros), a male, swimming under the arctic sea ice. Mottled grey-white body with darker spots on the back, rounded head, no dorsal fin, and a long straight spiral tusk (a tooth) pointing forward from the left side of its upper lip. Shafts of pale light through cracks in the ice.

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.
The scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint
cold blue light, its shape, colours and details easy to see, never lost in the dark.
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer (dark blue-black water or pale silty sea floor, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark.
```
