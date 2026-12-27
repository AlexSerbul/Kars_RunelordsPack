# Revenge of Runelords

Campaign module for Foundry VTT 14. Contains Lady Ashley, Sorshen and Ser Andren, a dhampir knight. Sorshen and Pathfinder belong to Paizo Inc. This is an unofficial fan creation.

In Foundry Setup, open Add-on Modules, choose Install Module and paste the [manifest URL](https://github.com/AlexSerbul/Kars_RunelordsPack/releases/latest/download/module.json). Enable Kars 3D Support 0.4.45 or later and Revenge of Runelords. To switch helmets, use Ser Andren as the base model, then add a Dropdown rule under Token Appearance → Dynamic models for the helmeted version. Choose it on the Actions tab and use Automatic to return to the base when no other rule applies.

For a GitHub source archive, rename the extracted folder to `kars-revenge-of-runelords` and place it in the Foundry user data modules directory.

For the packaged build, extract the ZIP into the Foundry user data modules directory. The manifest should be at Data/modules/kars-revenge-of-runelords/module.json. Enable Revenge of Runelords and Kars 3D Support in the world. In token Appearance select the model file below.

Heads use adapted geometry from [XNP AnimeBase FACE-001 R03](https://github.com/XN-PHL/XNP-AnimeBase-CC0) under CC0 1.0.

## Character scale

The four models share a 176 cm height reference in Kars 3D Support 0.4.45 and later. For tokens of equal height, leave Appearance scale at 1 to preserve the relative heights. Remove any manual compensation for the old height normalization. Hats and plumes extend above standing height.

## Lady Ashley
- Gloves adapted from Microsoft Mixed Reality Toolkit hand poses, MIT license. See MRTK-LICENSE.md.
- Model path — modules/kars-revenge-of-runelords/Players/LadyAshley.glb
- Asset key — kars-revenge-of-runelords:lady-ashley
- Static hat-tip pose. Estimated 176 cm nominal height, 182.42 cm total posed height.

## Ser Andren
- Both variants use the same 207 cm nominal height. The plume extends above that.
- Model path — modules/kars-revenge-of-runelords/Players/SerAndren.glb
- Asset key — kars-revenge-of-runelords:ser-andren
- Static stance with sheathed sword and embedded paint. Leave the texture override blank.

## Ser Andren — Icy Plume
- Model path — modules/kars-revenge-of-runelords/Players/SerAndrenHelmed.glb
- Asset key — kars-revenge-of-runelords:ser-andren-helmed
- Static helmeted variant with a swept plume, nape guard and embedded paint. Leave the texture override blank.

## Sorshen
- Model path — modules/kars-revenge-of-runelords/Unique/Sorshen.glb
- Asset key — kars-revenge-of-runelords:sorshen
- The transparency is embedded in the GLB. Leave the texture override blank.
- The miniature has a fixed pose and no plinth. Kars supplies the base and model placement controls.

The pack works independently of the Kars Asset Pack.

