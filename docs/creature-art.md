# Xenoveld creature art direction

Draw **alien field-guide specimens in faceted vector shapes**. The first impression should be an animal or organism an expedition might encounter, with a silhouette that also hints at how it fights. The expedition-console frame belongs to the interface; the creature should read without it.

## What makes a specimen look like Xenoveld

- **Silhouette first.** Start in one dark flat color. Bulwarks sit low and carry weight through thick legs, plates, or horns. Strikers taper into narrow bodies and sharp swept shapes. Supports favor broad organic masses with delicate tendrils or spores. These are starting points, not templates.
- **Build volume with flat shapes.** Use a deep base, a body midtone, a handful of broad lit facets, and a few bright identifying marks. The Emberhorn's stone plates, Riftwing's thin wing veins, and Sporeveil's cap rims all follow this hierarchy. Use sparse interior cuts or veins instead of a continuous outer outline.
- **Control the palette.** Pick one family of muted colors (basalt/copper, teal/jade, plum/lilac in Vespera) and a small near-light accent for eyes, horn tips, or spores. Avoid pure-black outlines, blanket neon, glossy gradients on the creature, and noisy textures. Keep the brightest pixels where you want the eye to land.
- **Show family resemblance without cloning.** Shared anatomy or color can convey lineage. Change the outline and one landmark so relatives read differently in battle: Cinderjaw has a broad jaw and squat shell rather than Emberhorn's pointed horns; Needlewing has four long tapered wings rather than Riftwing's broad batlike wings; Duskcap has separated caps instead of Sporeveil's single canopy.
- **Keep finish separate from anatomy.** The type palette, art, and grid geometry are independent of rarity. Common is matte; draft foil is silver for Rare, gold for Epic, and rainbow for Legendary. On the lit facets, directional highlights overlap at different rates with soft falloffs and no added texture. Epic highlights peak in warm gold; the other finishes use neutral peaks with tier-colored falloffs. Only the original gridlines catch background light; the areas between them, other artwork, captions, controls, and frames stay unchanged. Reduced motion keeps a static reflection; roster and battle portraits use the original matte art. Each draft card also labels its rarity.

## Production recipe

1. Block the full-body silhouette in the shared `300 × 160` SVG view box. Leave roughly 20 px of side space, room above the head or wings, and a baseline near `y=145`. Use a profile or three-quarter view if that best shows its anatomy; a frontal view works for a deliberately symmetrical flier.
2. Layer middle and light shapes with the top planes brighter than the belly. Keep highlights local and strokes fine (roughly `1–2` view-box units on details). A membrane or fungus can use curves while retaining clear flat color masses.
3. Give the species a stable ID in `src/content/vespera.ts` and register its named illustration under that ID in `src/ui/SpecimenArt.tsx`. Keep the pose and colors in the illustration; don't bake in labels, team marks, damage effects, or the background. `SpecimenArt` adds the shared reticle and ground shadow. For a premium recruit, pass the supplied foil surface ID to an existing lit path so its facets can catch the reflection. `SpecimenPortrait` handles the panel treatment.
4. Check the same artwork in a wide draft panel and at battle-card size on a narrow phone. The body should fill the frame without clipping, and two creatures from a related family should be distinguishable with the labels covered. Team affiliation, role, and battle status are conveyed through text and icons as well as color.

Use the original Emberhorn, Riftwing, and Sporeveil illustrations as the baseline when reviewing new work.
