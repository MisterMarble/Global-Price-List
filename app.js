/* Price Finder – v5 (embedded CSV, series browse separated) */

const EMBEDDED_CSV = `\
price_list_name,series_name,colour_name,thickness_mm,price_mode,price_per_sqm,price_jumbo_per_slab,price_superjumbo_per_slab
BELLAGIO,MIRROR SERIES,BLACK MIRROR,20,sqm,55.0,n/a,n/a
BELLAGIO,MIRROR SERIES,BLACK MIRROR,30,sqm,67.0,n/a,n/a
BELLAGIO,MIRROR SERIES,CREAM MIRROR,20,sqm,55.0,n/a,n/a
BELLAGIO,MIRROR SERIES,CREAM MIRROR,30,sqm,67.0,n/a,n/a
BELLAGIO,MIRROR SERIES,GREY GALAXY - LIGHT ,20,sqm,55.0,n/a,n/a
BELLAGIO,MIRROR SERIES,GREY GALAXY - LIGHT ,30,sqm,67.0,n/a,n/a
BELLAGIO,MIRROR SERIES,GREY STARLIGHT - DARK ,20,sqm,55.0,n/a,n/a
BELLAGIO,MIRROR SERIES,GREY STARLIGHT - DARK ,30,sqm,67.0,n/a,n/a
BELLAGIO,MIRROR SERIES,WHITE GALAXY ,20,sqm,55.0,n/a,n/a
BELLAGIO,MIRROR SERIES,WHITE GALAXY ,30,sqm,67.0,n/a,n/a
BELLAGIO,MIRROR SERIES,WHITE MIRROR,20,sqm,55.0,n/a,n/a
BELLAGIO,MIRROR SERIES,WHITE MIRROR,30,sqm,67.0,n/a,n/a
BELLAGIO,ICON SERIES,ALMOND,20,sqm,60.0,n/a,n/a
BELLAGIO,ICON SERIES,ALMOND,30,sqm,70.0,n/a,n/a
BELLAGIO,ICON SERIES,AURA,20,sqm,60.0,n/a,n/a
BELLAGIO,ICON SERIES,AURA,30,sqm,70.0,n/a,n/a
BELLAGIO,ICON SERIES,CREMA,20,sqm,60.0,n/a,n/a
BELLAGIO,ICON SERIES,CREMA,30,sqm,70.0,n/a,n/a
BELLAGIO,ICON SERIES,LUNAR,20,sqm,60.0,n/a,n/a
BELLAGIO,ICON SERIES,LUNAR,30,sqm,70.0,n/a,n/a
BELLAGIO,ICON SERIES,SNOW,20,sqm,60.0,n/a,n/a
BELLAGIO,ICON SERIES,SNOW,30,sqm,70.0,n/a,n/a
BELLAGIO,GLITTER SERIES,BRILLIANT CREAM,20,sqm,63.0,n/a,n/a
BELLAGIO,GLITTER SERIES,BRILLIANT CREAM,30,sqm,76.0,n/a,n/a
BELLAGIO,GLITTER SERIES,BRILLIANT GREY - DARK,20,sqm,63.0,n/a,n/a
BELLAGIO,GLITTER SERIES,BRILLIANT GREY - DARK,30,sqm,76.0,n/a,n/a
BELLAGIO,GLITTER SERIES,CARINA,20,sqm,63.0,n/a,n/a
BELLAGIO,GLITTER SERIES,CARINA,30,sqm,76.0,n/a,n/a
BELLAGIO,GLITTER SERIES,ICE WHITE  ,20,sqm,57.0,n/a,n/a
BELLAGIO,GLITTER SERIES,ICE WHITE  ,30,sqm,75.0,n/a,n/a
BELLAGIO,GLITTER SERIES,MIDNIGHT,20,sqm,63.0,n/a,n/a
BELLAGIO,GLITTER SERIES,MIDNIGHT,30,sqm,76.0,n/a,n/a
BELLAGIO,PLAIN SERIES,BARISTA,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,BARISTA,30,sqm,80.0,n/a,n/a
BELLAGIO,PLAIN SERIES,CASPER,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,CASPER,30,sqm,80.0,n/a,n/a
BELLAGIO,PLAIN SERIES,CEMENTO,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,CEMENTO,30,sqm,80.0,n/a,n/a
BELLAGIO,PLAIN SERIES,GRACIO - PLAIN GREY ,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,GRACIO - PLAIN GREY ,30,sqm,80.0,n/a,n/a
BELLAGIO,PLAIN SERIES,PURE WHITE,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,PURE WHITE,30,sqm,80.0,n/a,n/a
BELLAGIO,PLAIN SERIES,RED STARLIGHT,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,RED STARLIGHT,30,sqm,80.0,n/a,n/a
BELLAGIO,PLAIN SERIES,SUPER WHITE ,20,sqm,95.0,n/a,n/a
BELLAGIO,PLAIN SERIES,SUPER WHITE ,30,sqm,105.0,n/a,n/a
BELLAGIO,PLAIN SERIES,SUPREME BLACK,20,sqm,68.0,n/a,n/a
BELLAGIO,PLAIN SERIES,SUPREME BLACK,30,sqm,80.0,n/a,n/a
BELLAGIO,METALLIC SERIES,BLACK METALLIC,20,sqm,88.0,n/a,n/a
BELLAGIO,METALLIC SERIES,BLACK METALLIC,30,sqm,105.0,n/a,n/a
BELLAGIO,METALLIC SERIES,GREY METALLIC,20,sqm,88.0,n/a,n/a
BELLAGIO,METALLIC SERIES,GREY METALLIC,30,sqm,105.0,n/a,n/a
BELLAGIO,METALLIC SERIES,WHITE METALLIC,20,sqm,88.0,n/a,n/a
BELLAGIO,METALLIC SERIES,WHITE METALLIC,30,sqm,105.0,n/a,n/a
BELLAGIO,ECO SERIES,AZUL,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,AZUL,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,BIANCO MACAUBAS,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,BIANCO MACAUBAS,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA FUSION GOLD,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA FUSION GOLD,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA GLOW,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA GLOW,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA LEO,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA LEO,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA MAJESTIC,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA MAJESTIC,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA NOVA,20,sqm,78.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA NOVA,30,sqm,98.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA UNIQUE,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA UNIQUE,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA VIENNA ,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CALACATTA VIENNA ,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,CAPRICORN GOLD,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,CAPRICORN GOLD,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,DAZZLE WHITE,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,DAZZLE WHITE,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,GOLDEN FANTASY,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,GOLDEN FANTASY,30,sqm,112.0,n/a,n/a
BELLAGIO,ECO SERIES,MYSTIC GOLD ,20,sqm,93.0,n/a,n/a
BELLAGIO,ECO SERIES,MYSTIC GOLD ,30,sqm,112.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,CALACATTA AMARILLO,20,sqm,78.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,CALACATTA AMARILLO,30,sqm,98.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,CALACATTA GOLDENVEIN,20,sqm,78.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,CALACATTA GOLDENVEIN,30,sqm,98.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,CALACATTA VENATO,20,sqm,68.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,CALACATTA VENATO,30,sqm,85.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,DESERT SAND,20,sqm,78.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,DESERT SAND,30,sqm,98.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,HARMONY GOLD,20,sqm,78.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,HARMONY GOLD,30,sqm,98.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,PANDA WHITE,20,sqm,78.0,n/a,n/a
BELLAGIO,CONTRACT SERIES,PANDA WHITE,30,sqm,98.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,CASCADE,20,sqm,68.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,CASCADE,30,sqm,88.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,MERAKI,20,sqm,68.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,MERAKI,30,sqm,88.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,OCEAN WHITE,20,sqm,68.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,OCEAN WHITE,30,sqm,88.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,SAVANNA,20,sqm,68.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,SAVANNA,30,sqm,88.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,SONORAN,20,sqm,68.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,SONORAN,30,sqm,88.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,VOLCANIC,20,sqm,68.0,n/a,n/a
BELLAGIO,OPTIMA SERIES,VOLCANIC,30,sqm,88.0,n/a,n/a
BELLAGIO,MARBLE SERIES,APOLLO ,20,sqm,78.0,n/a,n/a
BELLAGIO,MARBLE SERIES,APOLLO ,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,BIANCO CARRARA,20,sqm,83.0,n/a,n/a
BELLAGIO,MARBLE SERIES,BIANCO CARRARA,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,BIANCO STRATUS,20,sqm,83.0,n/a,n/a
BELLAGIO,MARBLE SERIES,BIANCO STRATUS,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,BOTTICINO,20,sqm,83.0,n/a,n/a
BELLAGIO,MARBLE SERIES,BOTTICINO,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,CAPRICORN WHITE,20,sqm,58.0,n/a,n/a
BELLAGIO,MARBLE SERIES,CAPRICORN WHITE,30,sqm,72.0,n/a,n/a
BELLAGIO,MARBLE SERIES,CARRARA QUARTZ,20,sqm,70.0,n/a,n/a
BELLAGIO,MARBLE SERIES,CARRARA QUARTZ,30,sqm,80.0,n/a,n/a
BELLAGIO,MARBLE SERIES,CASHMERE ,20,sqm,64.0,n/a,n/a
BELLAGIO,MARBLE SERIES,CASHMERE ,30,sqm,80.0,n/a,n/a
BELLAGIO,MARBLE SERIES,ESTREMOZ,20,sqm,83.0,n/a,n/a
BELLAGIO,MARBLE SERIES,ESTREMOZ,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,INDIGO,20,sqm,83.0,n/a,n/a
BELLAGIO,MARBLE SERIES,INDIGO,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,ICE BIANCO,20,sqm,78.0,n/a,n/a
BELLAGIO,MARBLE SERIES,ICE BIANCO,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,MOCHA,20,sqm,88.0,n/a,n/a
BELLAGIO,MARBLE SERIES,MOCHA,30,sqm,105.0,n/a,n/a
BELLAGIO,MARBLE SERIES,NOVELLA,20,sqm,88.0,n/a,n/a
BELLAGIO,MARBLE SERIES,NOVELLA,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,OBSIDIAN,20,sqm,95.0,n/a,n/a
BELLAGIO,MARBLE SERIES,OBSIDIAN,30,sqm,105.0,n/a,n/a
BELLAGIO,MARBLE SERIES,ORGANIC WHITE,20,sqm,83.0,n/a,n/a
BELLAGIO,MARBLE SERIES,ORGANIC WHITE,30,sqm,98.0,n/a,n/a
BELLAGIO,MARBLE SERIES,RAYON,20,sqm,88.0,n/a,n/a
BELLAGIO,MARBLE SERIES,RAYON,30,sqm,105.0,n/a,n/a
BELLAGIO,MARBLE SERIES,VENATINO,20,sqm,88.0,n/a,n/a
BELLAGIO,MARBLE SERIES,VENATINO,30,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,ALASKA,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,ALASKA,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA CORAL,20,sqm,93.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA CORAL,30,sqm,112.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA CORCHIA ,20,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA CORCHIA ,30,sqm,135.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA CORTINA,20,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA CORTINA,30,sqm,135.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA EMERALD,20,sqm,100.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA EMERALD,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA GOLD,20,sqm,93.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA GOLD,30,sqm,112.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA ORO,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA ORO,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA REGAL,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA REGAL,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA ROSE GOLD,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA ROSE GOLD,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA STORM,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA STORM,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA TAURUS ,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA TAURUS ,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA VERDE,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALACATTA VERDE,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALDIA,20,sqm,93.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,CALDIA,30,sqm,112.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,ECLIPSE,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,ECLIPSE,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,EVEREST GOLD,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,EVEREST GOLD,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,GREEN ALPI,20,sqm,100.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,GREEN ALPI,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MAGMA,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MAGMA,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MALDIVES,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MALDIVES,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MONACO,20,sqm,125.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MONACO,30,sqm,145.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MOONROCK,20,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,MOONROCK,30,sqm,150.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,NERO MARQUINA,20,sqm,93.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,NERO MARQUINA,30,sqm,112.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,PALAZZO,20,sqm,93.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,PALAZZO,30,sqm,112.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,PLUTO,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,PLUTO,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,SAHARA NOIR,20,sqm,93.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,SAHARA NOIR,30,sqm,112.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,TAJ MAHAL,20,sqm,115.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,TAJ MAHAL,30,sqm,130.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,THUNDER GOLD,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,THUNDER GOLD,30,sqm,120.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,THUNDER GREY,20,sqm,105.0,n/a,n/a
BELLAGIO,CALACATTA SERIES,THUNDER GREY,30,sqm,120.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,ALPINE,20,sqm,122.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,ALPINE,30,sqm,137.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,ARCTIC,20,sqm,122.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,ARCTIC,30,sqm,137.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,OLYMPUS WHITE,20,sqm,122.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,OLYMPUS WHITE,30,sqm,137.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,OYSTER BAY,20,sqm,122.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,OYSTER BAY,30,sqm,137.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,RADIANCE,20,sqm,122.0,n/a,n/a
BELLAGIO,ZERO SILICA SERIES,RADIANCE,30,sqm,137.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA AURELIA,20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA AURELIA,30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA IMPERIAL,20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA IMPERIAL,30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA MINERVA,20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA MINERVA,30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA OCTAVIO,20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,CALCATTA OCTAVIO,30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,HOXTON (MATT FINISH),20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,HOXTON (MATT FINISH),30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,ISLINGTON (MATT FINISH),20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,ISLINGTON (MATT FINISH),30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,MYSTIC ISLAND ,20,sqm,n/a,n/a,n/a
BELLAGIO,KARMA SERIES,MYSTIC ISLAND ,30,sqm,120.0,n/a,n/a
BELLAGIO,KARMA SERIES,PIETRA GRIGIO,20,sqm,105.0,n/a,n/a
BELLAGIO,KARMA SERIES,PIETRA GRIGIO,30,sqm,120.0,n/a,n/a
BELLAGIO,PIXEL SERIES,ARABESQUE,20,sqm,115.0,n/a,n/a
BELLAGIO,PIXEL SERIES,ARABESQUE,30,sqm,130.0,n/a,n/a
BELLAGIO,PIXEL SERIES,BRECCIA,20,sqm,115.0,n/a,n/a
BELLAGIO,PIXEL SERIES,BRECCIA,30,sqm,130.0,n/a,n/a
BELLAGIO,PIXEL SERIES,ETERNAL,20,sqm,115.0,n/a,n/a
BELLAGIO,PIXEL SERIES,ETERNAL,30,sqm,130.0,n/a,n/a
BELLAGIO,PIXEL SERIES,GRIGIO,20,sqm,115.0,n/a,n/a
BELLAGIO,PIXEL SERIES,GRIGIO,30,sqm,130.0,n/a,n/a
BELLAGIO,PIXEL SERIES,MONT BLANC,20,sqm,115.0,n/a,n/a
BELLAGIO,PIXEL SERIES,MONT BLANC,30,sqm,130.0,n/a,n/a
BELLAGIO,PIXEL SERIES,SIENNA,20,sqm,115.0,n/a,n/a
BELLAGIO,PIXEL SERIES,SIENNA,30,sqm,130.0,n/a,n/a
BEAU STONE,MIRROR SERIES,BLACK MIRROR,20,slab,n/a,315.0,420.0
BEAU STONE,MIRROR SERIES,BLACK MIRROR,30,slab,n/a,370.0,485.0
BEAU STONE,MIRROR SERIES,CREAM MIRROR,20,slab,n/a,315.0,n/a
BEAU STONE,MIRROR SERIES,CREAM MIRROR,30,slab,n/a,370.0,n/a
BEAU STONE,MIRROR SERIES,GREY GALAXY - LIGHT ,20,slab,n/a,315.0,420.0
BEAU STONE,MIRROR SERIES,GREY GALAXY - LIGHT ,30,slab,n/a,370.0,485.0
BEAU STONE,MIRROR SERIES,GREY STARLIGHT - DARK ,20,slab,n/a,315.0,420.0
BEAU STONE,MIRROR SERIES,GREY STARLIGHT - DARK ,30,slab,n/a,370.0,485.0
BEAU STONE,MIRROR SERIES,WHITE GALAXY ,20,slab,n/a,315.0,420.0
BEAU STONE,MIRROR SERIES,WHITE GALAXY ,30,slab,n/a,370.0,485.0
BEAU STONE,MIRROR SERIES,WHITE MIRROR,20,slab,n/a,315.0,n/a
BEAU STONE,MIRROR SERIES,WHITE MIRROR,30,slab,n/a,370.0,n/a
BEAU STONE,ICON SERIES,ALMOND,20,slab,n/a,350.0,n/a
BEAU STONE,ICON SERIES,ALMOND,30,slab,n/a,400.0,n/a
BEAU STONE,ICON SERIES,AURA,20,slab,n/a,350.0,n/a
BEAU STONE,ICON SERIES,AURA,30,slab,n/a,400.0,n/a
BEAU STONE,ICON SERIES,CREMA,20,slab,n/a,350.0,n/a
BEAU STONE,ICON SERIES,CREMA,30,slab,n/a,400.0,n/a
BEAU STONE,ICON SERIES,LUNAR,20,slab,n/a,350.0,n/a
BEAU STONE,ICON SERIES,LUNAR,30,slab,n/a,400.0,n/a
BEAU STONE,ICON SERIES,SNOW,20,slab,n/a,350.0,n/a
BEAU STONE,ICON SERIES,SNOW,30,slab,n/a,400.0,n/a
BEAU STONE,GLITTER SERIES,BRILLIANT CREAM,20,slab,n/a,375.0,n/a
BEAU STONE,GLITTER SERIES,BRILLIANT CREAM,30,slab,n/a,420.0,n/a
BEAU STONE,GLITTER SERIES,BRILLIANT GREY - DARK,20,slab,n/a,375.0,n/a
BEAU STONE,GLITTER SERIES,BRILLIANT GREY - DARK,30,slab,n/a,420.0,n/a
BEAU STONE,GLITTER SERIES,CARINA,20,slab,n/a,375.0,n/a
BEAU STONE,GLITTER SERIES,CARINA,30,slab,n/a,420.0,n/a
BEAU STONE,GLITTER SERIES,ICE WHITE  ,20,slab,n/a,375.0,490.0
BEAU STONE,GLITTER SERIES,ICE WHITE  ,30,slab,n/a,420.0,550.0
BEAU STONE,GLITTER SERIES,MIDNIGHT,20,slab,n/a,375.0,n/a
BEAU STONE,GLITTER SERIES,MIDNIGHT,30,slab,n/a,420.0,n/a
BEAU STONE,GLITTER SERIES,TOPAZIO  ,20,slab,n/a,375.0,n/a
BEAU STONE,GLITTER SERIES,TOPAZIO  ,30,slab,n/a,420.0,n/a
BEAU STONE,PLAIN SEIRES ,BARISTA,20,slab,n/a,385.0,n/a
BEAU STONE,PLAIN SEIRES ,BARISTA,30,slab,n/a,435.0,n/a
BEAU STONE,PLAIN SEIRES ,CASPER,20,slab,n/a,385.0,n/a
BEAU STONE,PLAIN SEIRES ,CASPER,30,slab,n/a,435.0,n/a
BEAU STONE,PLAIN SEIRES ,CEMENTO,20,slab,n/a,385.0,n/a
BEAU STONE,PLAIN SEIRES ,CEMENTO,30,slab,n/a,435.0,n/a
BEAU STONE,PLAIN SEIRES ,GRACIO - PLAIN GREY ,20,slab,n/a,385.0,n/a
BEAU STONE,PLAIN SEIRES ,GRACIO - PLAIN GREY ,30,slab,n/a,435.0,n/a
BEAU STONE,PLAIN SEIRES ,PURE WHITE,20,slab,n/a,395.0,n/a
BEAU STONE,PLAIN SEIRES ,PURE WHITE,30,slab,n/a,445.0,n/a
BEAU STONE,PLAIN SEIRES ,RED STARLIGHT,20,slab,n/a,395.0,n/a
BEAU STONE,PLAIN SEIRES ,RED STARLIGHT,30,slab,n/a,445.0,n/a
BEAU STONE,PLAIN SEIRES ,SUPER WHITE ,20,slab,n/a,485.0,n/a
BEAU STONE,PLAIN SEIRES ,SUPER WHITE ,30,slab,n/a,540.0,n/a
BEAU STONE,PLAIN SEIRES ,SUPREME BLACK,20,slab,n/a,395.0,n/a
BEAU STONE,PLAIN SEIRES ,SUPREME BLACK,30,slab,n/a,445.0,n/a
BEAU STONE,METALLIC SERIES,BLACK METALLIC,20,slab,n/a,500.0,n/a
BEAU STONE,METALLIC SERIES,BLACK METALLIC,30,slab,n/a,560.0,n/a
BEAU STONE,METALLIC SERIES,GREY METALLIC,20,slab,n/a,500.0,n/a
BEAU STONE,METALLIC SERIES,GREY METALLIC,30,slab,n/a,560.0,n/a
BEAU STONE,METALLIC SERIES,WHITE METALLIC,20,slab,n/a,500.0,n/a
BEAU STONE,METALLIC SERIES,WHITE METALLIC,30,slab,n/a,560.0,n/a
BEAU STONE,ECO SERIES,AZUL,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,AZUL,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,BIANCO MACAUBAS,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,BIANCO MACAUBAS,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,CALACATTA FUSION GOLD,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,CALACATTA FUSION GOLD,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,CALACATTA GLOW,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,CALACATTA GLOW,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,CALACATTA LEO,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,CALACATTA LEO,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,CALACATTA MAJESTIC,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,CALACATTA MAJESTIC,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,CALACATTA NOVA,20,slab,n/a,475.0,625.0
BEAU STONE,ECO SERIES,CALACATTA NOVA,30,slab,n/a,575.0,750.0
BEAU STONE,ECO SERIES,CALACATTA UNIQUE,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,CALACATTA UNIQUE,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,CALACATTA VIENNA ,20,slab,n/a,475.0,625.0
BEAU STONE,ECO SERIES,CALACATTA VIENNA ,30,slab,n/a,575.0,750.0
BEAU STONE,ECO SERIES,CAPRICORN GOLD,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,CAPRICORN GOLD,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,DAZZLE WHITE,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,DAZZLE WHITE,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,GOLDEN FANTASY,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,GOLDEN FANTASY,30,slab,n/a,575.0,n/a
BEAU STONE,ECO SERIES,MYSTIC GOLD ,20,slab,n/a,475.0,n/a
BEAU STONE,ECO SERIES,MYSTIC GOLD ,30,slab,n/a,575.0,n/a
BEAU STONE,CONTRACT SERIES,CALACATTA AMARILLO,20,slab,n/a,400.0,n/a
BEAU STONE,CONTRACT SERIES,CALACATTA AMARILLO,30,slab,n/a,500.0,n/a
BEAU STONE,CONTRACT SERIES,CALACATTA GOLDENVEIN,20,slab,n/a,400.0,n/a
BEAU STONE,CONTRACT SERIES,CALACATTA GOLDENVEIN,30,slab,n/a,500.0,n/a
BEAU STONE,CONTRACT SERIES,CALACATTA VENATO,20,slab,n/a,400.0,n/a
BEAU STONE,CONTRACT SERIES,CALACATTA VENATO,30,slab,n/a,500.0,n/a
BEAU STONE,CONTRACT SERIES,DESERT SAND,20,slab,n/a,400.0,n/a
BEAU STONE,CONTRACT SERIES,DESERT SAND,30,slab,n/a,500.0,n/a
BEAU STONE,CONTRACT SERIES,HARMONY GOLD,20,slab,n/a,400.0,n/a
BEAU STONE,CONTRACT SERIES,HARMONY GOLD,30,slab,n/a,500.0,n/a
BEAU STONE,CONTRACT SERIES,PANDA WHITE,20,slab,n/a,400.0,525.0
BEAU STONE,CONTRACT SERIES,PANDA WHITE,30,slab,n/a,500.0,660.0
BEAU STONE,OPTIMA SERIES,CASCADE,20,slab,n/a,350.0,n/a
BEAU STONE,OPTIMA SERIES,CASCADE,30,slab,n/a,450.0,n/a
BEAU STONE,OPTIMA SERIES,MERAKI,20,slab,n/a,350.0,n/a
BEAU STONE,OPTIMA SERIES,MERAKI,30,slab,n/a,450.0,n/a
BEAU STONE,OPTIMA SERIES,OCEAN WHITE,20,slab,n/a,350.0,n/a
BEAU STONE,OPTIMA SERIES,OCEAN WHITE,30,slab,n/a,450.0,n/a
BEAU STONE,OPTIMA SERIES,SAVANNA,20,slab,n/a,350.0,n/a
BEAU STONE,OPTIMA SERIES,SAVANNA,30,slab,n/a,450.0,n/a
BEAU STONE,OPTIMA SERIES,SONORAN,20,slab,n/a,350.0,n/a
BEAU STONE,OPTIMA SERIES,SONORAN,30,slab,n/a,450.0,n/a
BEAU STONE,OPTIMA SERIES,VOLCANIC,20,slab,n/a,350.0,n/a
BEAU STONE,OPTIMA SERIES,VOLCANIC,30,slab,n/a,450.0,n/a
BEAU STONE,MARBLE SERIES,APOLLO ,20,slab,n/a,425.0,555.0
BEAU STONE,MARBLE SERIES,APOLLO ,30,slab,n/a,475.0,625.0
BEAU STONE,MARBLE SERIES,BIANCO CARRARA,20,slab,n/a,440.0,n/a
BEAU STONE,MARBLE SERIES,BIANCO CARRARA,30,slab,n/a,500.0,n/a
BEAU STONE,MARBLE SERIES,BIANCO STRATUS,20,slab,n/a,440.0,n/a
BEAU STONE,MARBLE SERIES,BIANCO STRATUS,30,slab,n/a,500.0,n/a
BEAU STONE,MARBLE SERIES,BOTTICINO,20,slab,n/a,440.0,n/a
BEAU STONE,MARBLE SERIES,BOTTICINO,30,slab,n/a,500.0,n/a
BEAU STONE,MARBLE SERIES,CAPRICORN WHITE,20,slab,n/a,400.0,n/a
BEAU STONE,MARBLE SERIES,CAPRICORN WHITE,30,slab,n/a,450.0,n/a
BEAU STONE,MARBLE SERIES,CARRARA QUARTZ,20,slab,n/a,400.0,n/a
BEAU STONE,MARBLE SERIES,CARRARA QUARTZ,30,slab,n/a,450.0,n/a
BEAU STONE,MARBLE SERIES,CASHMERE ,20,slab,n/a,425.0,555.0
BEAU STONE,MARBLE SERIES,CASHMERE ,30,slab,n/a,475.0,625.0
BEAU STONE,MARBLE SERIES,ESTREMOZ,20,slab,n/a,440.0,n/a
BEAU STONE,MARBLE SERIES,ESTREMOZ,30,slab,n/a,500.0,n/a
BEAU STONE,MARBLE SERIES,INDIGO,20,slab,n/a,440.0,n/a
BEAU STONE,MARBLE SERIES,INDIGO,30,slab,n/a,500.0,n/a
BEAU STONE,MARBLE SERIES,ICE BIANCO,20,slab,n/a,485.0,n/a
BEAU STONE,MARBLE SERIES,ICE BIANCO,30,slab,n/a,540.0,n/a
BEAU STONE,MARBLE SERIES,MOCHA,20,slab,n/a,485.0,n/a
BEAU STONE,MARBLE SERIES,MOCHA,30,slab,n/a,540.0,n/a
BEAU STONE,MARBLE SERIES,NOVELLA,20,slab,n/a,440.0,n/a
BEAU STONE,MARBLE SERIES,NOVELLA,30,slab,n/a,500.0,n/a
BEAU STONE,MARBLE SERIES,OBSIDIAN,20,slab,n/a,485.0,n/a
BEAU STONE,MARBLE SERIES,OBSIDIAN,30,slab,n/a,540.0,n/a
BEAU STONE,MARBLE SERIES,ORGANIC WHITE,20,slab,n/a,485.0,n/a
BEAU STONE,MARBLE SERIES,ORGANIC WHITE,30,slab,n/a,540.0,n/a
BEAU STONE,MARBLE SERIES,RAYON,20,slab,n/a,485.0,n/a
BEAU STONE,MARBLE SERIES,RAYON,30,slab,n/a,540.0,n/a
BEAU STONE,MARBLE SERIES,VENATINO,20,slab,n/a,460.0,n/a
BEAU STONE,MARBLE SERIES,VENATINO,30,slab,n/a,510.0,n/a
BEAU STONE,CALACATTA SERIES,ALASKA,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,ALASKA,30,slab,n/a,665.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA CORAL,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA CORAL,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA CORCHIA ,20,slab,n/a,615.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA CORCHIA ,30,slab,n/a,690.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA CORTINA,20,slab,n/a,620.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA CORTINA,30,slab,n/a,690.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA EMERALD,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA EMERALD,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA GOLD,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA GOLD,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA ORO,20,slab,n/a,625.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA ORO,30,slab,n/a,700.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA REGAL,20,slab,n/a,625.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA REGAL,30,slab,n/a,700.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA ROSE GOLD,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA ROSE GOLD,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA STORM,20,slab,n/a,625.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA STORM,30,slab,n/a,700.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA TAURAUS ,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA TAURAUS ,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA VERDE,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALACATTA VERDE,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,CALDIA,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,CALDIA,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,ECLIPSE,20,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,ECLIPSE,30,slab,n/a,720.0,n/a
BEAU STONE,CALACATTA SERIES,EVEREST GOLD,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,EVEREST GOLD,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,GREEN ALPI,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,GREEN ALPI,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,MAGMA,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,MAGMA,30,slab,n/a,665.0,n/a
BEAU STONE,CALACATTA SERIES,MALDIVES,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,MALDIVES,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,MONACO,20,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,MONACO,30,slab,n/a,740.0,n/a
BEAU STONE,CALACATTA SERIES,MOONROCK,20,slab,n/a,740.0,n/a
BEAU STONE,CALACATTA SERIES,MOONROCK,30,slab,n/a,845.0,n/a
BEAU STONE,CALACATTA SERIES,NERO MARQUINA,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,NERO MARQUINA,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,PALAZZO,20,slab,n/a,475.0,n/a
BEAU STONE,CALACATTA SERIES,PALAZZO,30,slab,n/a,575.0,n/a
BEAU STONE,CALACATTA SERIES,PLUTO,20,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,PLUTO,30,slab,n/a,715.0,n/a
BEAU STONE,CALACATTA SERIES,SAHARA NOIR,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,SAHARA NOIR,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,TAJ MAHAL,20,slab,n/a,640.0,835.0
BEAU STONE,CALACATTA SERIES,TAJ MAHAL,30,slab,n/a,720.0,940.0
BEAU STONE,CALACATTA SERIES,THUNDER GOLD,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,THUNDER GOLD,30,slab,n/a,640.0,n/a
BEAU STONE,CALACATTA SERIES,THUNDER GREY,20,slab,n/a,590.0,n/a
BEAU STONE,CALACATTA SERIES,THUNDER GREY,30,slab,n/a,640.0,n/a
BEAU STONE,ZERO SILICA,ALPINE,20,slab,n/a,640.0,n/a
BEAU STONE,ZERO SILICA,ALPINE,30,slab,n/a,740.0,n/a
BEAU STONE,ZERO SILICA,ARCTIC,20,slab,n/a,640.0,n/a
BEAU STONE,ZERO SILICA,ARCTIC,30,slab,n/a,740.0,n/a
BEAU STONE,ZERO SILICA,OLYMPUS WHITE,20,slab,n/a,640.0,n/a
BEAU STONE,ZERO SILICA,OLYMPUS WHITE,30,slab,n/a,740.0,n/a
BEAU STONE,ZERO SILICA,OYSTER BAY,20,slab,n/a,640.0,n/a
BEAU STONE,ZERO SILICA,OYSTER BAY,30,slab,n/a,740.0,n/a
BEAU STONE,ZERO SILICA,RADIANCE,20,slab,n/a,640.0,n/a
BEAU STONE,ZERO SILICA,RADIANCE,30,slab,n/a,740.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA AURELIA,20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA AURELIA,30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA IMPERIAL,20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA IMPERIAL,30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA MINERVA,20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA MINERVA,30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA OCTAVIO,20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,CALCATTA OCTAVIO,30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,HOXTON (MATT FINISH),20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,HOXTON (MATT FINISH),30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,ISLINGTON (MATT FINISH),20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,ISLINGTON (MATT FINISH),30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,MYSTIC ISLAND ,20,slab,n/a,n/a,n/a
BEAU STONE,KARMA SERIES,MYSTIC ISLAND ,30,slab,n/a,615.0,n/a
BEAU STONE,KARMA SERIES,PIETRA GRIGIO,20,slab,n/a,540.0,n/a
BEAU STONE,KARMA SERIES,PIETRA GRIGIO,30,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,ARABESQUE,20,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,ARABESQUE,30,slab,n/a,690.0,n/a
BEAU STONE,PIXEL SERIES,BRECCIA,20,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,BRECCIA,30,slab,n/a,690.0,n/a
BEAU STONE,PIXEL SERIES,ETERNAL,20,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,ETERNAL,30,slab,n/a,690.0,n/a
BEAU STONE,PIXEL SERIES,GRIGIO,20,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,GRIGIO,30,slab,n/a,690.0,n/a
BEAU STONE,PIXEL SERIES,MONT BLANC,20,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,MONT BLANC,30,slab,n/a,690.0,n/a
BEAU STONE,PIXEL SERIES,SIENNA,20,slab,n/a,615.0,n/a
BEAU STONE,PIXEL SERIES,SIENNA,30,slab,n/a,690.0,n/a

`;

let rows = [];
let colours = [];
let seriesList = [];
let priceLists = [];

const el = (id) => document.getElementById(id);

const statusEl = el("status");

const colourInput = el("colourInput");
const colourSuggestEl = el("colourSuggest");

const thicknessSelect = el("thicknessSelect");
const priceListSelect = el("priceListSelect");
const modeSelect = el("modeSelect");
const slabSizeSelect = el("slabSizeSelect");

const clearBtn = el("clearBtn");
const resultsCount = el("resultsCount");
const resultsList = el("resultsList");

const seriesInput = el("seriesInput");
const seriesSuggestEl = el("seriesSuggest");
const seriesCount = el("seriesCount");
const seriesListEl = el("seriesList");
const browseClearBtn = el("browseClearBtn");

function norm(s) { return (s ?? "").toString().trim(); }
function normLower(s) { return norm(s).toLowerCase(); }
function toNumber(s) { const n = Number((s ?? "").toString().trim()); return Number.isFinite(n) ? n : null; }

function money(n){
  if (n === null || n === undefined) return "";
  const rounded = Math.round(n);
  return "£ " + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function escapeHtml(s){
  return s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}

function splitCSVLine(line){
  const res = [];
  let cur = "";
  let inQ = false;
  for (let i=0;i<line.length;i++){
    const c = line[i];
    if (c === '"'){
      if (inQ && line[i+1] === '"'){ cur += '"'; i++; }
      else inQ = !inQ;
      continue;
    }
    if (c === "," && !inQ){ res.push(cur); cur=""; continue; }
    cur += c;
  }
  res.push(cur);
  return res;
}

function parseCSV(text){
  const lines = text.replace(/\r\n/g,"\n").replace(/\r/g,"\n").split("\n").filter(l => l.length);
  if (!lines.length) return [];
  const headers = splitCSVLine(lines[0]).map(h => norm(h));
  const out = [];
  for (let i=1;i<lines.length;i++){
    const parts = splitCSVLine(lines[i]);
    if (!parts.length) continue;
    const obj = {};
    for (let j=0;j<headers.length;j++) obj[headers[j]] = parts[j] ?? "";
    out.push(obj);
  }
  return out;
}

function buildLookups(){
  rows = rows.map(r => ({
    price_list_name: norm(r.price_list_name),
    series_name: norm(r.series_name),
    colour_name: norm(r.colour_name),
    thickness_mm: toNumber(r.thickness_mm),
    price_mode: normLower(r.price_mode),
    price_per_sqm: toNumber(r.price_per_sqm),
    price_jumbo_per_slab: toNumber(r.price_jumbo_per_slab),
    price_superjumbo_per_slab: toNumber(r.price_superjumbo_per_slab),
  })).filter(r => r.colour_name && r.series_name && r.price_list_name && r.thickness_mm !== null && r.price_mode);

  colours = Array.from(new Set(rows.map(r => r.colour_name)))
    .sort((a,b)=>a.localeCompare(b, undefined, {sensitivity:"base"}));

  seriesList = Array.from(new Set(rows.map(r => r.series_name)))
    .sort((a,b)=>a.localeCompare(b, undefined, {sensitivity:"base"}));

  priceLists = Array.from(new Set(rows.map(r => r.price_list_name)))
    .sort((a,b)=>a.localeCompare(b, undefined, {sensitivity:"base"}));

  for (const pl of priceLists){
    const opt = document.createElement("option");
    opt.value = pl;
    opt.textContent = pl;
    priceListSelect.appendChild(opt);
  }
}

function rankList(list, query){
  const q = normLower(query);
  if (!q) return list.slice(0, 120);
  const starts = [], contains = [];
  for (const item of list){
    const il = item.toLowerCase();
    if (il.startsWith(q)) starts.push(item);
    else if (il.includes(q)) contains.push(item);
  }
  return starts.concat(contains).slice(0, 120);
}

function openSuggest(containerEl, items, query, onPick){
  containerEl.innerHTML = "";
  if (!items.length){ containerEl.classList.remove("open"); return; }
  for (const name of items){
    const div = document.createElement("div");
    div.className = "suggest-item";
    const q = norm(query);
    if (q){
      const idx = name.toLowerCase().indexOf(q.toLowerCase());
      if (idx >= 0){
        const before = name.slice(0, idx);
        const mid = name.slice(idx, idx + q.length);
        const after = name.slice(idx + q.length);
        div.innerHTML = `${escapeHtml(before)}<strong>${escapeHtml(mid)}</strong>${escapeHtml(after)}`;
      } else div.textContent = name;
    } else div.textContent = name;
    div.addEventListener("click", () => onPick(name));
    containerEl.appendChild(div);
  }
  containerEl.classList.add("open");
}

function closeSuggestDelayed(containerEl){ setTimeout(()=>containerEl.classList.remove("open"), 150); }

function addTip(targetEl, text){
  targetEl.innerHTML = "";
  const row = document.createElement("div");
  row.className = "result-row";
  row.style.cursor = "default";
  row.innerHTML = `<div class="result-top">Note</div><div class="result-main">${escapeHtml(text)}</div>`;
  targetEl.appendChild(row);
}

function refreshThicknessOptions(){
  const colour = norm(colourInput.value);
  const pl = priceListSelect.value;

  thicknessSelect.innerHTML = `<option value="">Select…</option>`;
  thicknessSelect.disabled = true;

  if (!colour) return;

  let filtered = rows.filter(r => r.colour_name.localeCompare(colour, undefined, {sensitivity:"base"}) === 0);
  if (pl !== "__ALL__") filtered = filtered.filter(r => r.price_list_name.localeCompare(pl, undefined, {sensitivity:"base"}) === 0);

  const vals = Array.from(new Set(filtered.map(r => r.thickness_mm))).sort((a,b)=>a-b);
  for (const v of vals){
    const opt = document.createElement("option");
    opt.value = String(v);
    opt.textContent = `${v} mm`;
    thicknessSelect.appendChild(opt);
  }
  thicknessSelect.disabled = vals.length === 0;
}

function getSelectedThickness(){
  const t = norm(thicknessSelect.value);
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function refreshPriceResults(){
  const colour = norm(colourInput.value);
  const thickness = getSelectedThickness();
  const pl = priceListSelect.value;
  const mode = normLower(modeSelect.value);
  const slabSize = normLower(slabSizeSelect.value);

  slabSizeSelect.disabled = mode !== "slab";

  if (!colour){ resultsCount.textContent = "—"; addTip(resultsList, "Pick a colour (or browse series below)."); return; }
  if (thickness === null){ resultsCount.textContent = "—"; addTip(resultsList, "Pick a thickness."); return; }

  let filtered = rows.filter(r =>
    r.colour_name.localeCompare(colour, undefined, {sensitivity:"base"}) === 0 &&
    r.thickness_mm === thickness &&
    r.price_mode === mode
  );
  if (pl !== "__ALL__") filtered = filtered.filter(r => r.price_list_name.localeCompare(pl, undefined, {sensitivity:"base"}) === 0);

  filtered = filtered.map(r => {
    let price = null;
    let modeLabel = (mode === "sqm") ? "Per m²" : "Per slab";
    let sizeLabel = "";
    if (mode === "sqm") price = r.price_per_sqm;
    else {
      if (slabSize === "superjumbo"){ price = r.price_superjumbo_per_slab; sizeLabel="Superjumbo"; }
      else { price = r.price_jumbo_per_slab; sizeLabel="Jumbo"; }
    }
    return {...r, _price: price, _modeLabel: modeLabel, _sizeLabel: sizeLabel};
  }).filter(r => r._price !== null);

  filtered.sort((a,b)=>{
    const plc = a.price_list_name.localeCompare(b.price_list_name, undefined, {sensitivity:"base"});
    if (plc) return plc;
    const sc = a.series_name.localeCompare(b.series_name, undefined, {sensitivity:"base"});
    if (sc) return sc;
    return a.colour_name.localeCompare(b.colour_name, undefined, {sensitivity:"base"});
  });

  resultsCount.textContent = `${filtered.length} match${filtered.length===1?"":"es"}`;

  if (!filtered.length){ addTip(resultsList, "No price available for this combination."); return; }

  resultsList.innerHTML = "";
  for (const r of filtered){
    const row = document.createElement("div");
    row.className = "result-row";
    row.style.cursor = "default";

    const top = document.createElement("div");
    top.className = "result-top";
    top.textContent = `${r.price_list_name} — ${r.series_name} — ${r.colour_name} — ${r.thickness_mm} mm`;

    const main = document.createElement("div");
    main.className = "result-main";
    main.textContent = money(r._price);

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = r._modeLabel + (r.price_mode==="slab" ? ` — ${r._sizeLabel}` : "");
    main.appendChild(badge);

    row.appendChild(top);
    row.appendChild(main);
    resultsList.appendChild(row);
  }
}

function renderSeriesColours(){
  const series = norm(seriesInput.value);
  if (!series){ seriesCount.textContent = "—"; addTip(seriesListEl, "Type a series and select it."); return; }

  const filtered = rows.filter(r => r.series_name.localeCompare(series, undefined, {sensitivity:"base"}) === 0);
  const list = Array.from(new Set(filtered.map(r => r.colour_name)))
    .sort((a,b)=>a.localeCompare(b, undefined, {sensitivity:"base"}));

  seriesCount.textContent = `${list.length} colour${list.length===1?"":"s"}`;

  if (!list.length){ addTip(seriesListEl, "No colours found for this series."); return; }

  seriesListEl.innerHTML = "";
  for (const c of list){
    const row = document.createElement("div");
    row.className = "result-row";

    const top = document.createElement("div");
    top.className = "result-top";
    top.textContent = series;

    const main = document.createElement("div");
    main.className = "result-main";
    main.textContent = c;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "Tap for price";
    main.appendChild(badge);

    row.appendChild(top);
    row.appendChild(main);

    row.addEventListener("click", () => {
      colourInput.value = c;
      colourSuggestEl.classList.remove("open");
      refreshThicknessOptions();
      window.scrollTo({ top: 0, behavior: "smooth" });
      refreshPriceResults();
    });

    seriesListEl.appendChild(row);
  }
}

function clearPriceSearch(){
  colourInput.value = "";
  colourSuggestEl.classList.remove("open");
  thicknessSelect.innerHTML = `<option value="">Select…</option>`;
  thicknessSelect.disabled = true;
  resultsCount.textContent = "—";
  addTip(resultsList, "Pick a colour (or browse series below).");
}

function clearAll(){
  priceListSelect.value = "__ALL__";
  modeSelect.value = "sqm";
  slabSizeSelect.value = "jumbo";
  clearPriceSearch();
}

function clearSeriesBrowse(){
  seriesInput.value = "";
  seriesSuggestEl.classList.remove("open");
  seriesCount.textContent = "—";
  addTip(seriesListEl, "Type a series and select it.");
}

function init(){
  statusEl.textContent = "Loading price list…";
  rows = parseCSV(EMBEDDED_CSV);
  buildLookups();
  statusEl.textContent = `Loaded ${rows.length} rows`;

  // Register SW only on http(s)
  try {
    if (location.protocol === "http:" || location.protocol === "https:") {
      if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
    }
  } catch(e){}

  // Colour suggest
  colourInput.addEventListener("input", () => {
    const q = colourInput.value;
    openSuggest(colourSuggestEl, rankList(colours, q), q, (name) => {
      colourInput.value = name;
      colourSuggestEl.classList.remove("open");
      refreshThicknessOptions();
      refreshPriceResults();
    });
    thicknessSelect.value = "";
    refreshThicknessOptions();
    refreshPriceResults();
  });
  colourInput.addEventListener("focus", () => {
    const q = colourInput.value;
    openSuggest(colourSuggestEl, rankList(colours, q), q, (name) => {
      colourInput.value = name;
      colourSuggestEl.classList.remove("open");
      refreshThicknessOptions();
      refreshPriceResults();
    });
  });
  colourInput.addEventListener("blur", () => closeSuggestDelayed(colourSuggestEl));

  // Series suggest
  seriesInput.addEventListener("input", () => {
    const q = seriesInput.value;
    openSuggest(seriesSuggestEl, rankList(seriesList, q), q, (name) => {
      seriesInput.value = name;
      seriesSuggestEl.classList.remove("open");
      renderSeriesColours();
    });
  });
  seriesInput.addEventListener("focus", () => {
    const q = seriesInput.value;
    openSuggest(seriesSuggestEl, rankList(seriesList, q), q, (name) => {
      seriesInput.value = name;
      seriesSuggestEl.classList.remove("open");
      renderSeriesColours();
    });
  });
  seriesInput.addEventListener("blur", () => closeSuggestDelayed(seriesSuggestEl));

  // Filters
  priceListSelect.addEventListener("change", () => {
    thicknessSelect.value = "";
    refreshThicknessOptions();
    refreshPriceResults();
  });
  thicknessSelect.addEventListener("change", refreshPriceResults);
  modeSelect.addEventListener("change", refreshPriceResults);
  slabSizeSelect.addEventListener("change", refreshPriceResults);

  clearBtn.addEventListener("click", clearAll);
  browseClearBtn.addEventListener("click", clearSeriesBrowse);

  // Initial
  addTip(resultsList, "Pick a colour (or browse series below).");
  addTip(seriesListEl, "Type a series and select it.");
}

init();
