#!/bin/bash
# Puts the match on this machine, once and for good:
#   curl -fsSL https://leidomorro.morro1.workers.dev/pi/install.sh | sudo bash
# Takes it off again:
#   curl -fsSL https://leidomorro.morro1.workers.dev/pi/install.sh | sudo bash -s -- remove
# The first time it asks once for permission in Cloudflare: open an address, type a code, allow.
# For 64-bit Raspberry Pi OS, Debian or Ubuntu. Opens no port. Nothing else on the machine is touched.
set -euo pipefail

SITE="${MATCH_SITE:-https://leidomorro.morro1.workers.dev}"
START_SHA=f85f770844c15f1ce4db2e5e7c1e6add6d950366aca6781990e5e3d257abb65d
OWN=/opt/leidomorro
UNITS=/etc/systemd/system
stop() { echo "$1" >&2; exit 1; }
fetch() { curl -fsSL --retry 5 --retry-delay 3 -o "$2" "$1" && echo "$3  $2" | sha256sum -c --quiet - || stop "Could not fetch $1. Run the same command again."; }

take_off() {
  systemctl disable --now leidomorro-update.timer leidomorro-door leidomorro-match 2>/dev/null || true
  rm -rf "$UNITS"/leidomorro-* "$OWN" /etc/leidomorro /var/lib/leidomorro
  systemctl daemon-reload
  userdel leidomorro 2>/dev/null || true
  echo "The match is off this machine. In Cloudflare the Worker stays as it is: without this machine every page plays at home."
}

# What every part has in common: its own user, no rights, sees no home folders, writes one folder.
common() { cat <<E2
User=leidomorro
Environment=MATCH_SITE=$SITE MATCH_FILES=$SITE/pi/
StateDirectory=leidomorro
StateDirectoryMode=0700
UMask=0077
NoNewPrivileges=yes
CapabilityBoundingSet=
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectKernelLogs=yes
ProtectControlGroups=yes
ProtectClock=yes
ProtectHostname=yes
ProtectProc=invisible
RestrictNamespaces=yes
RestrictSUIDSGID=yes
RestrictRealtime=yes
LockPersonality=yes
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallErrorNumber=EPERM
E2
}

# May speak with the internet, not with the other machines of the house. Names are asked outside, not at the router.
outside() { cat <<E2
IPAddressAllow=localhost
IPAddressDeny=10.0.0.0/8 172.16.0.0/12 192.168.0.0/16 169.254.0.0/16 100.64.0.0/10 224.0.0.0/4 fc00::/7 fe80::/10 ff00::/8
BindReadOnlyPaths=$OWN/resolv.conf:/etc/resolv.conf
E2
}

# The site's part, in the owner's Cloudflare. Tool and permission are gone again when it ends.
cloud() {
  local tool="$1/tool" home=/run/leidomorro-cloud ok=0 file sha
  echo; echo "Fetching Cloudflare's own tool (about 100 MB, some minutes on a slow card) ..."
  install -d -m 700 -o leidomorro -g leidomorro "$tool" "$home"
  chmod 711 "$1"
  while read -r file sha; do fetch "$SITE/pi/cloud/$file" "$tool/$file" "$sha"; done <<< "cloud.mjs 8aacd613019b71f72318890c43e6934d1c2ff2e92238e77987641ee898f0b6dc
package.json 8f2437981bbb3644a8f69ae29b3e3b28262ea479b5decbc4958cdd1fb5d43153
package-lock.json bf33482b0c739cc46a0e01e5809c42d3bc47b36ac72364e76d257b9be1caf016
worker.js cd93a7febd6e01d7265de6e7e716dd363f118e46cc4b7d6f0ddfab0dc7d36b6b
worker.json e21bf2fc8f0b374a0067609f67df569f62d56e837a5553811a5bf43c1bee4e6e"
  chown -R leidomorro "$tool"; chmod -R a+rX "$1/bin" "$1/lib"
  as() { (cd "$tool" && runuser -u leidomorro -- env -i HOME="$home" XDG_CONFIG_HOME="$home" SITE="$SITE" PATH="$1/bin:/usr/bin:/bin" "${@:2}") < /dev/null; }
  as "$1" npm ci --ignore-scripts --no-audit --no-fund --loglevel=error && as "$1" node cloud.mjs || ok=1
  rm -rf "$tool" "$home"
  return $ok
}

main() {
  [ "$(id -u)" = 0 ] || stop "Run it with sudo."
  [ "${1:-}" = remove ] && { take_off; return; }
  local arch sha
  [ -d /run/systemd/system ] || stop "This machine does not start its programs with systemd."
  case "$(dpkg --print-architecture 2>/dev/null)" in
    arm64) arch=arm64 sha=c43161714546e5d65752727747aa2cec49248b03429bc26d406a8c1b097cee85 ;;
    amd64) arch=x64 sha=041b90ba23e6cdf953295aa9eb437e4eba1e161eb492d52b63c1860ae428a463 ;;
    *) stop "This needs a 64-bit system (Raspberry Pi OS 64-bit). Nothing was changed." ;;
  esac
  local tmp; tmp="$(mktemp -d -p /var/tmp)"; trap "rm -rf '$tmp' /run/leidomorro-cloud" EXIT

  echo "Fetching (about 80 MB) ..."
  fetch "https://nodejs.org/dist/v22.24.0/node-v22.24.0-linux-$arch.tar.gz" "$tmp/node.tgz" "$sha"
  fetch "$SITE/pi/start.mjs" "$tmp/start.mjs" "$START_SHA"

  systemctl stop leidomorro-update.timer leidomorro-door leidomorro-match 2>/dev/null || true
  id leidomorro >/dev/null 2>&1 || useradd --system --no-create-home --home-dir /nonexistent --shell /usr/sbin/nologin leidomorro
  install -d -m 755 "$OWN" "$OWN/bin"
  tar -xzf "$tmp/node.tgz" -C "$tmp" --strip-components=1
  install -m 755 "$tmp/bin/node" "$OWN/bin/node"
  install -m 644 "$tmp/start.mjs" "$OWN/start.mjs"
  printf 'nameserver 1.1.1.1\nnameserver 8.8.8.8\noptions timeout:3\n' > "$OWN/resolv.conf"
  chmod 644 "$OWN/resolv.conf"
  install -d -m 750 -g leidomorro /etc/leidomorro
  # The secret by which the site knows this machine: made here once, shown to nobody.
  [ -s /etc/leidomorro/code ] || (umask 077; head -c 24 /dev/urandom | base64 | tr '+/' '-_' > /etc/leidomorro/code)
  chgrp leidomorro /etc/leidomorro/code; chmod 640 /etc/leidomorro/code

  cat > "$UNITS/leidomorro-match.service" <<E1
[Unit]
Description=Lei do Morro: the match
StartLimitIntervalSec=0
[Service]
ExecStart=$OWN/bin/node $OWN/start.mjs match
Restart=always
RestartSec=5
Nice=-5
CPUQuota=150%
MemoryMax=400M
TasksMax=64
# Speaks with nobody but this machine itself, and cannot read the code.
InaccessiblePaths=/etc/leidomorro
IPAddressDeny=any
IPAddressAllow=localhost
$(common)
[Install]
WantedBy=multi-user.target
E1
  cat > "$UNITS/leidomorro-door.service" <<E1
[Unit]
Description=Lei do Morro: the way in
Wants=network-online.target
After=network-online.target leidomorro-match.service
StartLimitIntervalSec=0
[Service]
ExecStart=$OWN/bin/node $OWN/start.mjs door
Restart=always
RestartSec=10
CPUQuota=100%
MemoryMax=300M
TasksMax=128
$(outside)
$(common)
[Install]
WantedBy=multi-user.target
E1
  cat > "$UNITS/leidomorro-update.service" <<E1
[Unit]
Description=Lei do Morro: looks for a new release
Wants=network-online.target
After=network-online.target
[Service]
Type=oneshot
ExecStart=$OWN/bin/node $OWN/start.mjs update
TimeoutStartSec=3600
Nice=10
InaccessiblePaths=/etc/leidomorro
MemoryMax=400M
$(outside)
$(common)
E1
  cat > "$UNITS/leidomorro-update.timer" <<E1
[Unit]
Description=Lei do Morro: every ten minutes
[Timer]
OnBootSec=2min
OnUnitInactiveSec=10min
RandomizedDelaySec=60
[Install]
WantedBy=timers.target
E1
  systemctl daemon-reload
  systemctl start leidomorro-update.service || { journalctl -u leidomorro-update -n 5 --no-pager -o cat >&2; echo "It will try again by itself." >&2; }
  systemctl enable --now leidomorro-match leidomorro-door leidomorro-update.timer 2>/dev/null

  for _ in $(seq 45); do
    if curl -fs -m 2 http://127.0.0.1:8787/health >/dev/null; then
      echo "The match runs, starts with this machine and looks after itself."
      cloud "$tmp" || stop "The match runs here, but nobody can find it yet. Run the same command again to repeat the Cloudflare part."
      echo; echo "All done. Nothing more is needed from you."
      return
    fi
    sleep 2
  done
  journalctl -u leidomorro-match -n 10 --no-pager -o cat >&2
  stop "Everything is in place, but the match does not answer yet. It keeps trying by itself."
}
main "$@"
