#!/bin/sh

command -v yarn >/dev/null || npm install -g yarn@1.22.22

yarn install
yarn build
yarn migrate

tail -f /dev/null