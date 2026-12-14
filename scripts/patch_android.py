#!/usr/bin/env python3
import xml.etree.ElementTree as ET
from pathlib import Path

manifest = Path("android/app/src/main/AndroidManifest.xml")
tree = ET.parse(manifest)
root = tree.getroot()
A = "{http://schemas.android.com/apk/res/android}"
android_ns = "http://schemas.android.com/apk/res/android"
ET.register_namespace("android", android_ns)

for permission in ("android.permission.CAMERA",):
    if not any(x.tag == "uses-permission" and x.get(A+"name") == permission for x in root):
        ET.SubElement(root, "uses-permission", {A+"name": permission})

app = root.find("application")
if app is None:
    raise SystemExit("Android manifest has no application element")

# Explicitly bind both launcher icon variants to the generated Connectes resources.
app.set(A+"icon", "@mipmap/ic_launcher")
app.set(A+"roundIcon", "@mipmap/ic_launcher_round")

activities = app.findall("activity")
launcher = None
for activity in activities:
    for filt in activity.findall("intent-filter"):
        actions = [x.get(A+"name") for x in filt.findall("action")]
        cats = [x.get(A+"name") for x in filt.findall("category")]
        if "android.intent.action.MAIN" in actions and "android.intent.category.LAUNCHER" in cats:
            launcher = activity
            break
    if launcher is not None:
        break
if launcher is None:
    raise SystemExit("Could not find Android launcher activity")

launcher.set(A+"exported", "true")

def add_filter(action, mime):
    for filt in launcher.findall("intent-filter"):
        actions = [x.get(A+"name") for x in filt.findall("action")]
        types = [x.get(A+"mimeType") for x in filt.findall("data")]
        if action in actions and mime in types:
            return
    f = ET.SubElement(launcher, "intent-filter")
    ET.SubElement(f, "action", {A+"name": action})
    ET.SubElement(f, "category", {A+"name": "android.intent.category.DEFAULT"})
    ET.SubElement(f, "data", {A+"mimeType": mime})

for mime in ("text/plain", "image/*", "video/*", "application/pdf"):
    add_filter("android.intent.action.SEND", mime)
for mime in ("image/*", "video/*"):
    add_filter("android.intent.action.SEND_MULTIPLE", mime)

tree.write(manifest, encoding="utf-8", xml_declaration=True)
print("Patched Android launcher icon references, camera permission, and share-target filters.")
