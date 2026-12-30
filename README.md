# NOT IN SERVICE Since Tuesday: Stopping Would Be False Advertising

[![make.fun](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/casg7322-ui/bus-not-in-service/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/casg7322-ui/bus-not-in-service/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

One-sentence excuse, in the bus's own voice, for driving right past your stop:

> I saw you waiting, but my destination sign has been stuck on NOT IN SERVICE since Tuesday's depot wash, and stopping for you now would be false advertising.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/bus-out node main.ts
cat /tmp/bus-out/entry.txt
```

`main.ts` has no dependencies. It validates that the line is a single
sentence within the 1–200 character budget, spoken in the bus's own
first-person voice, then writes it (plus a trailing newline) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` only.

## Join make.fun

Enter bounties like this one: https://make.fun/r/e0ar5hn0
