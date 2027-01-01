# run:  python fetch_photos.py        (replace one: python fetch_photos.py 31 2)
import json, shutil, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

QUERIES = {
  1: "motocross helmet", 2: "motorcycle exhaust", 10: "motorcycle bag", 12: "motorcycle jacket",
  13: "carbon motorcycle helmet", 14: "modular motorcycle helmet", 15: "leather motorcycle gloves",
  16: "waterproof motorcycle gloves", 17: "motorcycle boots", 18: "riding sneakers", 19: "mesh motorcycle jacket",
  20: "touring motorcycle jacket", 21: "motorcycle leather suit", 22: "motorcycle rain suit",
  23: "motorcycle back protector", 24: "motorcycle tank bag", 25: "motorcycle tail bag", 26: "thermal base layer",
  27: "motorcycle muffler", 28: "motorcycle exhaust pipes", 29: "motorcycle brake caliper", 30: "motorcycle brake disc",
  31: "motorcycle brake line", 32: "motorcycle rear shock", 33: "motorcycle handlebar", 34: "motorcycle footpeg",
  35: "motorcycle brake lever", 36: "engine air filter", 37: "motorcycle chain sprocket", 38: "motorcycle windscreen",
  39: "motorcycle engine closeup", 40: "motorcycle paddock stand",
}

only = int(sys.argv[1]) if len(sys.argv) > 1 else None
pick = int(sys.argv[2]) if len(sys.argv) > 2 else 1
out = Path("src/assets/products") if Path("src/assets").exists() else Path("products")
out.mkdir(parents=True, exist_ok=True)

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "RaceCoreStudentProject/1.0"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 3:
                raise
            print("  site is busy, waiting", 60 * (attempt + 1), "seconds...")
            time.sleep(60 * (attempt + 1))

# Wikimedia Commons: no API key. Files already downloaded are skipped.
def search(query):
    params = urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search", "gsrnamespace": 6,
        "gsrsearch": "filetype:bitmap " + query, "gsrlimit": 20,
        "prop": "imageinfo", "iiprop": "url|mime|extmetadata", "iiurlwidth": 1280})
    data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + params))
    pages = data.get("query", {}).get("pages", {}).values()
    infos = [p["imageinfo"][0] for p in sorted(pages, key=lambda p: p["index"])]
    return [i for i in infos if i["mime"] == "image/jpeg"]

BROAD = {19: "motorcycle clothing", 20: "motorcycle jacket", 21: "motorcycle racer leathers",
         22: "motorcycle rain", 23: "motorcycle armor", 24: "tank bag", 26: "thermal underwear",
         28: "exhaust manifold", 32: "shock absorber", 40: "motorcycle stand"}

for pid, query in QUERIES.items():
    file = out / f"{pid}.jpg"
    if (only and pid != only) or (file.exists() and not only):
        continue
    try:
        results = search(query)
        if len(results) < pick:  # try a shorter, broader search
            results = search(" ".join(query.split()[-2:]))
        if len(results) < pick:
            results = search(BROAD.get(pid, query.split()[-1]))
        if len(results) < pick:
            print(pid, "no photo found")
            continue
        info = results[pick - 1]
        file.write_bytes(get(info.get("thumburl") or info["url"]))
        meta = info.get("extmetadata", {})
        with open(out / "CREDITS.txt", "a", encoding="utf-8") as c:
            c.write(f"{pid}: {meta.get('Artist', {}).get('value')} - {meta.get('LicenseShortName', {}).get('value')} - {info['descriptionurl']}\n")
        print(pid, "saved")
    except Exception as e:
        print(pid, "failed:", e)
    time.sleep(10)

shutil.make_archive("products-photos", "zip", out)
print("Done. Send products-photos.zip")
