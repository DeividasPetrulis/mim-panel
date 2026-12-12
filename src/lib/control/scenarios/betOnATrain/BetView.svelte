<script>
  import TrackPlan from "../../plan/TrackPlan.svelte";
  import {
    bet,
    RACERS,
    addBet,
    removeBet,
    newRound,
    checkRace,
  } from "./bet.svelte.js";

  let name = $state("");
  let train = $state(null);

  let now = $state(Date.now());

  let canAdd = $derived(!bet.running && name.trim() !== "" && train !== null);

  let started = $derived(bet.startedAt !== null);

  let seconds = $derived(
    bet.startedAt ? ((bet.endedAt ?? now) - bet.startedAt) / 1000 : 0,
  );

  let timerLabel = $derived(bet.winner ? `${bet.winner} WINS` : "RUNNING");

  $effect(() => checkRace());

  $effect(() => {
    if (!bet.running) return;
    const id = setInterval(() => (now = Date.now()), 100);
    return () => clearInterval(id);
  });

  function formatTime(s) {
    const min = String(Math.floor(s / 60)).padStart(2, "0");
    const sec = (s % 60).toFixed(1).padStart(4, "0");
    return `${min}:${sec}`;
  }

  // "Train1" -> "T1"
  function shortName(id) {
    return id.replace("Train", "T");
  }

  function stubText(b, i) {
    if (bet.winner === null) return `#${i + 1}`;
    return b.train === bet.winner ? "WON" : "LOST";
  }

  function submit(e) {
    e.preventDefault();
    if (!canAdd) return;
    addBet(name.trim(), train);
    name = "";
  }
</script>

<div class="bet-view">
  <div class="top">
    <div class="slot">
      <form class="box form" class:hidden={started} onsubmit={submit}>
        <h2>PLACE A BET</h2>
        <input
          placeholder="Name"
          maxlength="16"
          bind:value={name}
          disabled={bet.running}
        />
        <div class="choices">
          {#each RACERS as id}
            <button
              type="button"
              class:active={train === id}
              disabled={bet.running}
              onclick={() => (train = id)}>{id}</button
            >
          {/each}
        </div>
        <button type="submit" class="add" disabled={!canAdd}>[ADD BET]</button>
      </form>

      <section class="box timer" class:hidden={!started}>
        <h2>TIMER</h2>
        <span class="time">{formatTime(seconds)}</span>
        <span class="accent">{timerLabel}</span>
      </section>
    </div>

    <section class="box list">
      <div class="list-head">
        <h2>BETS</h2>
        <button
          disabled={bet.running || bet.bets.length === 0}
          onclick={newRound}>[NEW ROUND]</button
        >
      </div>
      <div class="rows">
        {#each bet.bets as b, i}
          <div class="bet">
            <div
              class="ticket"
              class:won={bet.winner && b.train === bet.winner}
              class:lost={bet.winner && b.train !== bet.winner}
            >
              <span class="stub">{stubText(b, i)}</span>
              <span class="name">{b.name}</span>
              <span class="train">{shortName(b.train)}</span>
            </div>
            {#if !started}
              <button class="remove" onclick={() => removeBet(i)}>x</button>
            {/if}
          </div>
        {:else}
          <p class="dim">No bets</p>
        {/each}
      </div>
    </section>
  </div>

  <div class="plan"><TrackPlan /></div>
</div>

<style>
  .bet-view {
    display: grid;
    grid-template-rows: auto minmax(200px, 1fr);
    gap: 12px;
    min-height: 0;
  }
  .top {
    display: flex;
    gap: 12px;
  }
  .slot {
    flex: 1;
    min-width: 0;
    display: grid;
  }
  .slot > * {
    grid-area: 1 / 1;
  }
  .hidden {
    visibility: hidden;
  }
  .plan {
    display: grid;
    min-height: 0;
  }

  .form,
  .timer,
  .list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .choices {
    display: flex;
  }
  .choices button {
    flex: 1;
  }
  .choices button + button {
    border-left: none;
  }
  .choices button.active {
    background: var(--fg);
    color: var(--bg);
  }
  .add {
    color: var(--accent);
    border-color: var(--accent);
  }

  .timer {
    align-items: center;
    justify-content: center;
  }
  .time {
    font-size: 64px;
    line-height: 1;
    color: var(--accent);
  }

  .list {
    flex: 0 0 300px;
    min-height: 0;
    contain: size;
  }
  .list-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .rows {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .bet {
    display: flex;
    gap: 6px;
  }
  .remove {
    padding: 0 6px;
  }

  .ticket {
    flex: 1;
    min-width: 0;
    display: flex;
    border: var(--px) solid var(--dim);
  }
  .stub {
    width: 5ch;
    text-align: center;
    color: var(--dim);
    border-right: var(--px) dashed var(--dim);
  }
  .name {
    flex: 1;
    min-width: 0;
    padding: 0 8px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .train {
    padding: 0 8px;
    background: var(--fg);
    color: var(--bg);
  }


  .won,
  .won .stub {
    color: var(--accent);
    border-color: var(--accent);
  }
  .won .train {
    background: var(--accent);
  }
  .lost .name {
    color: var(--dim);
  }
  .lost .train {
    background: var(--dim);
  }

  .dim {
    color: var(--dim);
  }
  .accent {
    color: var(--accent);
  }
  p {
    margin: 0;
  }
</style>
