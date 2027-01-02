"""Sign nested Mach-O files before sealing the macOS release bundle."""

import argparse
from pathlib import Path
import subprocess


def is_macho(path):
    # Fat Mach-O and Java class files share a magic number.
    with path.open("rb") as source:
        magic = source.read(4).hex()
    if magic not in {"feedface", "feedfacf", "cefaedfe", "cffaedfe",
                     "cafebabe", "cafebabf", "bebafeca", "bfbafeca"}:
        return False
    return "Mach-O" in subprocess.check_output(["file", "-b", path], text=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("app", type=Path)
    parser.add_argument("identity")
    parser.add_argument("entitlements", type=Path)
    parser.add_argument("--keychain")
    args = parser.parse_args()
    contents = args.app.resolve() / "Contents"
    sign = ["/usr/bin/codesign", "--force", "--timestamp", "--options", "runtime",
            "--sign", args.identity]
    if args.keychain:
        sign.extend(["--keychain", args.keychain])

    frameworks = sorted((contents / "Frameworks").glob("*.framework"))
    bundle_executables = {(framework / framework.stem).resolve() for framework in frameworks}
    bundle_executables.add(contents / "MacOS/ugeneui")
    for path in sorted(contents.rglob("*")):
        if path.is_symlink() or not path.is_file() or path in bundle_executables:
            continue
        if is_macho(path):
            subprocess.run([*sign, path], check=True)
    for framework in frameworks:
        subprocess.run([*sign, framework], check=True)
    subprocess.run([*sign, "--entitlements", args.entitlements, args.app], check=True)


if __name__ == "__main__":
    main()
