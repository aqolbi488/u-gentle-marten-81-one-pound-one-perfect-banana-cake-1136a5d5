import { mkdirSync, writeFileSync } from "node:fs";

const entry = `One Pound Perfect Banana Cake
1 lb (454g) flour, 1 lb (454g) butter, 1 lb (454g) sugar, 1 lb (454g shelled, 8-9 large) eggs, 1 lb (454g) very ripe bananas; plus 2 tsp baking powder, 1 tsp soda, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.
1 Heat oven 325F/165C. Grease and line two 9x5-in loaf pans. 2 Mash bananas to glossy puree. 3 Beat butter and sugar 4-5 min pale/fluffy. 4 Beat in eggs one by one, then vanilla and banana. 5 Fold in flour mix just to no streaks. 6 Divide batter, smooth. 7 Bake 70-80 min: deep gold, springs back, edges shrink, skewer has moist crumbs. Cool 15 min in pans, then rack. Tender moist crumb, warm caramel-banana aroma.
Variations: A Fold 150g walnuts and 100g dark choc for nutty melty pockets. B Swirl rum raisins+orange zest for bright lift.
Tips: Moist—black-spotted bananas, stop at no streaks (overmix=tough). Rise—room-temp eggs/butter, centre rack; batter falls in ribbons. Flavour—roast bananas 10 min till skins split, juices shine; concentrates sugars.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
