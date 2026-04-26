#target photoshop
app.bringToFront();

if (app.documents.length === 0) {
    alert("画像が開かれていません。先に画像を開いてください。");
} else {
    var doc = app.activeDocument;

    // テキストレイヤーを追加
    var textLayer = doc.artLayers.add();
    textLayer.kind = LayerKind.TEXT;
    textLayer.name = "テスト";

    var textItem = textLayer.textItem;
    textItem.contents = "テスト";
    textItem.size = 72;

    // 色を白に設定
    var white = new SolidColor();
    white.rgb.red = 255;
    white.rgb.green = 255;
    white.rgb.blue = 255;
    textItem.color = white;

    // 中央配置（アンカーポイントを中央にして座標指定）
    textItem.justification = Justification.CENTER;
    textItem.position = [doc.width.as("px") / 2, doc.height.as("px") / 2];
}
