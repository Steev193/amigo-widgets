# Amigo widgets for websites

**English** · [Русский](README.ru.md)

Add Daily Rewards or Reviews to a website with a script tag and an HTML element. Both widgets load from digitalamigo.pro and work without a build step. [Open the live widget gallery](https://steev193.github.io/amigo-widgets/)

## Grok API integration

Amigo uses the **xAI Grok API for reward prediction** in its personalized push notification pilot. To estimate which virtual gift might interest a player, Amigo’s backend sends recent game activity, previous offers, and a list of eligible gifts to `grok-4.7` via `POST https://api.x.ai/v1/responses`. Grok selects one gift and explains its choice. The xAI key stays on the server.

**A recorded example.** A synthetic player had spun the wheel six times in 30 days and had received no previous offers. Grok selected `WHEEL1`, one free wheel spin. Its explanation cited the recent spins and acknowledged that they offered little evidence about preferences for other games. [Recorded decision in this repository](examples/grok-reward-decision.json) · [Public walkthrough in English](https://digitalamigo.pro/grok/#prediction) · [Why Amigo moved push gift recommendations from DeepSeek to Grok](https://digitalamigo.pro/blog/grok-api-personal-rewards/)

In Amigo’s Rewards Center, Grok also selects a personal quest from the player’s reward history and writes its title and completion message. Players can listen to the quest with xAI narration. [Hear a recorded quest](https://digitalamigo.pro/grok/)

## Daily Rewards

Visitors can see seven days of rewards, claim the available one, and check when the next one unlocks. The snippet below uses Amigo’s shared public sandbox. [Try a sandbox claim](https://steev193.github.io/amigo-widgets/examples/daily-rewards.html) · [Full HTML example](examples/daily-rewards.html)

<img src="assets/daily-rewards-en.png" width="420" alt="Daily Rewards widget showing seven rewards and a claim button for day one">

```html
<script src="https://digitalamigo.pro/widgets/daily-rewards-widget.js" defer></script>
<amigo-daily-rewards
  data-site-id="demo-daily-rewards"
  data-public-key="amigo_daily_rewards_demo_key"
  data-locale="en"
  data-industry="gaming"
  data-api-base="https://digitalamigo.pro"
></amigo-daily-rewards>
```

For your own site, sign in to Amigo with email or Telegram. Open **Setup**, create a Daily Rewards widget, and add your site’s origin. Copy the generated HTML or replace the sandbox values for `data-site-id` and `data-public-key`. Place the element where you want the reward card to appear. [Set up Daily Rewards](https://digitalamigo.pro/app/#setup)

## Reviews

Display approved reviews for your site, including ratings and dates. The preview runs the Amigo widget with fictional reviews. [Try the reviews demo](https://steev193.github.io/amigo-widgets/demo/reviews.html) · [Sample review data](demo/review-fixture.js) · [Full HTML example](examples/reviews.html)

<img src="assets/reviews-en.png" width="540" alt="Overall product rating and two sample review cards">

```html
<script src="https://digitalamigo.pro/widgets/reviews-widget.js" defer></script>
<amigo-reviews-widget
  data-site-id="YOUR_REVIEW_SITE_ID"
  data-public-key="YOUR_REVIEW_PUBLIC_KEY"
  data-locale="en"
  data-product-name="My product"
  data-api-base="https://digitalamigo.pro"
></amigo-reviews-widget>
```

In Amigo, open **Settings → Reviews widget (embed) → Create widget keys**. Paste the **Site ID** and **public key** into the snippet, set the product name, and open the published page on an allowed domain. [Configure Reviews](https://digitalamigo.pro/app/#settings)

## Run the gallery locally

From the repository root, start a static server and open http://127.0.0.1:8000/. The widgets load over the internet.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Voice input with Grok

Amigo also offers a microphone component for websites. It sends a short recording to your backend, which calls xAI speech-to-text and returns an editable draft. The downloadable example includes a server you can run with your own xAI key. [Watch the Grok Voice demo](https://digitalamigo.pro/grok/#embed) · [Download the runnable example](https://digitalamigo.pro/grok/amigo-voice-widget.zip)
