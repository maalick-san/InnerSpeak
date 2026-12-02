"""Package every skill in .claude/skills as an upload zip for claude.ai (skill folder at the zip's top level)."""
import pathlib, re, shutil, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT, STAGE = ROOT / ".claude/skills", ROOT / "skill-zips", ROOT / "skill-zips/.stage"
ALLOWED = {"name", "description", "license", "compatibility", "metadata", "allowed-tools"}
NAV = ROOT / "skills-test/nav"

shutil.rmtree(OUT, ignore_errors=True)
STAGE.mkdir(parents=True)
# Two plugin skills whose licences (MIT, CC-BY-4.0) allow a private copy. MotionSites is left out: its
# examples and media may not be redistributed, so add it as a plugin instead.
EXTRA = [pathlib.Path.home() / ".claude/plugins/cache/hallmark/hallmark/2.0.0/hallmark",
         pathlib.Path.home() / ".claude/plugins/cache/heydamir/unslop/620163eedb35/skills/unslop"]
SOURCES = sorted(p for p in SRC.iterdir() if (p / "SKILL.md").exists()) + [e for e in EXTRA if (e / "SKILL.md").exists()]
for skill in SOURCES:
    name0 = re.search(r"^name:\s*(\S+)", (skill / "SKILL.md").read_text(), re.M).group(1)
    dst = STAGE / name0
    shutil.copytree(skill, dst, ignore=shutil.ignore_patterns("__pycache__", ".DS_Store"))
    md = dst / "SKILL.md"
    text = md.read_text()
    head, body = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S).groups()
    kept, skipping = [], False
    for line in head.split("\n"):
        key = re.match(r"^([A-Za-z-]+):", line)
        if key:
            skipping = key.group(1) not in ALLOWED
        if not skipping:
            kept.append(line)
    if skill.name == "navigation-patterns":
        ref = dst / "reference"
        ref.mkdir()
        for f in sorted(NAV.glob("*")):
            shutil.copy(f, ref / f.name)
        shutil.copy(ROOT / "skills-test/tests/nav-all.js", ref / "nav-all.test.js")
        body = body.replace(
            "are in `skills-test/nav/` (`nav-01.html` to `nav-10.html`, sharing `base.css` and `base.js`); read the matching file before writing a new one. `skills-test/tests/nav-all.js` is the test they all pass.",
            "are bundled in this skill's `reference/` folder (`nav-01.html` to `nav-10.html`, sharing `base.css` and `base.js`); read the matching file before writing a new one. `reference/nav-all.test.js` is the browser test they all pass.")
    body = re.sub(r"(`skills-test/[^`]+`) in this repository", r"\1 in the owner's AI Master Stack repository", body)
    md.write_text("---\n" + "\n".join(kept) + "\n---\n" + body)
    name = re.search(r"^name:\s*(\S+)", "\n".join(kept), re.M).group(1)
    assert name == dst.name and len(name) <= 64, skill.name
    with zipfile.ZipFile(OUT / f"{name}.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(dst.rglob("*")):
            if f.is_file():
                z.write(f, f.relative_to(STAGE))
shutil.rmtree(STAGE)
for z in sorted(OUT.glob("*.zip")):
    print(f"{z.name:32} {z.stat().st_size/1024:7.1f} KB  {len(zipfile.ZipFile(z).namelist())} files")
