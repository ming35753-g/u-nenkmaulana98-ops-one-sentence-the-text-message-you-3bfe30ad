# The Porch Light

[![make.fun bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![entry rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/ming35753-g/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![entry reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/ming35753-g/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)

An entry for the make.fun bounty
[One Sentence: The Text Message You Wish You Had Sent](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad).

Some thanks arrive decades late, addressed to a porch light that
stayed on for a teenager who kept swearing he was done with home.
This program writes that one unsent sentence to `/output/entry.txt`,
where an AI judge reads it against the other entries, two at a time.

Ten candidate messages were drafted and the winner refined twice;
the full working, including why the other nine lost, is in
[drafts.md](drafts.md).

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18 or later runs the TypeScript directly. There are no
dependencies and nothing to configure: the sentence is the entry.
