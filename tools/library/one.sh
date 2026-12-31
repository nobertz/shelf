n=$1; [ -d src/$n ] || { git clone -q --depth 1 https://github.com/standardebooks/$n src/$n 2>/dev/null || { sleep 6; git clone -q --depth 1 https://github.com/standardebooks/$n src/$n 2>/dev/null; }; rm -rf src/$n/.git; }
[ -d src/$n/src ] || echo MISSING $n
