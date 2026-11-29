#!/bin/sh
# Standalone native policy checks. This never starts a broker or resolver.
set -eu
umask 077
export PATH=/usr/bin:/bin LC_ALL=C

[ "$#" -eq 2 ] && [ "$(/usr/bin/uname -sm)" = 'Darwin arm64' ] || exit 2
repo=$(CDPATH= cd -- "$(dirname "$0")/../.." && pwd -P)
amu=$(CDPATH= cd -- "$1" && pwd -P)
. "$repo/bin/macos-headless-resident-pins"
tools="$amu/seed/bootstrap/aarch64-macos"
[ "$(git -C "$amu" rev-parse HEAD)" = "$resident_amu_revision" ] && resident_toolchain_pins "$tools" || exit 2
case "$2" in /*) ;; *) exit 2 ;; esac
parent=$(CDPATH= cd -- "$(dirname "$2")" && pwd -P)
case "$parent" in "$repo/.agent-output"|"$repo/.agent-output/"*) ;; *) exit 2 ;; esac
out="$parent/$(basename "$2")"
mkdir "$out"
cd "$out"

status=0
/usr/bin/env -i PATH=/usr/bin:/bin ITONAMI_DIR="$out/unused-store" \
  ITONAMI_PUBLIC_FUNDS_FIXTURE=1 KEXE_LOADER="$out/absent-legacy" \
  /bin/sh "$repo/bin/itonami-agent" -p awai-public-funds -z 'private-input-canary' \
  > normal.stdout 2> normal.stderr || status=$?
[ "$status" = 78 ]
[ ! -s normal.stdout ] && [ ! -e "$out/unused-store" ]
[ "$(cat normal.stderr)" = "itonami-agent: route 'profile on-demand' is blocked pending Kotoba/Amu selfhost port" ]

sed 's/(:export \[/(:export [main /' "$repo/kotoba/agent_cli/public_funds_broker_policy.kotoba" > policy.kotoba
git -C "$amu" show "$resident_amu_revision:seed/03-source-sha256.kotoba" > sha256.kotoba
[ "$(resident_sha256 sha256.kotoba)" = 40be511b6879d1c4c6a4b443b796ec1ef5cbe561d5c69c6ae52b8e62a96393d1 ]
cat sha256.kotoba >> policy.kotoba
cat "$repo/test/native/public_funds_broker_policy_cases.kotoba" >> policy.kotoba
printf 'KSL1\nentry /policy.kotoba\nfile %s /policy.kotoba\n' "$(resident_sha256 policy.kotoba)" > policy.ksl
compiler="$tools/amu-full-root.macho"
"$compiler" compile /policy.kotoba --target aarch64-macos --output policy.kseed \
  --source-lock policy.ksl --source-lock-sha256 "$(resident_sha256 policy.ksl)" 3<. > compile.log
"$compiler" extract-native policy.kseed --symbol main --output policy.raw 3<. > extract.log
offset=$(sed -n 's/^.*:offset \([0-9][0-9]*\), :length [0-9][0-9]*, :arity 0}$/\1/p' extract.log)
[ -n "$offset" ]
"$tools/kotoba-packager-root.macho" policy.macho policy.raw fs2-cli-stdio-general-command "$offset" /policy.kotoba 3<.
chmod 700 policy.macho
/usr/bin/codesign --force --sign - --identifier org.kotoba.amu.program.v1 --timestamp=none \
  --digest-algorithm=sha256 policy.macho
/usr/bin/codesign --verify --strict --arch arm64 policy.macho
/usr/bin/env -i PATH=/usr/bin:/bin ./policy.macho
{
  printf 'agent_revision=%s\namu_revision=%s\n' "$(git -C "$repo" rev-parse HEAD)" "$resident_amu_revision"
  printf 'source_sha256=%s\nimage_sha256=%s\n' "$(resident_sha256 policy.kotoba)" "$(resident_sha256 policy.macho)"
  printf '%s\n' 'closed_entry_exit=78' 'admission=pass' 'raw_origin_headers=pass' 'origin_receipt=pass' 'terminal_readback=pass'
} > policy-receipt.txt
cat policy-receipt.txt
