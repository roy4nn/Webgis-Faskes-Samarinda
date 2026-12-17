var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Jangkauan_Waktu_Gabungan_1 = new ol.format.GeoJSON();
var features_Jangkauan_Waktu_Gabungan_1 = format_Jangkauan_Waktu_Gabungan_1.readFeatures(json_Jangkauan_Waktu_Gabungan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Waktu_Gabungan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Waktu_Gabungan_1.addFeatures(features_Jangkauan_Waktu_Gabungan_1);
var lyr_Jangkauan_Waktu_Gabungan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Waktu_Gabungan_1, 
                style: style_Jangkauan_Waktu_Gabungan_1,
                popuplayertitle: 'Jangkauan_Waktu_Gabungan',
                interactive: false,
    title: 'Jangkauan_Waktu_Gabungan<br />\
    <img src="styles/legend/Jangkauan_Waktu_Gabungan_1_0.png" /> 5 menit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Gabungan_1_1.png" /> 10 menit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Gabungan_1_2.png" /> 15 menit<br />' });
var format_Jangkauan_Jarak_Gabungan_2 = new ol.format.GeoJSON();
var features_Jangkauan_Jarak_Gabungan_2 = format_Jangkauan_Jarak_Gabungan_2.readFeatures(json_Jangkauan_Jarak_Gabungan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Jarak_Gabungan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Jarak_Gabungan_2.addFeatures(features_Jangkauan_Jarak_Gabungan_2);
var lyr_Jangkauan_Jarak_Gabungan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Jarak_Gabungan_2, 
                style: style_Jangkauan_Jarak_Gabungan_2,
                popuplayertitle: 'Jangkauan_Jarak_Gabungan',
                interactive: false,
    title: 'Jangkauan_Jarak_Gabungan<br />\
    <img src="styles/legend/Jangkauan_Jarak_Gabungan_2_0.png" /> 1 km<br />\
    <img src="styles/legend/Jangkauan_Jarak_Gabungan_2_1.png" /> 3 km<br />\
    <img src="styles/legend/Jangkauan_Jarak_Gabungan_2_2.png" /> 5 km<br />' });
var format_Jangkauan_Waktu_Rumah_Sakit_3 = new ol.format.GeoJSON();
var features_Jangkauan_Waktu_Rumah_Sakit_3 = format_Jangkauan_Waktu_Rumah_Sakit_3.readFeatures(json_Jangkauan_Waktu_Rumah_Sakit_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Waktu_Rumah_Sakit_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Waktu_Rumah_Sakit_3.addFeatures(features_Jangkauan_Waktu_Rumah_Sakit_3);
var lyr_Jangkauan_Waktu_Rumah_Sakit_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Waktu_Rumah_Sakit_3, 
                style: style_Jangkauan_Waktu_Rumah_Sakit_3,
                popuplayertitle: 'Jangkauan_Waktu_Rumah_Sakit',
                interactive: false,
    title: 'Jangkauan_Waktu_Rumah_Sakit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Rumah_Sakit_3_0.png" /> 5 menit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Rumah_Sakit_3_1.png" /> 10 menit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Rumah_Sakit_3_2.png" /> 15 menit<br />' });
var format_Jangkauan_Jarak_Rumah_Sakit_4 = new ol.format.GeoJSON();
var features_Jangkauan_Jarak_Rumah_Sakit_4 = format_Jangkauan_Jarak_Rumah_Sakit_4.readFeatures(json_Jangkauan_Jarak_Rumah_Sakit_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Jarak_Rumah_Sakit_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Jarak_Rumah_Sakit_4.addFeatures(features_Jangkauan_Jarak_Rumah_Sakit_4);
var lyr_Jangkauan_Jarak_Rumah_Sakit_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Jarak_Rumah_Sakit_4, 
                style: style_Jangkauan_Jarak_Rumah_Sakit_4,
                popuplayertitle: 'Jangkauan_Jarak_Rumah_Sakit',
                interactive: false,
    title: 'Jangkauan_Jarak_Rumah_Sakit<br />\
    <img src="styles/legend/Jangkauan_Jarak_Rumah_Sakit_4_0.png" /> 1 km<br />\
    <img src="styles/legend/Jangkauan_Jarak_Rumah_Sakit_4_1.png" /> 3 km<br />\
    <img src="styles/legend/Jangkauan_Jarak_Rumah_Sakit_4_2.png" /> 5 km<br />' });
var format_Jangkauan_Waktu_Puskesmas_5 = new ol.format.GeoJSON();
var features_Jangkauan_Waktu_Puskesmas_5 = format_Jangkauan_Waktu_Puskesmas_5.readFeatures(json_Jangkauan_Waktu_Puskesmas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Waktu_Puskesmas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Waktu_Puskesmas_5.addFeatures(features_Jangkauan_Waktu_Puskesmas_5);
var lyr_Jangkauan_Waktu_Puskesmas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Waktu_Puskesmas_5, 
                style: style_Jangkauan_Waktu_Puskesmas_5,
                popuplayertitle: 'Jangkauan_Waktu_Puskesmas',
                interactive: false,
    title: 'Jangkauan_Waktu_Puskesmas<br />\
    <img src="styles/legend/Jangkauan_Waktu_Puskesmas_5_0.png" /> 5 menit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Puskesmas_5_1.png" /> 10 menit<br />\
    <img src="styles/legend/Jangkauan_Waktu_Puskesmas_5_2.png" /> 15 menit<br />' });
var format_Jangkauan_Jarak_Puskesmas_6 = new ol.format.GeoJSON();
var features_Jangkauan_Jarak_Puskesmas_6 = format_Jangkauan_Jarak_Puskesmas_6.readFeatures(json_Jangkauan_Jarak_Puskesmas_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Jarak_Puskesmas_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Jarak_Puskesmas_6.addFeatures(features_Jangkauan_Jarak_Puskesmas_6);
var lyr_Jangkauan_Jarak_Puskesmas_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Jarak_Puskesmas_6, 
                style: style_Jangkauan_Jarak_Puskesmas_6,
                popuplayertitle: 'Jangkauan_Jarak_Puskesmas',
                interactive: false,
    title: 'Jangkauan_Jarak_Puskesmas<br />\
    <img src="styles/legend/Jangkauan_Jarak_Puskesmas_6_0.png" /> 1 km<br />\
    <img src="styles/legend/Jangkauan_Jarak_Puskesmas_6_1.png" /> 3 km<br />\
    <img src="styles/legend/Jangkauan_Jarak_Puskesmas_6_2.png" /> 5 km<br />' });
var format_Batas_Samarinda_7 = new ol.format.GeoJSON();
var features_Batas_Samarinda_7 = format_Batas_Samarinda_7.readFeatures(json_Batas_Samarinda_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Samarinda_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Samarinda_7.addFeatures(features_Batas_Samarinda_7);
var lyr_Batas_Samarinda_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Samarinda_7, 
                style: style_Batas_Samarinda_7,
                popuplayertitle: 'Batas_Samarinda',
                interactive: false,
                title: '<img src="styles/legend/Batas_Samarinda_7.png" /> Batas_Samarinda'
            });
var format_Jalan_8 = new ol.format.GeoJSON();
var features_Jalan_8 = format_Jalan_8.readFeatures(json_Jalan_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_8.addFeatures(features_Jalan_8);
var lyr_Jalan_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_8, 
                style: style_Jalan_8,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_8.png" /> Jalan'
            });
var format_Rumah_Sakit_9 = new ol.format.GeoJSON();
var features_Rumah_Sakit_9 = format_Rumah_Sakit_9.readFeatures(json_Rumah_Sakit_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rumah_Sakit_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rumah_Sakit_9.addFeatures(features_Rumah_Sakit_9);
var lyr_Rumah_Sakit_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rumah_Sakit_9, 
                style: style_Rumah_Sakit_9,
                popuplayertitle: 'Rumah_Sakit',
                interactive: false,
                title: '<img src="styles/legend/Rumah_Sakit_9.png" /> Rumah_Sakit'
            });
var format_Puskesmas_10 = new ol.format.GeoJSON();
var features_Puskesmas_10 = format_Puskesmas_10.readFeatures(json_Puskesmas_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puskesmas_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puskesmas_10.addFeatures(features_Puskesmas_10);
var lyr_Puskesmas_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Puskesmas_10, 
                style: style_Puskesmas_10,
                popuplayertitle: 'Puskesmas',
                interactive: false,
                title: '<img src="styles/legend/Puskesmas_10.png" /> Puskesmas'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_Jangkauan_Waktu_Gabungan_1.setVisible(true);lyr_Jangkauan_Jarak_Gabungan_2.setVisible(true);lyr_Jangkauan_Waktu_Rumah_Sakit_3.setVisible(true);lyr_Jangkauan_Jarak_Rumah_Sakit_4.setVisible(true);lyr_Jangkauan_Waktu_Puskesmas_5.setVisible(true);lyr_Jangkauan_Jarak_Puskesmas_6.setVisible(true);lyr_Batas_Samarinda_7.setVisible(true);lyr_Jalan_8.setVisible(true);lyr_Rumah_Sakit_9.setVisible(true);lyr_Puskesmas_10.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_Jangkauan_Waktu_Gabungan_1,lyr_Jangkauan_Jarak_Gabungan_2,lyr_Jangkauan_Waktu_Rumah_Sakit_3,lyr_Jangkauan_Jarak_Rumah_Sakit_4,lyr_Jangkauan_Waktu_Puskesmas_5,lyr_Jangkauan_Jarak_Puskesmas_6,lyr_Batas_Samarinda_7,lyr_Jalan_8,lyr_Rumah_Sakit_9,lyr_Puskesmas_10];
lyr_Jangkauan_Waktu_Gabungan_1.set('fieldAliases', {'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Jangkauan_Jarak_Gabungan_2.set('fieldAliases', {'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Jangkauan_Waktu_Rumah_Sakit_3.set('fieldAliases', {'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Jangkauan_Jarak_Rumah_Sakit_4.set('fieldAliases', {'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Jangkauan_Waktu_Puskesmas_5.set('fieldAliases', {'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Jangkauan_Jarak_Puskesmas_6.set('fieldAliases', {'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Batas_Samarinda_7.set('fieldAliases', {'WADMKC': 'WADMKC', 'Jumlah__Pe': 'Jumlah__Pe', 'Luas_km2': 'Luas_km2', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Jalan_8.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_Rumah_Sakit_9.set('fieldAliases', {'RumahSakit': 'RumahSakit', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Kepemilik': 'Kepemilik', });
lyr_Puskesmas_10.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Kepemilik': 'Kepemilik', });
lyr_Jangkauan_Waktu_Gabungan_1.set('fieldImages', {'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', });
lyr_Jangkauan_Jarak_Gabungan_2.set('fieldImages', {'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', });
lyr_Jangkauan_Waktu_Rumah_Sakit_3.set('fieldImages', {'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', });
lyr_Jangkauan_Jarak_Rumah_Sakit_4.set('fieldImages', {'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', });
lyr_Jangkauan_Waktu_Puskesmas_5.set('fieldImages', {'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', });
lyr_Jangkauan_Jarak_Puskesmas_6.set('fieldImages', {'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', });
lyr_Batas_Samarinda_7.set('fieldImages', {'WADMKC': 'TextEdit', 'Jumlah__Pe': 'TextEdit', 'Luas_km2': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Jalan_8.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Rumah_Sakit_9.set('fieldImages', {'RumahSakit': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Kepemilik': 'TextEdit', });
lyr_Puskesmas_10.set('fieldImages', {'Puskesmas': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Kepemilik': 'TextEdit', });
lyr_Jangkauan_Waktu_Gabungan_1.set('fieldLabels', {'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'inline label - always visible', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Jangkauan_Jarak_Gabungan_2.set('fieldLabels', {'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Jangkauan_Waktu_Rumah_Sakit_3.set('fieldLabels', {'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Jangkauan_Jarak_Rumah_Sakit_4.set('fieldLabels', {'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Jangkauan_Waktu_Puskesmas_5.set('fieldLabels', {'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Jangkauan_Jarak_Puskesmas_6.set('fieldLabels', {'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Batas_Samarinda_7.set('fieldLabels', {'WADMKC': 'no label', 'Jumlah__Pe': 'no label', 'Luas_km2': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Jalan_8.set('fieldLabels', {'fid': 'no label', 'name': 'no label', });
lyr_Rumah_Sakit_9.set('fieldLabels', {'RumahSakit': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Kepemilik': 'no label', });
lyr_Puskesmas_10.set('fieldLabels', {'Puskesmas': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Kepemilik': 'no label', });
lyr_Puskesmas_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});