# Fabrique docs/maquettes/cartes/PROMPTS.md (prompts complets, un par carte).
import json, sys
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "PROMPTS.md")
cartes = {c["id"]: c for c in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../app/content/cartes.json")))["cartes"]}

HEAD = "Same illustration style, medium, lighting and level of detail as the first attached image."
HEAD_AILLEURS = "Same illustration style, medium and level of detail as the first attached image, but with the light of the creature's own habitat, described below."
REF_COUL = " The creature's overall colours and markings match the second attached image (the same animal as it appears elsewhere in the app), but painted naturalistically, not in that flat cartoon style."

BASE = """Natural history illustration for a collectible card, vertical 3:4 format, full-bleed:
the painting fills the entire image edge to edge, no border, no frame.
Subject: {creature}

Style: hyper-detailed, realistic wildlife illustration, hand-painted in watercolour and gouache
with fine pencil and ink detailing, in the tradition of classic natural history plates, but
alive and dynamic. Accurate anatomy, true-to-life colours and markings, precise textures
(scales, spines, tentacles, shell ridges). It must look drawn and painted by a master wildlife
artist, not a photograph and not a 3D render. No cartoon features, no exaggerated eyes, no smile.

Movement: the creature is caught in action, as described, with a strong sense of motion:
{mouvement}
A dynamic diagonal composition. Dramatic but natural.

Layout: the creature is the clear focus, its head and key features in the upper three quarters.
Keep the bottom 20% of the image calmer ({bas}, no important detail): a name
banner will be overlaid there. Leave a small margin (about 5%) at the edges for a thin frame.
Background: {fond}, painted all the way to the edges, softer and less detailed
than the creature so it stands out.

Strictly no text, no letters, no numbers, no labels, no signature, no watermark."""

ZONES = {
 "lagon": dict(mouvement="flowing currents, trailing bubbles, drifting particles, swirling sand, shafts of sunlight\nthrough the water.",
               bas="water, sand or shadow", fond="its natural habitat, a shallow sunlit tropical lagoon"),
 "large": dict(mouvement="flowing currents, trailing bubbles, drifting plankton specks, shafts of sunlight\nslanting down through deep clear blue water.",
               bas="deep blue water fading darker", fond="the open ocean far from the coast: deep clear blue water, light from the surface above,\nno coral reef, the sea floor not visible"),
 "abysses": dict(mouvement="slow drifting currents, falling marine snow, faint trails of bioluminescent sparks.\nThe scene is dark but clearly readable: the creature is softly lit by its own glow and by a faint\ncold blue light, its shape, colours and details easy to see, never lost in the dark.",
               bas="dark blue-black water or pale silty sea floor", fond="the deep sea: blue-black water, scattered tiny bioluminescent dots, no sunlight"),
}

# id : (zone, description anglaise [CREATURE], joindre l'image du récif ?)
C = [
 ("crabe", "lagon", "a stout crab of the lagoon, walking sideways across the sand with both claws raised. Wide oval carapace with a finely scalloped front edge, coloured warm red-orange with darker rust-brown marbling; orange-red legs; big strong claws, red-orange with black tips. Ten legs in total (two claws and eight walking legs), small stalked eyes. Seagrass and a few pebbles around, light rays from above, a little sand lifted by its steps.", True),
 # le grand large
 ("dauphin", "large", "a common bottlenose dolphin (Tursiops truncatus) leaping forward through the blue water just below the surface, body arched. Grey back, paler grey flanks, light belly, short rounded beak, curved dorsal fin in the middle of the back, horizontal tail flukes, a curved mouth line (not a smile), small eye. A trail of bubbles behind it.", True),
 ("poisson-volant", "large", "a flying fish (Exocoetidae) bursting out of the sea surface, its huge wing-like pectoral fins fully spread and translucent, glinting in the light. Streamlined body, dark blue back, silvery belly, deeply forked tail with the lower lobe longer than the upper. Splashes and droplets at the surface line in the upper part of the picture, blue water below.", False),
 ("thon-rouge", "large", "an Atlantic bluefin tuna (Thunnus thynnus) racing through the water, torpedo-shaped and powerful. Dark metallic blue back, silver belly with faint pale bars, a row of small yellow finlets between the second dorsal fin and the tail, crescent-shaped (lunate) tail fin, short pectoral fins. A small school of silver fish scattering in the distance.", True),
 ("espadon", "large", "a swordfish (Xiphias gladius) charging through the water. Long flat sword-like bill (about a third of its length), tall rigid sickle-shaped first dorsal fin, large eye, no pelvic fins, crescent tail. Dark bronze-grey to blue-grey back fading to a silvery belly, smooth scaleless skin. Small fish fleeing ahead of it.", True),
 ("meduse-criniere", "large", "a lion's mane jellyfish (Cyanea capillata) drifting, its bell pulsing. Wide saucer-shaped bell coloured deep red-orange to amber, with frilly folded oral arms underneath and a huge mane of very long, thin hair-like tentacles flowing downward and sideways. Light shining through the bell.", True),
 ("tortue-luth", "large", "a leatherback sea turtle (Dermochelys coriacea) gliding with its huge front flippers spread like wings. Leathery dark blue-black shell without plates, with seven long ridges running from front to back, sprinkled with small white and pale-grey spots; very long front flippers; pale pinkish-white patches on the throat and belly. Calm and majestic.", True),
 ("poisson-lune", "large", "an ocean sunfish (Mola mola) swimming slowly, seen from the side. Huge flattened disc-shaped body, very tall dorsal fin on top and anal fin below, no true tail but a short scalloped rounded fringe (clavus) at the back, small mouth, small round pectoral fin. Silvery grey skin with brownish mottling. A few small cleaner fish around it.", True),
 ("otarie", "large", "a sea lion (Zalophus californianus) twisting underwater in a playful turn, a stream of bubbles from its nose. Sleek brown body, slightly darker back, small external ear flaps, whiskers, long front flippers used like wings, rear flippers. Light rays from the surface.", True),
 ("requin-bleu", "large", "a blue shark (Prionace glauca) cruising, slender and elegant. Long pointed snout, large dark eye, very long narrow pectoral fins, slim body. Vivid indigo-blue back, bright blue flanks, sharply white belly. Calm, not threatening.", True),
 ("requin-marteau", "large", "a scalloped hammerhead shark (Sphyrna lewini) swimming toward the viewer at a slight angle. Wide flattened hammer-shaped head with one eye at each end of the hammer, tall pointed first dorsal fin, grey-bronze back, white belly. Calm, not threatening; a distant silhouette of a school of hammerheads above.", True),
 ("requin-baleine", "large", "a whale shark (Rhincodon typus) gliding with its huge flat mouth open at the front of the head, filtering plankton. Dark blue-grey back covered with a checkerboard pattern of pale white spots and thin pale stripes, long ridges along the back, white belly, small eyes. Small fish (remoras) swimming under its belly. Gentle giant.", True),
 ("raie-manta", "large", "a giant oceanic manta ray (Mobula birostris) gliding, its huge triangular wings spread. Two horn-like cephalic fins on each side of the wide mouth at the front, black back with white shoulder patches shaped like a T, white belly with a few dark spots, short tail without a sting. Graceful and calm.", True),
 ("baleine-a-bosse", "large", "a humpback whale (Megaptera novaeangliae) swimming with its very long white pectoral fins stretched out (about a third of its body length). Dark grey to black back, knobby bumps (tubercles) on the head and on the leading edge of the fins, long grooves under the throat, small hump with a little dorsal fin, black and white patterned tail. Majestic, a calf can be seen far behind.", True),
 ("grand-requin-blanc", "large", "a great white shark (Carcharodon carcharias) gliding upward with power. Conical snout, black eye, slate-grey back sharply separated from a pure white belly, large triangular dorsal fin, black tips under the pectoral fins, crescent tail. Mouth closed or barely open: impressive but not frightening for a child.", True),
 ("orque", "large", "an orca (Orcinus orca), a large male, swimming fast. Glossy black body, white oval patch behind each eye, white belly and chin, grey saddle patch behind the very tall straight dorsal fin, rounded paddle-shaped pectoral fins. A family of orcas in the distance.", True),
 # les abysses
 ("poisson-lanterne", "abysses", "a lanternfish (Myctophidae), a small slender fish swimming in a loose group with others. Large round eyes, blunt head, dark bluish-silver body with rows of small glowing blue light organs (photophores) along its belly and flanks, forked tail. It has no lure and no big teeth (it is not an anglerfish). Dozens of tiny blue lights of the school in the dark.", False),
 ("baudroie-abyssale", "abysses", "a humpback anglerfish (Melanocetus johnsonii), a deep-sea female, floating with its huge mouth half open. Round globular dark brown-black body, enormous mouth with long needle-like translucent teeth, tiny eyes, and a fishing rod growing from its head ending in a glowing yellow-green lure that lights the scene.", True),
 ("poisson-vipere", "abysses", "a Sloane's viperfish (Chauliodus sloani) gliding with its mouth slightly open. Long slender dark blue-grey body with a faint sheen, huge fang-like teeth so long they stay outside the closed mouth, a very long first ray of the dorsal fin, rows of small glowing light organs along the belly, large eyes.", True),
 ("isopode-geant", "abysses", "a giant isopod (Bathynomus giganteus) walking on the pale silty deep-sea floor. Like a giant woodlouse: flattened armoured body made of overlapping segments, lilac-grey to pale violet, seven pairs of jointed legs, two pairs of antennae, large dark compound eyes, fan-shaped tail plates.", True),
 ("pieuvre-dumbo", "abysses", "a dumbo octopus (Grimpoteuthis) hovering gently above the sea floor. Soft gelatinous pale pink-orange body, two ear-like fins on top of the head flapping like little wings, eight short arms joined by a web like an open umbrella, large eyes. Cute but natural, no cartoon face.", True),
 ("calmar-vampire", "abysses", "a vampire squid (Vampyroteuthis infernalis) drifting with its cloak spread. Dark red to wine-coloured body, large eyes glowing red, two ear-like fins on the mantle, eight arms joined by a dark web lined with soft fleshy spines (cirri) on the inside, small glowing tips at the end of the arms.", True),
 ("requin-lutin", "abysses", "a goblin shark (Mitsukurina owstoni) swimming slowly. Pale pinkish-grey soft body, very long flat blade-like snout above the mouth, narrow jaws slightly pushed forward with small nail-like teeth, small eyes, rounded fins, long upper tail lobe. Strange but calm, not frightening.", True),
 ("ver-tubicole-geant", "abysses", "a cluster of giant tube worms (Riftia pachyptila) at a hydrothermal vent on the deep sea floor. Tall pale beige-white tubes standing up, each topped by a bright blood-red feathery plume; a black-smoker chimney releasing dark shimmering water in the background, small white crabs and shrimps around the tubes.", True),
 ("ctenophore", "abysses", "a comb jelly (Pleurobrachia, sea gooseberry) floating in the dark. Small transparent oval body like glass, with eight rows of tiny beating comb plates that scatter the light into shimmering rainbow colours, and two long fine branching tentacles trailing behind.", True),
 ("beluga", "abysses", "a beluga whale (Delphinapterus leucas) swimming in cold dark arctic water under a ceiling of sea ice. Entirely white body, rounded bulging forehead (melon), short beak, no dorsal fin but a low ridge on the back, flexible neck turned slightly toward the viewer, small eye.", True),
 ("requin-groenland", "abysses", "a Greenland shark (Somniosus microcephalus) swimming very slowly in cold dark water. Thick heavy body, short rounded snout, small eyes, two small dorsal fins, small fins overall, grey-brown skin with darker mottled patches. Calm and ancient-looking.", True),
 ("calmar-geant", "abysses", "a giant squid (Architeuthis dux) in the dark, its arms spread. Reddish-orange to brick-red body, an enormous round eye, a long tube-shaped mantle with two small fins at its tip, eight arms lined with suckers and two very long feeding tentacles ending in wider club-shaped tips.", True),
 ("baleine-bleue", "abysses", "a blue whale (Balaenoptera musculus), the largest animal on Earth, gliding through deep blue water. Very long slender body, blue-grey skin with pale mottling, broad flat U-shaped head, long grooves under the throat, a tiny dorsal fin far back near the tail, wide flukes. Small fish nearby give the scale.", True),
 ("cachalot", "abysses", "a sperm whale (Physeter macrocephalus) diving into the depths, head first. Huge square block-shaped head (a third of its body), narrow lower jaw with cone-shaped teeth, wrinkled dark grey skin, a low hump instead of a dorsal fin, followed by small knuckles along the back, wide triangular flukes.", True),
 ("narval", "abysses", "a narwhal (Monodon monoceros), a male, swimming under the arctic sea ice. Mottled grey-white body with darker spots on the back, rounded head, no dorsal fin, and a long straight spiral tusk (a tooth) pointing forward from the left side of its upper lip. Shafts of pale light through cracks in the ice.", True),
]

def prompt(cid, zone, desc, ref):
    z = ZONES[zone]
    tete = (HEAD if zone == "lagon" else HEAD_AILLEURS) + (REF_COUL if ref else "")
    return tete + "\n\n" + BASE.format(creature=desc, **z)

L = []
L.append("# Les prompts Nano Banana des illustrations des cartes : grand large, abysses, et le crabe du lagon\n")
L.append("Rédigé le 3 décembre 2026, à la demande du parent (fiches 27 et suivantes de `docs/LOTS.md`). Fabriqué par `docs/maquettes/cartes/prompts.py`. **Un prompt = une image. Chaque prompt est complet : le copier tel quel.** Le modèle est celui des cartes du lagon et du récif de corail (`docs/JOURNAL-CONCEPTION.md`, « Prompts de référence Nano Banana »), adapté à chaque zone (le large : l'eau bleue sans fond visible ; les abysses : le noir, éclairé par la créature).\n")
L.append("## Méthode\n")
L.append("1. **Joindre deux images** à chaque prompt, dans cet ordre :\n   - **la première, pour le style** : une carte déjà validée, toujours la même pour une zone. Grand large : `app/assets/cards/tortue-verte.webp`. Abysses : `app/assets/cards/poulpe.webp`. Le crabe : `app/assets/cards/tortue-verte.webp` ;\n   - **la seconde, pour les couleurs** : la créature telle qu'elle nage dans le récif, `app/assets/recif/creature-<id>.webp` (le nom est donné sous chaque prompt). C'est ce qui évite un second « crabe vert » : la carte et le récif montrent le même animal. Deux exceptions, sans seconde image (voir « Deux images du récif à revoir »).\n2. Copier le prompt tel quel.\n3. **Vérifier** : format portrait 3:4 ; aucune lettre, aucun chiffre, aucune signature ; l'anatomie (nombre de pattes, de nageoires, place des yeux : à regarder en grand) ; le quart du bas calme ; la créature entière ou presque, bien lisible ; pour les abysses, pas trop sombre (la carte sera vue en petit dans l'album).\n4. **Déposer** l'image dans `app/assets/cards/`, sous le nom indiqué (`<id>.webp`, ou `.png`), en 900 × 1200 environ. La session qui l'intègre écrit `\"illustration\": \"assets/cards/<id>.webp\"` dans `app/content/cartes.json` et lance `node tools/precache.mjs` (mode d'emploi : `app/assets/cards/LISEZMOI.txt`).\n")
L.append("**Rappel** : une zone ne s'ouvre que si **toutes** ses cartes ont leur illustration **et** leur anecdote (`docs/SPEC.md`, section 10). Les 30 anecdotes sont à écrire aussi (grand large avant début février 2027, abysses avant fin avril 2027).\n")
L.append("## Deux images du récif à revoir (question au parent)\n")
L.append("- **Le poisson-lanterne** : dans le récif (`creature-poisson-lanterne.webp`), il est dessiné comme une **baudroie** (un leurre lumineux au bout d'une tige, une grande bouche à crocs) : c'est presque le même animal que la baudroie abyssale, à côté. Un vrai poisson-lanterne est un petit poisson fin, aux grands yeux, aux rangées de points lumineux bleus sous le ventre, sans leurre. Le prompt ci-dessous dessine **le vrai** ; la carte et le récif ne montreront donc pas le même animal, sauf à refaire aussi l'image du récif (une image de la maquette `art/recif-vivant/`, reprise par `art/tools/export-recif.mjs`).\n- **Le poisson volant** : dans le récif, il est doré, avec une bande rouge. Un vrai poisson volant a le dos bleu foncé et le ventre argenté. Le prompt dessine le vrai, sans seconde image ; même choix à faire.\n")
L.append("Valeur par défaut, si le parent ne dit rien : les cartes montrent les vrais animaux, et les deux images du récif restent telles quelles.\n")

def section(titre, zone):
    L.append(f"## {titre}\n")
    for cid, z, desc, ref in C:
        if z != zone: continue
        c = cartes[cid]
        L.append(f"### {c['nom']} ({c['rarete']})\n")
        refs = ("`app/assets/cards/tortue-verte.webp` (style)" if zone in ("large", "lagon") else "`app/assets/cards/poulpe.webp` (style)")
        if ref:
            fich = "creature-requin-du-groenland" if cid == "requin-groenland" else ("creature-ver-tubicole" if cid == "ver-tubicole-geant" else ("creature-meduse" if cid == "meduse-criniere" else f"creature-{cid}"))
            refs += f", puis `app/assets/recif/{fich}.webp` (couleurs)"
        else:
            refs += " ; pas de seconde image"
        L.append(f"- **Images à joindre** : {refs}.\n- **Fichier à rendre** : `app/assets/cards/{cid}.webp`\n")
        L.append("```text\n" + prompt(cid, z, desc, ref) + "\n```\n")

section("Le crabe du lagon (à refaire : il est vert sur sa carte, rouge orangé dans le récif et la boutique)", "lagon")
L.append("La carte actuelle (`app/assets/cards/crabe.webp`) est remplacée sous le même nom ; rien d'autre à changer.\n")
section("Le grand large (15 cartes : 9 communes, 4 rares, 2 légendaires)", "large")
section("Les abysses (15 cartes : 9 communes, 3 rares, 3 légendaires)", "abysses")
open(OUT, "w").write("\n".join(L))
print(len(C), "prompts")
