let quizData = [
  /*{
    commonName: '',
    acceptableNames: [],
    similarTrees: ['',''],
    latinName: '',
    rootWords: '',
    rootTranslation: '',
    latinNameTranslation: '',
    week: 0,
  }*/
  /*Box Elder*/{
    commonName: 'Box Elder',
    acceptableNames: [],
    similarTrees: ['Green Ash','White Ash','Silver Maple'],
    latinName: 'Aceraceae Acer negundo',
    rootWords: 'ācer ācer negundo',
    rootTranslation: 'maple maple chaste-tree',
    latinNameTranslation: 'maple with chaste-tree-like leaves',
    week: 2,
  },
  /*Japanese Maple*/{
    commonName: 'Japanese Maple',
    acceptableNames: [],
    similarTrees: ['Red Maple','Sugar Maple','Silver Maple'],
    latinName: 'Aceraceae Acer palmatum',
    rootWords: 'ācer ācer palmātus',
    rootTranslation: 'maple maple hand-shaped',
    latinNameTranslation: 'hand-shaped maple',
    week: 11,
  },
  /*Striped Maple*/{
    commonName: 'Striped Maple',
    acceptableNames: [],
    similarTrees: ['Red Maple','Sugar Maple','Mapleleaf Viburnum'],
    latinName: 'Aceraceae Acer pensylvanicum',
    rootWords: 'ācer ācer Pennsylvānicus',
    rootTranslation: 'maple maple Pennsylvania-of',
    latinNameTranslation: 'maple of Pennsylvania',
    week: 10,
  },
  /*Norway Maple*/{
    commonName: 'Norway Maple',
    acceptableNames: [],
    similarTrees: ['Sugar Maple','American Sycamore','Red Maple'],
    latinName: 'Aceraceae Acer platanoides',
    rootWords: 'ācer ācer platanoeidḗs',
    rootTranslation: 'maple maple plane-tree-like',
    latinNameTranslation: 'plane-tree-like maple',
    week: 2,
  },
  /*Red Maple*/{
    commonName: 'Red Maple',
    acceptableNames: [],
    similarTrees: ['Silver Maple','Sugar Maple','Striped Maple'],
    latinName: 'Aceraceae Acer rubrum',
    rootWords: 'ācer ācer rubrum',
    rootTranslation: 'maple maple red',
    latinNameTranslation: 'red maple',
    week: 1,
  },
  /*Silver Maple*/{
    commonName: 'Silver Maple',
    acceptableNames: [],
    similarTrees: ['Red Maple','Japanese Maple'],
    latinName: 'Aceraceae Acer saccharinum',
    rootWords: 'ācer ācer sakkharínos',
    rootTranslation: 'maple maple sugary',
    latinNameTranslation: 'sugary maple',
    week: 2,
  },
  /*Sugar Maple*/{
    commonName: 'Sugar Maple',
    acceptableNames: [],
    similarTrees: ['Norway Maple','American Sycamore','Red Maple'],
    latinName: 'Aceraceae Acer saccharum',
    rootWords: 'ācer ācer sákkharon',
    rootTranslation: 'maple maple sugar',
    latinNameTranslation: 'sugar maple',
    week: 1,
  },
  /*Shining Sumac*/{
    commonName: 'Shining Sumac',
    acceptableNames: ['Winged Sumac'],
    similarTrees: ['Staghorn Sumac','Tree-of-Heaven','Black Walnut'],
    latinName: 'Anacardiaceae Rhus copallinum',
    rootWords: 'aná-kardía rhûs copal-īnum',
    rootTranslation: 'like-heart sumac resin-like',
    latinNameTranslation: 'resin-like sumac',
    week: 9,
  },
  /*Staghorn Sumac*/{
    commonName: 'Staghorn Sumac',
    acceptableNames: [],
    similarTrees: ['Shining Sumac','Tree-of-Heaven','Black Walnut'],
    latinName: 'Anacardiaceae Rhus typhina',
    rootWords: 'aná-kardía rhûs týphē-īna',
    rootTranslation: 'like-heart sumac cattail-like',
    latinNameTranslation: 'cattail-like sumac',
    week: 9,
  },
  /*Poison-Ivy*/{
    commonName: 'Poison-Ivy',
    acceptableNames: [],
    similarTrees: ['Box Elder','Virginia Creeper','Bittersweet'],
    latinName: 'Anacardiaceae Toxicodendron radicans',
    rootWords: 'aná-kardía toxikón déndron rādīcāns',
    rootTranslation: 'like-heart poison tree rooting',
    latinNameTranslation: 'poison tree that roots as it climbs',
    week: 1,
  },
  /*Pawpaw*/{
    commonName: 'Pawpaw',
    acceptableNames: [],
    similarTrees: ['Cucumber Tree','Southern Magnolia','Sassafras'],
    latinName: 'Annonaceae Asimina triloba',
    rootWords: 'annōna asimina tri-lobos',
    rootTranslation: 'yearly-harvest pawpaw three-lobed',
    latinNameTranslation: 'three-lobed pawpaw',
    week: 2,
  },
  /*American Holly*/{
    commonName: 'American Holly',
    acceptableNames: ['Holly'],
    similarTrees: ['Southern Magnolia','Mountain Laurel','Great Rhododendron'],
    latinName: 'Aquifoliaceae Ilex opaca',
    rootWords: 'acus-folium īlex opācus',
    rootTranslation: 'needle-leaf holm-oak shaded',
    latinNameTranslation: 'shaded holly',
    week: 11,
  },
  /*Hazel Alder*/{
    commonName: 'Hazel Alder',
    acceptableNames: [],
    similarTrees: ['Silky Dogwood','Hornbeam','Eastern Hophornbeam'],
    latinName: 'Betulaceae Alnus serrulata',
    rootWords: 'betula alnus serrulātus',
    rootTranslation: 'birch alder finely-saw-toothed',
    latinNameTranslation: 'finely saw-toothed alder',
    week: 8,
  },
  /*Yellow Birch*/{
    commonName: 'Yellow Birch',
    acceptableNames: [],
    similarTrees: ['Sweet Birch','River Birch','Hornbeam'],
    latinName: 'Betulaceae Betula alleghaniensis',
    rootWords: 'betula betula Alleghany-ēnsis',
    rootTranslation: 'birch birch Allegheny-from',
    latinNameTranslation: 'birch from the Alleghenies',
    week: 9,
  },
  /*Sweet Birch*/{
    commonName: 'Sweet Birch',
    acceptableNames: [],
    similarTrees: ['Yellow Birch','River Birch','Paper Birch'],
    latinName: 'Betulaceae Betula lenta',
    rootWords: 'betula betula lentus',
    rootTranslation: 'birch birch flexible',
    latinNameTranslation: 'flexible birch',
    week: 3,
  },
  /*River Birch*/{
    commonName: 'River Birch',
    acceptableNames: [],
    similarTrees: ['Sweet Birch','Gray Birch','Paper Birch'],
    latinName: 'Betulaceae Betula nigra',
    rootWords: 'betula betula nigra',
    rootTranslation: 'birch birch black',
    latinNameTranslation: 'black birch',
    week: 3,
  },
  /*Paper Birch*/{
    commonName: 'Paper Birch',
    acceptableNames: [],
    similarTrees: ['Gray Birch','River Birch','Yellow Birch'],
    latinName: 'Betulaceae Betula papyrifera',
    rootWords: 'betula betula pāpȳrus-fer',
    rootTranslation: 'birch birch paper-bearing',
    latinNameTranslation: 'paper-bearing birch',
    week: 5,
  },
  /*Gray Birch*/{
    commonName: 'Gray Birch',
    acceptableNames: [],
    similarTrees: ['Paper Birch','River Birch','Sweet Birch'],
    latinName: 'Betulaceae Betula populifolia',
    rootWords: 'betula betula populus-folium',
    rootTranslation: 'birch birch poplar-leaf',
    latinNameTranslation: 'poplar-leaved birch',
    week: 5,
  },
  /*Hornbeam*/{
    commonName: 'Hornbeam',
    acceptableNames: [],
    similarTrees: ['Eastern Hophornbeam','American Elm','Hazel Alder'],
    latinName: 'Betulaceae Carpinus caroliniana',
    rootWords: 'betula carpinus Carolīna-ēnsis',
    rootTranslation: 'birch hornbeam Carolina-of',
    latinNameTranslation: 'hornbeam of Carolina',
    week: 5,
  },
  /*Eastern Hophornbeam*/{
    commonName: 'Eastern Hophornbeam',
    acceptableNames: ['Hophornbeam'],
    similarTrees: ['Hornbeam','American Elm','Sweet Birch'],
    latinName: 'Betulaceae Ostrya virginiana',
    rootWords: 'betula óstrya Virginia-ēna',
    rootTranslation: 'birch bone-tree Virginia-of',
    latinNameTranslation: 'bone-hard tree of Virginia',
    week: 4,
  },
  /*Northern Catalpa*/{
    commonName: 'Northern Catalpa',
    acceptableNames: ['Catalpa'],
    similarTrees: ['Royal Paulownia','American Basswood','Eastern Redbud'],
    latinName: 'Bignoniaceae Catalpa speciosa',
    rootWords: 'Bignon catalpa speciōsus',
    rootTranslation: 'Bignon catalpa showy',
    latinNameTranslation: 'showy catalpa',
    week: 5,
  },
  /*Japanese Honeysuckle*/{
    commonName: 'Japanese Honeysuckle',
    acceptableNames: [],
    similarTrees: ['Amur Honeysuckle','Privet','Bittersweet'],
    latinName: 'Caprifoliaceae Lonicera japonica',
    rootWords: 'caper-folium Lonicer-a Iapōn-ica',
    rootTranslation: 'goat-leaf Lonitzer-ish Japan-of',
    latinNameTranslation: 'Lonitzer\'s plant of Japan',
    week: 13,
  },
  /*Amur Honeysuckle*/{
    commonName: 'Amur Honeysuckle',
    acceptableNames: [],
    similarTrees: ['Japanese Honeysuckle','Privet','Autumn-Olive'],
    latinName: 'Caprifoliaceae Lonicera maackii',
    rootWords: 'caper-folium Lonicer-a Maack-ii',
    rootTranslation: 'goat-leaf Lonitzer-ish Maack-of',
    latinNameTranslation: 'Lonitzer\'s plant of Maack',
    week: 13,
  },
  /*American Elderberry*/{
    commonName: 'American Elderberry',
    acceptableNames: ['Elderberry'],
    similarTrees: ['Box Elder','Black Walnut','White Ash'],
    latinName: 'Caprifoliaceae Sambucus nigra',
    rootWords: 'caper-folium sambūcus nigra',
    rootTranslation: 'goat-leaf elder black',
    latinNameTranslation: 'black elder',
    week: 12,
  },
  /*Mapleleaf Viburnum*/{
    commonName: 'Mapleleaf Viburnum',
    acceptableNames: [],
    similarTrees: ['Striped Maple','Red Maple','Blackhaw'],
    latinName: 'Caprifoliaceae Viburnum acerifolium',
    rootWords: 'caper-folium vīburnum acer-folium',
    rootTranslation: 'goat-leaf wayfaring-tree maple-leaf',
    latinNameTranslation: 'maple-leaved viburnum',
    week: 12,
  },
  /*Blackhaw*/{
    commonName: 'Blackhaw',
    acceptableNames: [],
    similarTrees: ['Mapleleaf Viburnum','Callery Pear','Silky Dogwood'],
    latinName: 'Caprifoliaceae Viburnum prunifolium',
    rootWords: 'caper-folium vīburnum prūnus-folium',
    rootTranslation: 'goat-leaf wayfaring-tree plum-leaf',
    latinNameTranslation: 'plum-leaved viburnum',
    week: 4,
  },
  /*Bittersweet*/{
    commonName: 'Bittersweet',
    acceptableNames: [],
    similarTrees: ['Common Greenbrier','Poison-Ivy','Virginia Creeper'],
    latinName: 'Celastraceae Celastrus scandens',
    rootWords: 'kélastros kélastros scandēns',
    rootTranslation: 'late-season late-season climbing',
    latinNameTranslation: 'climbing late-season tree',
    week: 13,
  },
  /*Alternate-Leaf Dogwood*/{
    commonName: 'Alternate-Leaf Dogwood',
    acceptableNames: [],
    similarTrees: ['Silky Dogwood','Flowering Dogwood','Kousa Dogwood'],
    latinName: 'Cornaceae Cornus alternifolia',
    rootWords: 'cornus cornus alternus-folium',
    rootTranslation: 'horn horn alternate-leaf',
    latinNameTranslation: 'horn-wood with alternate leaves',
    week: 9,
  },
  /*Silky Dogwood*/{
    commonName: 'Silky Dogwood',
    acceptableNames: [],
    similarTrees: ['Alternate-Leaf Dogwood','Flowering Dogwood','Kousa Dogwood'],
    latinName: 'Cornaceae Cornus amomum',
    rootWords: 'cornus cornus ámōmon',
    rootTranslation: 'horn horn spice-plant',
    latinNameTranslation: 'horn-wood spice-plant',
    week: 8,
  },
  /*Flowering Dogwood*/{
    commonName: 'Flowering Dogwood',
    acceptableNames: [],
    similarTrees: ['Kousa Dogwood','Silky Dogwood','Alternate-Leaf Dogwood'],
    latinName: 'Cornaceae Cornus florida',
    rootWords: 'cornus cornus flōridus',
    rootTranslation: 'horn horn flowering',
    latinNameTranslation: 'flowering horn-wood',
    week: 1,
  },
  /*Kousa Dogwood*/{
    commonName: 'Kousa Dogwood',
    acceptableNames: [],
    similarTrees: ['Flowering Dogwood','Silky Dogwood','Alternate-Leaf Dogwood'],
    latinName: 'Cornaceae Cornus kousa',
    rootWords: 'cornus cornus kōsa',
    rootTranslation: 'horn horn kousa',
    latinNameTranslation: 'kousa horn-wood',
    week: 6,
  },
  /*Blackgum*/{
    commonName: 'Blackgum',
    acceptableNames: [],
    similarTrees: ['Common Persimmon','Flowering Dogwood','Sourwood'],
    latinName: 'Cornaceae Nyssa sylvatica',
    rootWords: 'cornus Nýssa silvāticus',
    rootTranslation: 'horn water-nymph of-the-woods',
    latinNameTranslation: 'woodland water-nymph tree',
    week: 2,
  },
  /*Common Persimmon*/{
    commonName: 'Common Persimmon',
    acceptableNames: ['Persimmon'],
    similarTrees: ['Blackgum','Sourwood','Flowering Dogwood'],
    latinName: 'Ebenaceae Diospyros virginiana',
    rootWords: 'ébenos Diós pyrós Virginia-ēna',
    rootTranslation: 'ebony Zeus\'s wheat Virginia-of',
    latinNameTranslation: 'Virginia\'s fruit of the gods',
    week: 5,
  },
  /*Autumn-Olive*/{
    commonName: 'Autumn-Olive',
    acceptableNames: [],
    similarTrees: ['Privet','Amur Honeysuckle','Black Willow'],
    latinName: 'Elaegnaceae Elaeagnus umbellata',
    rootWords: 'elaía-ágnos elaía-ágnos umbellātus',
    rootTranslation: 'olive-chaste tree olive-chaste tree umbrella-like',
    latinNameTranslation: 'umbrella-clustered olive-chaste tree',
    week: 12,
  },
  /*Trailing Arbutus*/{
    commonName: 'Trailing Arbutus',
    acceptableNames: [],
    similarTrees: ['Teaberry','Mountain Laurel','Partrige Berry'],
    latinName: 'Ericaceae Epigaea repens',
    rootWords: 'ereíkē epí-gaîa rēpēns',
    rootTranslation: 'heather upon-earth creeping',
    latinNameTranslation: 'creeping upon the earth',
    week: 12,
  },
  /*Teaberry*/{
    commonName: 'Teaberry',
    acceptableNames: [],
    similarTrees: ['Trailing Arbutus','Partrige Berry','Mountain Laurel'],
    latinName: 'Ericaceae Gaultheria procumbens',
    rootWords: 'ereíkē Gaulthér-ia prōcumbēns',
    rootTranslation: 'heather Gaultier-plant trailing',
    latinNameTranslation: 'Gaultier\'s trailing plant',
    week: 12,
  },
  /*Mountain Laurel*/{
    commonName: 'Mountain Laurel',
    acceptableNames: [],
    similarTrees: ['Great Rhododendron','American Holly','Teaberry'],
    latinName: 'Ericaceae Kalmia latifolia',
    rootWords: 'ereíkē Kalm-ia lātus-folium',
    rootTranslation: 'heather Kalm-plant wide-leaf',
    latinNameTranslation: 'Kalm\'s wide-leaved plant',
    week: 8,
  },
  /*Sourwood*/{
    commonName: 'Sourwood',
    acceptableNames: [],
    similarTrees: ['Common Persimmon','Blackgum','Black Cherry'],
    latinName: 'Ericaceae Oxydendrum arboreum',
    rootWords: 'ereíkē oxý-déndron arboreus',
    rootTranslation: 'heather sour-tree tree-like',
    latinNameTranslation: 'sour tree-like tree',
    week: 8,
  },
  /*Flame Azalea*/{
    commonName: 'Flame Azalea',
    acceptableNames: [],
    similarTrees: ['Great Rhododendron','Low Bush Blueberry','Mountain Laurel'],
    latinName: 'Ericaceae Rhododendron calendulaceum',
    rootWords: 'ereíkē rhódon-déndron calendula-āceum',
    rootTranslation: 'heather rose-tree marigold-like',
    latinNameTranslation: 'marigold-colored rose-tree',
    week: 8,
  },
  /*Great Rhododendron*/{
    commonName: 'Great Rhododendron',
    acceptableNames: ['Rhododendron'],
    similarTrees: ['Mountain Laurel','Flame Azalea','Southern Magnolia'],
    latinName: 'Ericaceae Rhododendron maximum',
    rootWords: 'ereíkē rhódon-déndron maximum',
    rootTranslation: 'heather rose-tree greatest',
    latinNameTranslation: 'greatest rose-tree',
    week: 6,
  },
  /*Low Bush Blueberry*/{
    commonName: 'Low Bush Blueberry',
    acceptableNames: ['Blueberry'],
    similarTrees: ['Flame Azalea','Teaberry','Partrige Berry'],
    latinName: 'Ericaceae Vaccinium pallidum',
    rootWords: 'ereíkē vaccīnium pallidus',
    rootTranslation: 'heather blueberry pale',
    latinNameTranslation: 'pale blueberry',
    week: 8,
  },
  /*Eastern Redbud*/{
    commonName: 'Eastern Redbud',
    acceptableNames: ['Redbud'],
    similarTrees: ['Northern Catalpa','Royal Paulownia','American Basswood'],
    latinName: 'Fabaceae Cercis canadensis',
    rootWords: 'faba kerkís Canada-ēnsis',
    rootTranslation: 'bean weaver\'s-shuttle Canada-from',
    latinNameTranslation: 'shuttle-podded tree of Canada',
    week: 3,
  },
  /*Honeylocust*/{
    commonName: 'Honeylocust',
    acceptableNames: [],
    similarTrees: ['Kentucky Coffeetree','Black Locust','Tree-of-Heaven'],
    latinName: 'Fabaceae Gleditsia triacanthos',
    rootWords: 'faba Gleditsch-ia tri-ákanthos',
    rootTranslation: 'bean Gleditsch-plant three-thorned',
    latinNameTranslation: 'Gleditsch\'s three-thorned tree',
    week: 3,
  },
  /*Kentucky Coffeetree*/{
    commonName: 'Kentucky Coffeetree',
    acceptableNames: ['Coffeetree'],
    similarTrees: ['Honeylocust','Black Locust','Tree-of-Heaven'],
    latinName: 'Fabaceae Gymnocladus dioicus',
    rootWords: 'faba gymnós-kládos di-oîkos',
    rootTranslation: 'bean naked-branch two-houses',
    latinNameTranslation: 'naked-branched tree with separate sexes',
    week: 3,
  },
  /*Black Locust*/{
    commonName: 'Black Locust',
    acceptableNames: [],
    similarTrees: ['Honeylocust','Kentucky Coffeetree','Tree-of-Heaven'],
    latinName: 'Fabaceae Robinia pseudoacacia',
    rootWords: 'faba Robin-ia pseudo-akakía',
    rootTranslation: 'bean Robin-plant false-acacia',
    latinNameTranslation: 'Robin\'s false acacia',
    week: 4,
  },
  /*American Chestnut*/{
    commonName: 'American Chestnut',
    acceptableNames: [],
    similarTrees: ['Chinese Chestnut','Eastern Chinkapin','Chinkapin Oak'],
    latinName: 'Fagaceae Castanea dentata',
    rootWords: 'fāgus kástanon dentātus',
    rootTranslation: 'beech chestnut toothed',
    latinNameTranslation: 'toothed chestnut',
    week: 3,
  },
  /*Chinese Chestnut*/{
    commonName: 'Chinese Chestnut',
    acceptableNames: [],
    similarTrees: ['American Chestnut','Eastern Chinkapin','Chinkapin Oak'],
    latinName: 'Fagaceae Castanea mollissima',
    rootWords: 'fāgus kástanon mollissima',
    rootTranslation: 'beech chestnut softest',
    latinNameTranslation: 'softest chestnut',
    week: 3,
  },
  /*Eastern Chinkapin*/{
    commonName: 'Eastern Chinkapin',
    acceptableNames: [],
    similarTrees: ['American Chestnut','Chinese Chestnut','Chinkapin Oak'],
    latinName: 'Fagaceae Castanea pumila',
    rootWords: 'fāgus kástanon pūmila',
    rootTranslation: 'beech chestnut dwarf',
    latinNameTranslation: 'dwarf chestnut',
    week: 3,
  },
  /*American Beech*/{
    commonName: 'American Beech',
    acceptableNames: [],
    similarTrees: ['European Beech','American Elm','Hornbeam'],
    latinName: 'Fagaceae Fagus grandifolia',
    rootWords: 'fāgus fāgus grandis-folium',
    rootTranslation: 'beech beech large-leaf',
    latinNameTranslation: 'large-leaved beech',
    week: 2,
  },
  /*European Beech*/{
    commonName: 'European Beech',
    acceptableNames: [],
    similarTrees: ['American Beech','Hornbeam','American Elm'],
    latinName: 'Fagaceae Fagus sylvatica',
    rootWords: 'fāgus fāgus silvāticus',
    rootTranslation: 'beech beech of-the-woods',
    latinNameTranslation: 'woodland beech',
    week: 2,
  },
  /*White Oak*/{
    commonName: 'White Oak',
    acceptableNames: [],
    similarTrees: ['Post Oak','Bur Oak','Chestnut Oak'],
    latinName: 'Fagaceae Quercus alba',
    rootWords: 'fāgus quercus alba',
    rootTranslation: 'beech oak white',
    latinNameTranslation: 'white oak',
    week: 1,
  },
  /*Scarlet Oak*/{
    commonName: 'Scarlet Oak',
    acceptableNames: [],
    similarTrees: ['Pin Oak','Northern Red Oak','Black Oak'],
    latinName: 'Fagaceae Quercus coccinea',
    rootWords: 'fāgus quercus coccineus',
    rootTranslation: 'beech oak scarlet',
    latinNameTranslation: 'scarlet oak',
    week: 10,
  },
  /*Bear Oak*/{
    commonName: 'Bear Oak',
    acceptableNames: [],
    similarTrees: ['Scarlet Oak','Black Oak','Northern Red Oak'],
    latinName: 'Fagaceae Quercus ilicifolia',
    rootWords: 'fāgus quercus īlex-folium',
    rootTranslation: 'beech oak holm-oak-leaf',
    latinNameTranslation: 'holly-leaved oak',
    week: 8,
  },
  /*Shingle Oak*/{
    commonName: 'Shingle Oak',
    acceptableNames: [],
    similarTrees: ['Willow Oak','Chinkapin Oak','Chestnut Oak'],
    latinName: 'Fagaceae Quercus imbricaria',
    rootWords: 'fāgus quercus imbricārius',
    rootTranslation: 'beech oak overlapping-tile',
    latinNameTranslation: 'oak with overlapping-tile leaves',
    week: 3,
  },
  /*Bur Oak*/{
    commonName: 'Bur Oak',
    acceptableNames: [],
    similarTrees: ['White Oak','Post Oak','Chestnut Oak'],
    latinName: 'Fagaceae Quercus macrocarpa',
    rootWords: 'fāgus quercus makrós-karpós',
    rootTranslation: 'beech oak large-fruit',
    latinNameTranslation: 'large-fruited oak',
    week: 3,
  },
  /*Chestnut Oak*/{
    commonName: 'Chestnut Oak',
    acceptableNames: [],
    similarTrees: ['Chinkapin Oak','Chinese Chestnut','White Oak'],
    latinName: 'Fagaceae Quercus montana',
    rootWords: 'fāgus quercus montānus',
    rootTranslation: 'beech oak of-mountains',
    latinNameTranslation: 'mountain oak',
    week: 8,
  },
  /*Chinkapin Oak*/{
    commonName: 'Chinkapin Oak',
    acceptableNames: [],
    similarTrees: ['Chestnut Oak','Eastern Chinkapin','Chinese Chestnut'],
    latinName: 'Fagaceae Quercus muehlenbergii',
    rootWords: 'fāgus quercus Muhlenberg-ii',
    rootTranslation: 'beech oak Muhlenberg-of',
    latinNameTranslation: 'Muhlenberg\'s oak',
    week: 4,
  },
  /*Pin Oak*/{
    commonName: 'Pin Oak',
    acceptableNames: [],
    similarTrees: ['Scarlet Oak','Northern Red Oak','Black Oak'],
    latinName: 'Fagaceae Quercus palustris',
    rootWords: 'fāgus quercus palūstris',
    rootTranslation: 'beech oak of-marshes',
    latinNameTranslation: 'marsh oak',
    week: 3,
  },
  /*Willow Oak*/{
    commonName: 'Willow Oak',
    acceptableNames: [],
    similarTrees: ['Shingle Oak','Black Willow','Weeping Willow'],
    latinName: 'Fagaceae Quercus phellos',
    rootWords: 'fāgus quercus phellós',
    rootTranslation: 'beech oak cork',
    latinNameTranslation: 'cork oak',
    week: 3,
  },
  /*Northern Red Oak*/{
    commonName: 'Northern Red Oak',
    acceptableNames: [],
    similarTrees: ['Black Oak','Scarlet Oak','Pin Oak'],
    latinName: 'Fagaceae Quercus rubra',
    rootWords: 'fāgus quercus rubra',
    rootTranslation: 'beech oak red',
    latinNameTranslation: 'red oak',
    week: 4,
  },
  /*Post Oak*/{
    commonName: 'Post Oak',
    acceptableNames: [],
    similarTrees: ['White Oak','Bur Oak','Black Oak'],
    latinName: 'Fagaceae Quercus stellata',
    rootWords: 'fāgus quercus stēllāta',
    rootTranslation: 'beech oak starred',
    latinNameTranslation: 'star-haired oak',
    week: 9,
  },
  /*Black Oak*/{
    commonName: 'Black Oak',
    acceptableNames: [],
    similarTrees: ['Northern Red Oak','Scarlet Oak','Pin Oak'],
    latinName: 'Fagaceae Quercus velutina',
    rootWords: 'fāgus quercus vēlūtīna',
    rootTranslation: 'beech oak velvety',
    latinNameTranslation: 'velvety oak',
    week: 1,
  },
  /*Ginkgo*/{
    commonName: 'Ginkgo',
    acceptableNames: [],
    similarTrees: ['Japanese Maple','Eastern Redbud'],
    latinName: 'Ginkgoaceae Ginkgo biloba',
    rootWords: 'ginkgo ginkgo bi-lōba',
    rootTranslation: 'ginkgo silver-apricot two-lobed',
    latinNameTranslation: 'two-lobed silver apricot',
    week: 6,
  },
  /*Witch-Hazel*/{
    commonName: 'Witch-Hazel',
    acceptableNames: [],
    similarTrees: ['American Beech','Hazel Alder','American Elm'],
    latinName: 'Hamamelidaceae Hamamelis virginiana',
    rootWords: 'háma-mēlís háma-mēlís Virginia-ēna',
    rootTranslation: 'together-fruit together-fruit Virginia-of',
    latinNameTranslation: 'Virginia\'s together-fruiting tree',
    week: 10,
  },
  /*Sweetgum*/{
    commonName: 'Sweetgum',
    acceptableNames: [],
    similarTrees: ['Red Maple','Sugar Maple','American Sycamore'],
    latinName: 'Hamamelidaceae Liquidambar styraciflua',
    rootWords: 'háma-mēlís līquidus ambar stýrax-fluēns',
    rootTranslation: 'together-fruit liquid amber storax-flowing',
    latinNameTranslation: 'liquid amber flowing with storax',
    week: 2,
  },
  /*Yellow Buckeye*/{
    commonName: 'Yellow Buckeye',
    acceptableNames: ['Buckeye'],
    similarTrees: ['Virginia Creeper','Black Walnut','Shagbark Hickory'],
    latinName: 'Hippocastanaceae Aesculus flava',
    rootWords: 'híppos-kástanon aesculus flāvus',
    rootTranslation: 'horse-chestnut mast-oak yellow',
    latinNameTranslation: 'yellow mast-tree',
    week: 13,
  },
  /*Bitternut Hickory*/{
    commonName: 'Bitternut Hickory',
    acceptableNames: [],
    similarTrees: ['Pignut Hickory','Shagbark Hickory','Mockernut Hickory'],
    latinName: 'Juglandaceae Carya cordiformis',
    rootWords: 'iūglāns káryon cor-fōrmis',
    rootTranslation: 'walnut nut heart-shaped',
    latinNameTranslation: 'heart-shaped nut',
    week: 5,
  },
  /*Pignut Hickory*/{
    commonName: 'Pignut Hickory',
    acceptableNames: [],
    similarTrees: ['Bitternut Hickory','Shagbark Hickory','Mockernut Hickory'],
    latinName: 'Juglandaceae Carya glabra',
    rootWords: 'iūglāns káryon glabra',
    rootTranslation: 'walnut nut smooth',
    latinNameTranslation: 'smooth nut',
    week: 5,
  },
  /*Shagbark Hickory*/{
    commonName: 'Shagbark Hickory',
    acceptableNames: [],
    similarTrees: ['Mockernut Hickory','Pignut Hickory','Bitternut Hickory'],
    latinName: 'Juglandaceae Carya ovata',
    rootWords: 'iūglāns káryon ōvāta',
    rootTranslation: 'walnut nut egg-shaped',
    latinNameTranslation: 'egg-shaped nut',
    week: 5,
  },
  /*Mockernut Hickory*/{
    commonName: 'Mockernut Hickory',
    acceptableNames: [],
    similarTrees: ['Shagbark Hickory','Pignut Hickory','Black Walnut'],
    latinName: 'Juglandaceae Carya tomentosa',
    rootWords: 'iūglāns káryon tōmentōsa',
    rootTranslation: 'walnut nut hairy',
    latinNameTranslation: 'hairy nut',
    week: 5,
  },
  /*Black Walnut*/{
    commonName: 'Black Walnut',
    acceptableNames: [],
    similarTrees: ['Shagbark Hickory','Tree-of-Heaven','Staghorn Sumac'],
    latinName: 'Juglandaceae Juglans nigra',
    rootWords: 'iūglāns iūglāns nigra',
    rootTranslation: 'walnut Jupiter\'s-acorn black',
    latinNameTranslation: 'black Jupiter\'s acorn',
    week: 4,
  },
  /*Spicebush*/{
    commonName: 'Spicebush',
    acceptableNames: [],
    similarTrees: ['Sassafras','Pawpaw','Common Persimmon'],
    latinName: 'Lauraceae Lindera benzoin',
    rootWords: 'laurus Lindér-a benzoin',
    rootTranslation: 'laurel Linder-plant incense',
    latinNameTranslation: 'Linder\'s incense plant',
    week: 4,
  },
  /*Sassafras*/{
    commonName: 'Sassafras',
    acceptableNames: [],
    similarTrees: ['Red Mullberry','Sweetgum','Spicebush'],
    latinName: 'Lauraceae Sassafras albidum',
    rootWords: 'laurus sassafras albidus',
    rootTranslation: 'laurel sassafras whitish',
    latinNameTranslation: 'whitish sassafras',
    week: 2,
  },
  /*Yellow-Poplar*/{
    commonName: 'Yellow-Poplar',
    acceptableNames: ['Tulip-Poplar'],
    similarTrees: ['Sweetgum','Sugar Maple','Red Maple'],
    latinName: 'Magnoliaceae Liriodendron tulipifera',
    rootWords: 'Magnol leírion-déndron tulip-fera',
    rootTranslation: 'Magnol lily-tree tulip-bearing',
    latinNameTranslation: 'tulip-bearing lily-tree',
    week: 1,
  },
  /*Cucumber Tree*/{
    commonName: 'Cucumber Tree',
    acceptableNames: [],
    similarTrees: ['Southern Magnolia','Pawpaw','Yellow-Poplar'],
    latinName: 'Magnoliaceae Magnolia acuminata',
    rootWords: 'Magnol Magnol-ia acūmināta',
    rootTranslation: 'Magnol Magnol-plant pointed',
    latinNameTranslation: 'Magnol\'s pointed-leaved plant',
    week: 4,
  },
  /*Southern Magnolia*/{
    commonName: 'Southern Magnolia',
    acceptableNames: ['Magnolia'],
    similarTrees: ['Cucumber Tree','American Holly','Great Rhododendron'],
    latinName: 'Magnoliaceae Magnolia grandiflora',
    rootWords: 'Magnol Magnol-ia grandi-flōra',
    rootTranslation: 'Magnol Magnol-plant large-flowered',
    latinNameTranslation: 'Magnol\'s large-flowered plant',
    week: 6,
  },
  /*Red Mullberry*/{
    commonName: 'Red Mullberry',
    acceptableNames: [],
    similarTrees: ['Sassafras','American Basswood','Littleleaf Linden'],
    latinName: 'Moraceae Morus rubra',
    rootWords: 'mōrum mōrus rubra',
    rootTranslation: 'mulberry mulberry red',
    latinNameTranslation: 'red mulberry',
    week: 11,
  },
  /*Sweetfern*/{
    commonName: 'Sweetfern',
    acceptableNames: [],
    similarTrees: ['Sassafras','Witch-Hazel'],
    latinName: 'Myricaceae Comptonia peregrina',
    rootWords: 'myríkē Compton-ia peregrīna',
    rootTranslation: 'tamarisk Compton-plant wandering',
    latinNameTranslation: 'Compton\'s wandering plant',
    week: 10,
  },
  /*White Ash*/{
    commonName: 'White Ash',
    acceptableNames: [],
    similarTrees: ['Green Ash','Box Elder','Black Walnut'],
    latinName: 'Oleaceae Fraxinus americana',
    rootWords: 'olea fraxinus America-āna',
    rootTranslation: 'olive ash America-of',
    latinNameTranslation: 'American ash',
    week: 4,
  },
  /*Green Ash*/{
    commonName: 'Green Ash',
    acceptableNames: [],
    similarTrees: ['White Ash','Box Elder','Black Walnut'],
    latinName: 'Oleaceae Fraxinus pennsylvanica',
    rootWords: 'olea fraxinus Pennsylvānica',
    rootTranslation: 'olive ash Pennsylvania-of',
    latinNameTranslation: 'ash of Pennsylvania',
    week: 1,
  },
  /*Privet*/{
    commonName: 'Privet',
    acceptableNames: [],
    similarTrees: ['Amur Honeysuckle','Japanese Honeysuckle','Autumn-Olive'],
    latinName: 'Oleaceae Ligustrum spp.',
    rootWords: 'olea ligustrum species',
    rootTranslation: 'olive privet species-plural',
    latinNameTranslation: 'privet species',
    week: 13,
  },
  /*American Sycamore*/{
    commonName: 'American Sycamore',
    acceptableNames: ['Sycamore'],
    similarTrees: ['Sweetgum','Sugar Maple','Norway Maple'],
    latinName: 'Platanaceae Platanus occidentalis',
    rootWords: 'plátanos platýs occidentālis',
    rootTranslation: 'plane tree broad western',
    latinNameTranslation: 'broad-leaved western tree',
    week: 1,
  },
  /*Downy Serviceberry*/{
    commonName: 'Downy Serviceberry',
    acceptableNames: [],
    similarTrees: ['Sweet Cherry','Black Cherry','Common Apple'],
    latinName: 'Rosaceae Amelanchier arborea',
    rootWords: 'rosa amelanchier arboreus',
    rootTranslation: 'rose serviceberry tree-like',
    latinNameTranslation: 'tree-like serviceberry',
    week: 10,
  },
  /*Hawthorn*/{
    commonName: 'Hawthorn',
    acceptableNames: [],
    similarTrees: ['Common Apple','Callery Pear','Blackhaw'],
    latinName: 'Rosaceae Crataegus spp.',
    rootWords: 'rosa krataígos species',
    rootTranslation: 'rose hawthorn species-plural',
    latinNameTranslation: 'hawthorn species',
    week: 5,
  },
  /*Common Apple*/{
    commonName: 'Common Apple',
    acceptableNames: ['Apple','Apple Tree'],
    similarTrees: ['Callery Pear','Hawthorn','Downy Serviceberry'],
    latinName: 'Rosaceae Malus pumila',
    rootWords: 'rosa mālus pūmila',
    rootTranslation: 'rose apple dwarf',
    latinNameTranslation: 'dwarf apple',
    week: 9,
  },
  /*Sweet Cherry*/{
    commonName: 'Sweet Cherry',
    acceptableNames: [],
    similarTrees: ['Black Cherry','Common Apple','Downy Serviceberry'],
    latinName: 'Rosaceae Prunus avium',
    rootWords: 'rosa prūnus avium',
    rootTranslation: 'rose plum of-birds',
    latinNameTranslation: 'bird plum',
    week: 2,
  },
  /*Black Cherry*/{
    commonName: 'Black Cherry',
    acceptableNames: [],
    similarTrees: ['Sweet Cherry','Black Willow','Common Persimmon'],
    latinName: 'Rosaceae Prunus serotina',
    rootWords: 'rosa prūnus sērōtina',
    rootTranslation: 'rose plum late',
    latinNameTranslation: 'late-ripening plum',
    week: 1,
  },
  /*Callery Pear*/{
    commonName: 'Callery Pear',
    acceptableNames: [],
    similarTrees: ['Common Apple','Hawthorn','Blackhaw'],
    latinName: 'Rosaceae Pyrus calleryana',
    rootWords: 'rosa pyrus Callery-āna',
    rootTranslation: 'rose pear Callery-of',
    latinNameTranslation: 'Callery\'s pear',
    week: 4,
  },
  /*Multiflora Rose*/{
    commonName: 'Multiflora Rose',
    acceptableNames: ['Rose'],
    similarTrees: ['Black Raspberry','Alleghany Blackberry','Black Locust'],
    latinName: 'Rosaceae Rosa multiflora',
    rootWords: 'rosa rosa multus-flōs',
    rootTranslation: 'rose rose many-flower',
    latinNameTranslation: 'many-flowered rose',
    week: 13,
  },
  /*Alleghany Blackberry*/{
    commonName: 'Alleghany Blackberry',
    acceptableNames: ['Blackberry'],
    similarTrees: ['Black Raspberry','Multiflora Rose','Common Greenbrier'],
    latinName: 'Rosaceae Rubus allegheniensis',
    rootWords: 'rosa rubus Allegheny-ēnsis',
    rootTranslation: 'rose bramble Allegheny-from',
    latinNameTranslation: 'bramble from the Alleghenies',
    week: 10,
  },
  /*Black Raspberry*/{
    commonName: 'Black Raspberry',
    acceptableNames: ['Raspberry'],
    similarTrees: ['Alleghany Blackberry','Multiflora Rose','Virginia Creeper'],
    latinName: 'Rosaceae Rubus occidentalis',
    rootWords: 'rosa rubus occidentālis',
    rootTranslation: 'rose bramble western',
    latinNameTranslation: 'western bramble',
    week: 8,
  },
  /*Partrige Berry*/{
    commonName: 'Partrige Berry',
    acceptableNames: [],
    similarTrees: ['Teaberry','Trailing Arbutus','Low Bush Blueberry'],
    latinName: 'Rubiaceae Mitchella repens',
    rootWords: 'rubia Mitchell-a rēpēns',
    rootTranslation: 'madder Mitchell-plant creeping',
    latinNameTranslation: 'Mitchell\'s creeping plant',
    week: 12,
  },
  /*Bigtooth Aspen*/{
    commonName: 'Bigtooth Aspen',
    acceptableNames: [],
    similarTrees: ['Gray Birch','Paper Birch','Littleleaf Linden'],
    latinName: 'Salicaceae Populus grandidentata',
    rootWords: 'salix populus grandis-dēns',
    rootTranslation: 'willow poplar large-toothed',
    latinNameTranslation: 'large-toothed poplar',
    week: 2,
  },
  /*Weeping Willow*/{
    commonName: 'Weeping Willow',
    acceptableNames: [],
    similarTrees: ['Black Willow','Willow Oak','Shingle Oak'],
    latinName: 'Salicaceae Salix babylonica',
    rootWords: 'salix salix Babylōn-ica',
    rootTranslation: 'willow willow Babylon-of',
    latinNameTranslation: 'willow of Babylon',
    week: 2,
  },
  /*Black Willow*/{
    commonName: 'Black Willow',
    acceptableNames: [],
    similarTrees: ['Weeping Willow','Willow Oak','Shingle Oak'],
    latinName: 'Salicaceae Salix nigra',
    rootWords: 'salix salix nigra',
    rootTranslation: 'willow willow black',
    latinNameTranslation: 'black willow',
    week: 2,
  },
  /*Royal Paulownia*/{
    commonName: 'Royal Paulownia',
    acceptableNames: [],
    similarTrees: ['Northern Catalpa','Eastern Redbud','American Basswood'],
    latinName: 'Scrophulariaceae Paulownia tomentosa',
    rootWords: 'scrōfula Paulówn-ia tōmentōsa',
    rootTranslation: 'swelling Pavlovna-plant hairy',
    latinNameTranslation: 'Pavlovna\'s hairy plant',
    week: 11,
  },
  /*Tree-of-Heaven*/{
    commonName: 'Tree-of-Heaven',
    acceptableNames: [],
    similarTrees: ['Staghorn Sumac','Black Walnut','Honeylocust'],
    latinName: 'Simaroubaceae Ailanthus altissima',
    rootWords: 'Simarouba ailanthus altissimus',
    rootTranslation: 'Simarouba sky-tree tallest',
    latinNameTranslation: 'tallest tree of heaven',
    week: 13,
  },
  /*Common Greenbrier*/{
    commonName: 'Common Greenbrier',
    acceptableNames: ['Greenbrier','Brier'],
    similarTrees: ['Bittersweet','Eastern Redbud','Poison-Ivy'],
    latinName: 'Smilaceae Smilax rotundifolia',
    rootWords: 'smîlax smîlax rotundus-folium',
    rootTranslation: 'bindweed bindweed round-leaf',
    latinNameTranslation: 'round-leaved bindweed',
    week: 12,
  },
  /*American Basswood*/{
    commonName: 'American Basswood',
    acceptableNames: [],
    similarTrees: ['Littleleaf Linden','Red Mullberry','Eastern Redbud'],
    latinName: 'Tiliaceae Tilia americana',
    rootWords: 'tilia tilia America-āna',
    rootTranslation: 'linden linden America-of',
    latinNameTranslation: 'American linden',
    week: 5,
  },
  /*Littleleaf Linden*/{
    commonName: 'Littleleaf Linden',
    acceptableNames: [],
    similarTrees: ['American Basswood','Red Mullberry','Eastern Redbud'],
    latinName: 'Tiliaceae Tilia cordata',
    rootWords: 'tilia tilia cordāta',
    rootTranslation: 'linden linden heart-shaped',
    latinNameTranslation: 'heart-shaped linden',
    week: 5,
  },
  /*Hackberry*/{
    commonName: 'Hackberry',
    acceptableNames: [],
    similarTrees: ['American Elm','Slippery Elm','Chinese Elm'],
    latinName: 'Ulmaceae Celtis occidentalis',
    rootWords: 'ulmus keltis occidentālis',
    rootTranslation: 'elm lotus-tree western',
    latinNameTranslation: 'western lotus-tree',
    week: 6,
  },
  /*American Elm*/{
    commonName: 'American Elm',
    acceptableNames: [],
    similarTrees: ['Slippery Elm','Siberian Elm','Hackberry'],
    latinName: 'Ulmaceae Ulmus americana',
    rootWords: 'ulmus ulmus America-āna',
    rootTranslation: 'elm elm America-of',
    latinNameTranslation: 'American elm',
    week: 6,
  },
  /*Chinese Elm*/{
    commonName: 'Chinese Elm',
    acceptableNames: [],
    similarTrees: ['Siberian Elm','American Elm','Japanese Zelkova'],
    latinName: 'Ulmaceae Ulmus parvifolia',
    rootWords: 'ulmus ulmus parvus-folium',
    rootTranslation: 'elm elm small-leaf',
    latinNameTranslation: 'small-leaved elm',
    week: 6,
  },
  /*Siberian Elm*/{
    commonName: 'Siberian Elm',
    acceptableNames: [],
    similarTrees: ['Chinese Elm','American Elm','Japanese Zelkova'],
    latinName: 'Ulmaceae Ulmus pumila',
    rootWords: 'ulmus ulmus pūmila',
    rootTranslation: 'elm elm dwarf',
    latinNameTranslation: 'dwarf elm',
    week: 11,
  },
  /*Slippery Elm*/{
    commonName: 'Slippery Elm',
    acceptableNames: [],
    similarTrees: ['American Elm','Hackberry','Siberian Elm'],
    latinName: 'Ulmaceae Ulmus rubra',
    rootWords: 'ulmus ulmus rubra',
    rootTranslation: 'elm elm red',
    latinNameTranslation: 'red elm',
    week: 6,
  },
  /*Japanese Zelkova*/{
    commonName: 'Japanese Zelkova',
    acceptableNames: [],
    similarTrees: ['Chinese Elm','Siberian Elm','American Elm'],
    latinName: 'Ulmaceae Zelkova serrata',
    rootWords: 'ulmus dzelkva serrāta',
    rootTranslation: 'elm stone-pillar saw-toothed',
    latinNameTranslation: 'saw-toothed stone-pillar tree',
    week: 6,
  },
  /*Virginia Creeper*/{
    commonName: 'Virginia Creeper',
    acceptableNames: [],
    similarTrees: ['Poison-Ivy','Grape','Yellow Buckeye'],
    latinName: 'Vitaceae Parthenocissus quinquefolia',
    rootWords: 'vītis parthénos-kissós quīnque-folium',
    rootTranslation: 'vine virgin-ivy five-leaf',
    latinNameTranslation: 'five-leaved virgin ivy',
    week: 12,
  },
  /*Grape*/{
    commonName: 'Grape',
    acceptableNames: [],
    similarTrees: ['Virginia Creeper','Common Greenbrier','Sugar Maple'],
    latinName: 'Vitaceae Vitis spp.',
    rootWords: 'vītis vītis species',
    rootTranslation: 'vine vine species-plural',
    latinNameTranslation: 'vine species',
    week: 13,
  },
];

const weekGroups = Array.from({length: 13}, (_, i) => `Week ${i + 1}`);
const familyGroups = [...new Set(quizData.map(t => t.latinName.split(' ')[0]))].sort();

// 'week' or 'family'; survives setupQuiz() re-running
let groupMode = 'family';

// remembers which groups are collapsed, so it survives setupQuiz() re-running
let collapsedGroups = {};

function getGroup(tree) {
  if (groupMode === 'family') return tree.latinName.split(' ')[0];
  return `Week ${tree.week}`;
}



const quizResetData = structuredClone(quizData);

const treeByName = {};
quizResetData.forEach(s => {
  treeByName[normalize(s.commonName)] = s;
});

function getCloseAnswers(tree) {
  const close = [];
  tree.similarTrees.forEach(name => {
    close.push(normalize(name));                       // 'Northern Cottonmouth'
    const match = treeByName[normalize(name)];
    if (match) {
      (match.acceptableNames ?? []).forEach(alt => {   // 'Cottonmouth', 'Water Moccasin'
        close.push(normalize(alt));
      });
    }
  });
  return close;
}


const quizContainer = document.getElementById('quiz');
const resultContainer = document.getElementById('result');
const submitButton = document.getElementById('submit');
const secondSubmitButton = document.getElementById('secondSubmit');
const retryButton = document.getElementById('retry');
const showAnswerButton = document.getElementById('showAnswer');
const correctOrNot = document.getElementById('correct');
const nextButton = document.getElementById('next');
const latinNameInput = document.getElementById('latinName');
const treeIDInput = document.getElementById('speciesID');
const imageContainer = document.getElementById('speciesImage');
const startButton = document.getElementById('start');
const deselectButton = document.getElementById('deselectAll');
const selectButton = document.getElementById('selectAll');
const returnToHomeButton = document.getElementById('backout');

const checkboxStyleChanger = document.querySelector('.checkbox');



const checkBoxWarning = document.createElement('div');
checkBoxWarning.innerHTML = '';


let currentQuestion = 0;
let currentQuestionDisplay = 1;
let score = 0;
let isGivenAnswerCorrect = 0;
let isGivenAnswer2Correct = 0;
let incorrectAnswers = [];
let checkedTrees = Array(quizResetData.length).fill(true);
let skipped = '<span class="skipped">skipped</span>';
let quizSetup = [];
let wasSkipped = false;
let imageID = '';
let idName = '';
let idNum = 0;




function normalize(str) {
  return str.toLowerCase().replaceAll(/[^a-z]/g, '');   // keeps letters only
}

function compareLatin(input, correct) {
  const given = input.trim().split(/\s+/).map(normalize).filter(Boolean);
  const answer = correct.trim().split(/\s+/).map(normalize);

  let matches = 0;
  answer.forEach(word => {
    if (given.includes(word)) matches++;
  });

  return { matches, total: answer.length };
}

// how many single-letter edits (add / remove / change / swap neighbors) separate two strings
function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

// true if input is a small misspelling of correct (both already normalized)
function isMisspelling(input, correct) {
  if (!input || input === correct) return false;
  const allowed = correct.length < 4 ? 0 : Math.min(3, Math.max(1, Math.floor(correct.length / 5)));
  return editDistance(input, correct) <= allowed;
}

// scores a latin name word by word: a correct word is worth an equal share of 1 point,
// a misspelled word is worth half of that share
function scoreLatin(input, correct) {
  const given = input.trim().split(/\s+/).map(normalize).filter(Boolean);
  const answer = correct.trim().split(/\s+/).map(normalize);
  const used = new Set();            // each typed word can only count for one answer word
  let exact = 0;
  let misspelled = 0;

  // first pass: exact words
  const leftover = [];
  answer.forEach(word => {
    const i = given.findIndex((g, idx) => !used.has(idx) && g === word);
    if (i !== -1) { used.add(i); exact++; } else { leftover.push(word); }
  });

  // second pass: words that are close to the answer word
  leftover.forEach(word => {
    const i = given.findIndex((g, idx) => !used.has(idx) && isMisspelling(g, word));
    if (i !== -1) { used.add(i); misspelled++; }
  });

  const full = Math.round(100 / answer.length) / 100;          // 0.33 for a 3-word name
  const half = Math.round(50 / answer.length) / 100;           // 0.17 for a 3-word name
  const points = Math.round((exact * full + misspelled * half) * 100) / 100;

  return { points, exact, misspelled, total: answer.length };
}

// which image numbers (1-3) actually exist for each tree; filled in by checkImages()
let availableImages = {};

function imagePath(tree, num) {
  const family = tree.latinName.split(' ')[0];
  const name = tree.commonName.replace(/[\s'-]/g, "");
  return `LeafImages/${family}/${name}/${name}${num}.png`;
}

function checkImages() {
  const checks = [];
  quizResetData.forEach(tree => {
    availableImages[tree.commonName] = [];
    [1, 2, 3].forEach(num => {
      checks.push(new Promise(resolve => {
        const img = new Image();
        img.onload = () => { availableImages[tree.commonName].push(num); resolve(); };
        img.onerror = () => resolve();
        img.src = imagePath(tree, num);
      }));
    });
  });
  return Promise.all(checks).then(() => {
    Object.values(availableImages).forEach(list => list.sort());
  });
}

function hasImages(tree) {
  return (availableImages[tree.commonName] ?? []).length > 0;
}

function setupQuiz() {
  deselectButton.style.display = 'inline-block';
  selectButton.style.display = 'inline-block';
  startButton.style.display = 'inline-block';

  quizContainer.innerHTML = '';

  quizData = structuredClone(quizResetData);
  const optionsElement = document.createElement('div');
  const title = document.createElement('div');
  title.innerHTML = 'What Trees Would You Like to Study?<br><br>';
  title.className = 'question';
  quizContainer.appendChild(title);

  //button to swap between organizing by week and by family
  const modeButton = document.createElement('button');
  modeButton.className = 'button grey';
  modeButton.textContent = groupMode === 'week' ? 'Organized by Week - Switch to Family' : 'Organized by Family - Switch to Week';
  modeButton.addEventListener('click', () => {
    groupMode = groupMode === 'week' ? 'family' : 'week';
    setupQuiz();
  });
  quizContainer.appendChild(modeButton);
  quizContainer.appendChild(document.createElement('br'));
  quizContainer.appendChild(document.createElement('br'));

  optionsElement.className = 'options';

  //set up one collapsible section per group
  const groups = {};
  (groupMode === 'family' ? familyGroups : weekGroups).concat('Other').forEach(name => {
    groups[name] = createGroupSection(name, optionsElement);
  });

  //set up checkboxes
  quizData.forEach((tree, i) => {
    if (!hasImages(tree)) return;   // no images -> not shown (empty weeks hide themselves)

    const option = document.createElement('label');

    let similarTreesList = ``;

    if (tree.similarTrees.length == 0) {
      similarTreesList += `None`;
    } else if (tree.similarTrees.length == 1) {
      similarTreesList += `${tree.similarTrees[0]}`;
    } else if (tree.similarTrees.length == 2) {
      similarTreesList += `${tree.similarTrees[0]} and ${tree.similarTrees[1]}`;
    } else {
      for (let n = 0; n < tree.similarTrees.length - 1; n++) {
        similarTreesList += `${tree.similarTrees[n]}, `;
      }
      similarTreesList += `and ${tree.similarTrees[tree.similarTrees.length - 1]}`;
    }

    


    let acceptableNamesList = ``;

    if (tree.acceptableNames.length == 0) {
      acceptableNamesList += `None`;
    } else if (tree.acceptableNames.length == 1) {
      acceptableNamesList += `${tree.acceptableNames[0]}`;
    } else if (tree.acceptableNames.length == 2) {
      acceptableNamesList += `${tree.acceptableNames[0]} and ${tree.acceptableNames[1]}`;
    } else {
      for (let n = 0; n < tree.acceptableNames.length - 1; n++) {
        acceptableNamesList += `${tree.acceptableNames[n]}, `;
      }
      acceptableNamesList += `and ${tree.acceptableNames[tree.acceptableNames.length - 1]}`;
    }


    let commonName = ` ${tree.commonName} <dfn data-title='Similar to: ${similarTreesList}'><img id='questionIcon' src='QuestionMarkIcon.png' alt='More information' class='smallestImage'></dfn>  <span class = 'smallText'>-</span>  `;

    option.className = 'option';

    const checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    checkBox.name = 'quiz';
    checkBox.className = 'checkbox';
    checkBox.dataset.index = i;                 // remember which tree this is
    checkBox.checked = checkedTrees[i];

    const group = groups[getGroup(tree)];
    checkBox.addEventListener('change', () => {
      checkedTrees[i] = checkBox.checked;    // keep state when sections re-render
      group.update();
    });

    for (const n of availableImages[tree.commonName]) {
      setImageID(i, false, n);
      commonName += `<img id='speciesImage' src='${imageID}' alt=' ' class='smallerImage'> `;
    }

    commonName += `<span class = 'smallText'><i> - ${tree.latinName} - </i>${tree.latinNameTranslation}</span> <dfn data-title='${tree.rootWords}\n(${tree.rootTranslation})\n'><img id='?Icon' src='QuestionMarkIcon.png' alt='' class='smallestImage'></dfn>`;

    const optionText = document.createElement('span');
    optionText.innerHTML = commonName;

    option.appendChild(checkBox);
    option.appendChild(optionText);

    group.body.appendChild(option);
  });

  //set initial header checkbox/count for each group, hide empty groups
  Object.values(groups).forEach(g => g.update());

  if (!quizData.some(hasImages)) {
    const none = document.createElement('div');
    none.innerHTML = '<i>No tree images were found.</i>';
    optionsElement.appendChild(none);
  }

  quizContainer.appendChild(optionsElement);
  quizContainer.appendChild(checkBoxWarning);
}

function whichAreSelected() {
  const checkboxes = document.getElementsByName('quiz');
  const selectedByIndex = [];
  checkboxes.forEach(cb => {
    selectedByIndex[cb.dataset.index] = cb.checked;
  });
  checkedTrees = selectedByIndex;

  //filters out unchecked tree
  quizData = quizData.filter((tree, i) => selectedByIndex[i]);

  //hides the deselect and start buttons
  deselectButton.style.display = 'none';
  selectButton.style.display = 'none';
  startButton.style.display = 'none';

  //Shuffles questions and starts quiz
  shuffleQuestions();
  displayQuestion();
}

function createGroupSection(name, container) {

  const section = document.createElement('div');

  const header = document.createElement('div');
  header.className = 'groupHeader';

  const arrow = document.createElement('span');
  arrow.className = 'groupArrow';

  const groupBox = document.createElement('input');
  groupBox.type = 'checkbox';
  groupBox.className = 'checkbox orange bigCheckbox';

  const label = document.createElement('span');
  label.className = 'groupLabel';

  const count = document.createElement('span');
  count.className = 'groupCount';

  const body = document.createElement('div');
  body.className = 'groupBody';

  header.appendChild(arrow);
  header.appendChild(groupBox);
  header.appendChild(label);
  header.appendChild(count);
  section.appendChild(header);
  section.appendChild(body);
  container.appendChild(section);

  function applyCollapsed() {
    const collapsed = collapsedGroups[name] ?? true;   // groups start collapsed
    body.style.display = collapsed ? 'none' : 'block';
    arrow.classList.toggle('open', !collapsed);
  }

  // click the header (anywhere except its checkbox) to collapse/expand
  header.addEventListener('click', () => {
    collapsedGroups[name] = !(collapsedGroups[name] ?? true);
    applyCollapsed();
  });

  // header checkbox toggles every tree in the group
  groupBox.addEventListener('click', (e) => e.stopPropagation());
  groupBox.addEventListener('change', () => {
    body.querySelectorAll('input[name="quiz"]').forEach(cb => {
      cb.checked = groupBox.checked;
      checkedTrees[cb.dataset.index] = groupBox.checked;
    });
    update();
  });

  function update() {
    const boxes = body.querySelectorAll('input[name="quiz"]');
    const checked = [...boxes].filter(cb => cb.checked).length;
    label.textContent = ` ${name} `;
    count.textContent = `(${checked}/${boxes.length})`;
    groupBox.checked = boxes.length > 0 && checked === boxes.length;
    groupBox.indeterminate = checked > 0 && checked < boxes.length;
    section.style.display = boxes.length === 0 ? 'none' : 'block';
  }

  applyCollapsed();
  return { body, update };
}

function deselectAll() {
  checkedTrees = Array(quizResetData.length).fill(false);
  setupQuiz();
}

function selectAll() {
  checkedTrees = Array(quizResetData.length).fill(true);
  setupQuiz();
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function shuffleQuestions() {
  shuffleArray(quizData);
  quizSetup = structuredClone(quizData);
  
  quizData.forEach(({ similarTrees }) => {
    similarTrees.forEach((similarTrees) => {
      similarTrees = similarTrees.toLowerCase();
      similarTrees = similarTrees.replaceAll(/[!@#.,></?'";:_=+`~1234567890$%^&*()\|-]/g, "");
      similarTrees = similarTrees.replaceAll(" ", "").replaceAll("-", "");
    });
  });
}

function setImageID(questionNum, rand, num) {
  const tree = quizData[questionNum];
  idName = tree.commonName.replace(/[\s'-]/g, "");
  const familyName = tree.latinName.split(' ')[0];

  if (rand == true){
    const available = availableImages[tree.commonName] ?? [1, 2, 3];
    idNum = available[Math.floor(Math.random() * available.length)];
  } else {
    idNum = num;
  }

  imageID = `LeafImages/${familyName}/${idName}/${idName}${idNum}.png`;
}

function displayQuestion() {
  
  //checks if at least one checkbox is checked
  if (quizData.length > 0) {
    
    //get randomized image ID
    setImageID(currentQuestion,true);
    
    //clearing whole container and the warning for empty checkboxes
    checkBoxWarning.innerHTML = '';
    quizContainer.innerHTML = '';

    const questionData = quizData[currentQuestion];
    
    
    //setting the ID for and unhiding the image container
    document.getElementById("speciesImage").src = imageID;
    imageContainer.style.display = 'block';

    

    //displaying input box 'treeIDInput' and submit button
    treeIDInput.style.display = "inline-block";
    treeIDInput.focus();
    submitButton.style.display = "block";
    if (returnToHomeButton) returnToHomeButton.style.display = "flex";

    //prepping and displaying the question element
    const questionElement = document.createElement('div');
    questionElement.className = 'question';
    questionElement.innerHTML = 'What tree does this belong to?';
    quizContainer.appendChild(questionElement);

  //giving warning if no checkboxes were checked
  } else {
    checkBoxWarning.innerHTML = '<i>At Least One Tree is Needed to Start the Quiz!</i>';
    setupQuiz();
  }
}

function checkFirstAnswer() {

  //fetching the given answer within the textbox
  let input = treeIDInput.value;

  //locking a separate variable of exactly the input for display
  let inputForDisplay = `${input}`;
  input = normalize(input);
  

  
  //checking to see if textbox is empty
  if (!input) {
    wasSkipped = true;

    //setting input variables to 'skipped'
    input = skipped;
    inputForDisplay = `${skipped}`;

  } else {
    wasSkipped = false;
  }
  
  //establishing variables for displaying the result of the question
  const current = quizData[currentQuestion];
  const acceptedAnswers = [current.commonName, ...(current.acceptableNames ?? [])].map(normalize);
  const closeAnswers = getCloseAnswers(current);

  const isCorrect = document.createElement('div');
  const correction = document.createElement('div');
  correction.className = 'options';

  const display = document.createElement('div');
  display.innerHTML = inputForDisplay;

  let correctionText = '';

  let correctAnswer = quizData[currentQuestion].commonName.toLowerCase().replaceAll(" ", "").replaceAll("-", "");
  
  
  //replacing the interactible text field with locked text
  quizContainer.appendChild(display);
  treeIDInput.style.display = 'none';

  submitButton.style.display = 'none';
  

  if (acceptedAnswers.includes(input)) {
    isCorrect.className = 'rightAnswer';
    isCorrect.innerHTML = 'Correct +1';
    isGivenAnswerCorrect = 2;
    score++;

  } else if (closeAnswers.includes(input)) {
    isCorrect.className = 'closeAnswer';
    isCorrect.innerHTML = '<b>Close! +0.5</b>';
    isGivenAnswerCorrect = 1;
    score = score+ 0.5;

    correctionText += `Correct answer is <b>${quizData[currentQuestion].commonName}</b><br>`;

    incorrectAnswers.push({
      didSkip: wasSkipped,
      textSpacer: '<br>',
      isQuestionOne: true,
      questionNumber: currentQuestionDisplay +0.1,
      correctAnswer: quizData[currentQuestion].commonName,
      commonNameItem: quizData[currentQuestion].commonName,
      image:  `<img id='speciesImage' src='${imageID}'' alt='Tree Leaf' class='smallImage'>`,
      incorrectAnswer: inputForDisplay,
      isClose: 'closeAnswer',
    });


  } else if (!wasSkipped && acceptedAnswers.some(a => isMisspelling(input, a))) {
    isCorrect.className = 'closeAnswer';
    isCorrect.innerHTML = '<b>Almost! +0.5</b> (check your spelling)';
    isGivenAnswerCorrect = 1;
    score = score + 0.5;

    correctionText += `Correct spelling is <b>${quizData[currentQuestion].commonName}</b><br>`;

    incorrectAnswers.push({
      didSkip: wasSkipped,
      textSpacer: '<br>',
      isQuestionOne: true,
      questionNumber: currentQuestionDisplay + 0.1,
      correctAnswer: quizData[currentQuestion].commonName,
      commonNameItem: quizData[currentQuestion].commonName,
      image: `<img id='speciesImage' src='${imageID}'' alt='Tree Leaf' class='smallImage'>`,
      incorrectAnswer: inputForDisplay,
      isClose: 'closeAnswer',
    });

  } else {

    incorrectAnswers.push({
      didSkip: wasSkipped,
      textSpacer: '<br>',
      isQuestionOne: true,
      questionNumber: currentQuestionDisplay +0.1,
      correctAnswer: quizData[currentQuestion].commonName,
      commonNameItem: quizData[currentQuestion].commonName,
      image:  `<img id='speciesImage' src='${imageID}'' alt='Tree Leaf' class='smallImage'>`,
      incorrectAnswer: inputForDisplay,
      isClose: 'wrongAnswer',
    });
    
    

    isCorrect.className = 'wrongAnswer';
    isCorrect.innerHTML = 'Incorrect';
    isGivenAnswerCorrect = 0;

    correctionText += `Correct answer is <b>${quizData[currentQuestion].commonName}</b> <dfn data-title='${quizData[currentQuestion].latinName}'><img id='?Icon' src='QuestionMarkIcon.png' alt='' class='smallestImage'></dfn><br>`;


  }
  
  if (quizData[currentQuestion].similarTrees.length > 2) {
    correctionText += '<span class="smallText"><i>Similar leaves: </i> <b>';

    for (let i = 0; i < quizSetup[currentQuestion].similarTrees.length - 1; i++) {
      correctionText += `${quizSetup[currentQuestion].similarTrees[i]}, `;
    }

    correctionText += `and ${quizSetup[currentQuestion].similarTrees[quizData[currentQuestion].similarTrees.length - 1]}`;
    correctionText += '</b></span>';

  } else if (quizData[currentQuestion].similarTrees.length == 2) {
    correctionText += `<span class="smallText"><i>Similar leaves: </i> <b> ${quizSetup[currentQuestion].similarTrees[0]} and ${quizSetup[currentQuestion].similarTrees[1]}</b></span>`;

  } else if (quizData[currentQuestion].similarTrees.length == 1) {
    correctionText += `<span class="smallText"><i>Similar leaves: </i> <b> ${quizSetup[currentQuestion].similarTrees[0]}</b></span>`;
  
  } else {
    correctionText +=  `Similar leaves: None`;
  
  }
  
  correction.innerHTML = `${correctionText}`;

  quizContainer.appendChild(isCorrect);
  quizContainer.appendChild(correction);

  

  secondQuestion();
}

function secondQuestion() {
  if (isGivenAnswerCorrect > 0) {
    const secondQuestion = document.createElement('div');
    secondQuestion.className = 'question';
    secondQuestion.innerHTML = `<br>What is the latin name of <b>${quizData[currentQuestion].commonName}</b>`;
    quizContainer.appendChild(secondQuestion);
    
    latinNameInput.style.display = "inline-block";
    latinNameInput.focus();
    secondSubmitButton.style.display = "block";

  } else {
    nextButton.style.display = 'inline-block';
    nextButton.focus();
  }
}

function checkSecondAnswer() {
  const input = latinNameInput.value;
  const current = quizData[currentQuestion];

  const answerForDisplay = document.createElement('div');
  const isCorrect = document.createElement('div');
  const correction = document.createElement('div');
  correction.className = 'options';
  correction.innerHTML = `Correct answer is <b>${current.latinName}</b> <dfn data-title='${current.rootWords}\n(${current.rootTranslation})\n'><img id='?Icon' src='QuestionMarkIcon.png' alt='' class='smallestImage'></dfn><br>Translation: <b>${quizData[currentQuestion].latinNameTranslation}</b>`;

  wasSkipped = !normalize(input);
  const inputForDisplay = wasSkipped ? skipped : input;

  // exact match ignores spaces/case, so "campostomaanomalum" still counts
  const isExact = normalize(input) === normalize(current.latinName);
  const latinScore = scoreLatin(input, current.latinName);
  const isPartial = !isExact && latinScore.points > 0;

  answerForDisplay.innerHTML = inputForDisplay;
  quizContainer.appendChild(answerForDisplay);
  secondSubmitButton.style.display = 'none';
  latinNameInput.style.display = 'none';

  if (isExact) {
    isCorrect.className = 'rightAnswer';
    isCorrect.innerHTML = 'Correct +1';
    isGivenAnswer2Correct = 1;
    score++;

  } else {
    const label = `<img src='${imageID}' alt='Tree Leaf' class='smallImage'>`;

    incorrectAnswers.push({
      didSkip: wasSkipped,
      textSpacer: isGivenAnswerCorrect == 1 ? '' : '<br>',
      isQuestionOne: false,
      incorrectAnswer: inputForDisplay,
      questionNumber: currentQuestionDisplay + 0.2,
      correctAnswer: current.latinName,
      commonNameItem: current.commonName,
      image: label,
      isClose: isPartial ? 'closeAnswer' : 'wrongAnswer',
    });

    if (isPartial) {
      isCorrect.className = 'closeAnswer';
      const spellingNote = latinScore.misspelled > 0 ? `, ${latinScore.misspelled} misspelled` : '';
      isCorrect.innerHTML = `<b>Close! +${latinScore.points}</b> (${latinScore.exact}/${latinScore.total} words correct${spellingNote})`;
      score += latinScore.points;
    } else {
      isCorrect.className = 'wrongAnswer';
      isCorrect.innerHTML = 'Incorrect';
    }
    isGivenAnswer2Correct = 0;
  }

  quizContainer.appendChild(isCorrect);
  if (!isExact) {
    quizContainer.appendChild(correction);
  }
  submitButton.style.display = 'none';
  nextButton.style.display = 'inline-block';
  nextButton.focus();
}

function nextQuestion() {
  currentQuestion++;
  currentQuestionDisplay++;

  nextButton.style.display = 'none';
  submitButton.style.display = 'inline-block';
  secondSubmitButton.style.display = 'none';

  document.getElementById('speciesID').value = '';
  document.getElementById('latinName').value = '';

  /*const selectedOption = document.querySelector('input[name="quiz"]:checked');
    selectedOption.checked = false;*/
    if (currentQuestion < quizData.length) {
      displayQuestion();
    } else {
      imageContainer.style.display = 'none';
      displayResult();
    }
}

function displayResult() {
  quizContainer.style.display = 'none';
  submitButton.style.display = 'none';
  retryButton.style.display = 'inline-block';
  showAnswerButton.style.display = 'block';
  score = Math.round(score * 100) / 100;

  const potentialScore = quizData.length * 2;
  const percentage = Math.round((score/potentialScore) *100);

  
  resultContainer.innerHTML = `
    <p><b>${percentage}%</b></p>
    <p>You scored ${score} out of ${potentialScore}!<p>
  `;
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  incorrectAnswers = [];

  document.getElementById('speciesID').value = '';
  document.getElementById('latinName').value = '';


  quizContainer.style.display = 'block';
  submitButton.style.display = 'none';
  secondSubmitButton.style.display = 'none';
  retryButton.style.display = 'none';
  showAnswerButton.style.display = 'none';
  if (returnToHomeButton) returnToHomeButton.style.display = 'none';
  latinNameInput.style.display = 'none';
  treeIDInput.style.display = 'none';
  imageContainer.style.display = 'none';
  nextButton.style.display = 'none';
  resultContainer.innerHTML = '';
  startButton.style.display = 'block';
  setupQuiz();
}

function showAnswer() {
  quizContainer.style.display = 'none';
  submitButton.style.display = 'none';
  retryButton.style.display = 'inline-block';
  showAnswerButton.style.display = 'none';
  const potentialScore = quizData.length * 2;
  const percentage = Math.round((score/potentialScore) *100);

  resultContainer.innerHTML = `
    <p><b>${percentage}%</b></p>
    <p>You scored ${score} out of ${potentialScore}!</p>
    <p>Incorrect Answers:</p>
  `;

  if (incorrectAnswers.length > 0) {
    incorrectAnswers.forEach(item => {
      resultContainer.appendChild(createReviewItem(item));
    });
  } else {
    resultContainer.insertAdjacentHTML('beforeend', `<span class="rightAnswer">None!</span>`);
  }
}

function createReviewItem(item) {
  const section = document.createElement('div');

  const header = document.createElement('div');
  header.className = 'groupHeader';

  const arrow = document.createElement('span');
  arrow.className = 'groupArrow';

  const title = document.createElement('span');
  let label = item.isQuestionOne ? `Leaf ID` : `Latin name`;
  label += ` - <i>${item.commonNameItem}<i>`;
  title.innerHTML = ` <span class="${item.isClose}"><strong>Question ${item.questionNumber}:</strong></span> ${label}`;

  const body = document.createElement('div');
  body.className = 'groupBody';
  body.style.display = 'none';                       // starts collapsed
  body.innerHTML = `
    <i>${item.image}</i><br>
    ${item.didSkip ? `${item.incorrectAnswer}` : `<b>Your Answer: ${item.incorrectAnswer}</b>`}<br>
    Correct Answer: <b>${item.correctAnswer}<br></b>
  `;

  header.addEventListener('click', () => {
    const opening = body.style.display === 'none';
    body.style.display = opening ? 'block' : 'none';
    arrow.classList.toggle('open', opening);
  });

  header.appendChild(arrow);
  header.appendChild(title);
  section.appendChild(header);
  section.appendChild(body);
  return section;
}

submitButton.addEventListener('click', checkFirstAnswer);
secondSubmitButton.addEventListener('click', checkSecondAnswer);
retryButton.addEventListener('click', fullRetry);
showAnswerButton.addEventListener('click', showAnswer);
nextButton.addEventListener('click',nextQuestion);
startButton.addEventListener('click',whichAreSelected);
deselectButton.addEventListener('click',deselectAll);
selectButton.addEventListener('click',selectAll);
returnToHomeButton?.addEventListener('click',retryQuiz);

function fullRetry() {
  retryQuiz();
  whichAreSelected();
}

treeIDInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    checkFirstAnswer();
  }
});

latinNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    checkSecondAnswer();
  }
});

checkImages().then(setupQuiz);