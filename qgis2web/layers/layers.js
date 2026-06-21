var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_structures_sante_dakar_1 = new ol.format.GeoJSON();
var features_structures_sante_dakar_1 = format_structures_sante_dakar_1.readFeatures(json_structures_sante_dakar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_structures_sante_dakar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_structures_sante_dakar_1.addFeatures(features_structures_sante_dakar_1);
var lyr_structures_sante_dakar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_structures_sante_dakar_1, 
                style: style_structures_sante_dakar_1,
                popuplayertitle: 'structures_sante_dakar',
                interactive: true,
                title: '<img src="styles/legend/structures_sante_dakar_1.png" /> structures_sante_dakar'
            });

lyr_OSMStandard_0.setVisible(true);lyr_structures_sante_dakar_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_structures_sante_dakar_1];
lyr_structures_sante_dakar_1.set('fieldAliases', {'id': 'id', 'OBJECTID': 'OBJECTID', 'DESCRIPTIF': 'DESCRIPTIF', 'TOPONYMIE': 'TOPONYMIE', 'LOCALITE': 'LOCALITE', 'REGION': 'REGION', 'DEPARTEMEN': 'DEPARTEMEN', 'ARRONDISSE': 'ARRONDISSE', 'COMMUNE': 'COMMUNE', 'THEMATIQUE': 'THEMATIQUE', 'LONGITUDE': 'LONGITUDE', 'LATITUDE': 'LATITUDE', 'SOURCE': 'SOURCE', 'ANNEE': 'ANNEE', });
lyr_structures_sante_dakar_1.set('fieldImages', {'id': '', 'OBJECTID': '', 'DESCRIPTIF': '', 'TOPONYMIE': '', 'LOCALITE': '', 'REGION': '', 'DEPARTEMEN': '', 'ARRONDISSE': '', 'COMMUNE': '', 'THEMATIQUE': '', 'LONGITUDE': '', 'LATITUDE': '', 'SOURCE': '', 'ANNEE': '', });
lyr_structures_sante_dakar_1.set('fieldLabels', {'id': 'header label - always visible', 'OBJECTID': 'no label', 'DESCRIPTIF': 'header label - always visible', 'TOPONYMIE': 'no label', 'LOCALITE': 'header label - always visible', 'REGION': 'no label', 'DEPARTEMEN': 'header label - always visible', 'ARRONDISSE': 'header label - always visible', 'COMMUNE': 'header label - always visible', 'THEMATIQUE': 'no label', 'LONGITUDE': 'no label', 'LATITUDE': 'no label', 'SOURCE': 'no label', 'ANNEE': 'no label', });
lyr_structures_sante_dakar_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});